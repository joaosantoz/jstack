#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const EXPECTED_HEADER = ["ts", "phase", "decision", "why", "evidence", "result"];
const FORMULA_PREFIXES = new Set(["=", "+", "-", "@"]);
const ISO_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

export function sanitizeCell(rawValue) {
    const flattened = String(rawValue ?? "")
        .replace(/[\t\r\n]+/g, " ")
        .trim();
    if (!flattened) {
        return "";
    }
    if (FORMULA_PREFIXES.has(flattened[0])) {
        return `'${flattened}`;
    }
    return flattened;
}

export function formatUtcTimestamp(date = new Date()) {
    return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}

function isValidTimestamp(value) {
    if (!ISO_TIMESTAMP_PATTERN.test(value)) {
        return false;
    }
    const parsed = new Date(value);
    return !Number.isNaN(parsed.getTime()) && formatUtcTimestamp(parsed) === value;
}

function closeLastLine(logFilePath) {
    if (fs.readFileSync(logFilePath, "utf8").endsWith("\n")) {
        return;
    }
    fs.appendFileSync(logFilePath, "\n", "utf8");
}

export function appendDecisionRow(logFilePath, fields, now = new Date()) {
    const directoryPath = path.dirname(logFilePath);
    if (directoryPath && directoryPath !== ".") {
        fs.mkdirSync(directoryPath, { recursive: true });
    }
    const needsHeader = !fs.existsSync(logFilePath) || fs.statSync(logFilePath).size === 0;
    if (needsHeader) {
        fs.appendFileSync(logFilePath, `${EXPECTED_HEADER.join("\t")}\n`, "utf8");
    }
    closeLastLine(logFilePath);
    const timestamp = formatUtcTimestamp(now);
    const cells = [
        timestamp,
        sanitizeCell(fields.phase),
        sanitizeCell(fields.decision),
        sanitizeCell(fields.why),
        sanitizeCell(fields.evidence),
        sanitizeCell(fields.result)
    ];
    const line = `${cells.join("\t")}\n`;
    fs.appendFileSync(logFilePath, line, "utf8");
    return line;
}

export function parseDecisionLog(rawText) {
    const lines = rawText
        .split(/\r?\n/)
        .filter((line) => line.length > 0);
    if (lines.length === 0) {
        return { header: [], rows: [] };
    }
    const header = lines[0].split("\t");
    const rows = lines.slice(1).map((line, index) => ({
        lineNumber: index + 2,
        cells: line.split("\t")
    }));
    return { header, rows };
}

function auditSingleRow(row) {
    const errors = [];
    if (row.cells.length !== EXPECTED_HEADER.length) {
        errors.push(`Line ${row.lineNumber}: expected ${EXPECTED_HEADER.length} columns, found ${row.cells.length}`);
        return errors;
    }
    const [timestamp, phase, decision, why, evidence, result] = row.cells;
    if (!isValidTimestamp(timestamp)) {
        errors.push(`Line ${row.lineNumber}: invalid ISO8601 UTC timestamp "${timestamp}"`);
    }
    const requiredPairs = [
        ["phase", phase],
        ["decision", decision],
        ["why", why],
        ["evidence", evidence],
        ["result", result]
    ];
    for (const [columnName, value] of requiredPairs) {
        if (!value || !value.trim()) {
            errors.push(`Line ${row.lineNumber}: empty required column "${columnName}"`);
        }
    }
    return errors;
}

export function auditDecisionLog(rawText) {
    const parsed = parseDecisionLog(rawText);
    const errors = [];
    const headerMatches = parsed.header.length === EXPECTED_HEADER.length
        && parsed.header.every((value, index) => value === EXPECTED_HEADER[index]);
    if (!headerMatches) {
        errors.push(`Line 1: invalid header "${parsed.header.join("\\t")}"`);
    }
    for (const row of parsed.rows) {
        errors.push(...auditSingleRow(row));
    }
    return {
        valid: errors.length === 0,
        rowCount: parsed.rows.length,
        errors
    };
}

export function renderDecisionTable(rawText) {
    const parsed = parseDecisionLog(rawText);
    if (parsed.header.length === 0) {
        return "(empty decision log)";
    }
    const header = ["row", ...parsed.header];
    const rows = parsed.rows.map((row, index) => [String(index + 1), ...row.cells]);
    const allRows = [header, ...rows];
    const widths = header.map((_, columnIndex) =>
        Math.max(...allRows.map((cells) => (cells[columnIndex] ?? "").length))
    );
    const formatRow = (cells) =>
        widths
            .map((width, columnIndex) => (cells[columnIndex] ?? "").padEnd(width))
            .join("  ");
    const separator = widths.map((width) => "-".repeat(width)).join("  ");
    const body = rows.map(formatRow);
    return [formatRow(header), separator, ...body].join("\n");
}

function printUsage() {
    console.log([
        "Usage:",
        "  decision-log.mjs append <logfile> <phase> <decision> <why> <evidence> <result>",
        "  decision-log.mjs render <logfile>",
        "  decision-log.mjs audit <logfile>"
    ].join("\n"));
}

function runAppendCommand(argv) {
    if (argv.length !== 7) {
        console.error("Error: append requires 6 arguments: <logfile> <phase> <decision> <why> <evidence> <result>");
        return 2;
    }
    const [, logFilePath, phase, decision, why, evidence, result] = argv;
    const emptyColumn = Object.entries({ phase, decision, why, evidence, result }).find(([, value]) => !sanitizeCell(value));
    if (emptyColumn) {
        console.error(`Error: empty required column "${emptyColumn[0]}"`);
        return 2;
    }
    appendDecisionRow(logFilePath, { phase, decision, why, evidence, result });
    return 0;
}

function runRenderCommand(logFilePath) {
    if (!logFilePath || !fs.existsSync(logFilePath)) {
        console.error(`Error: file not found: ${logFilePath ?? "(missing)"}`);
        return 2;
    }
    console.log(renderDecisionTable(fs.readFileSync(logFilePath, "utf8")));
    return 0;
}

function runAuditCommand(logFilePath) {
    if (!logFilePath || !fs.existsSync(logFilePath)) {
        console.error(`Error: file not found: ${logFilePath ?? "(missing)"}`);
        return 2;
    }
    const report = auditDecisionLog(fs.readFileSync(logFilePath, "utf8"));
    if (!report.valid) {
        for (const error of report.errors) {
            console.error(`FAIL: ${error}`);
        }
        return 1;
    }
    console.log(`OK: ${report.rowCount} valid decision row(s) in ${logFilePath}`);
    return 0;
}

function runCli(argv) {
    const command = argv[0];
    if (!command || command === "-h" || command === "--help") {
        printUsage();
        return 0;
    }
    if (command === "append") {
        return runAppendCommand(argv);
    }
    if (command === "render") {
        return runRenderCommand(argv[1]);
    }
    if (command === "audit") {
        return runAuditCommand(argv[1]);
    }
    console.error(`Error: unknown command "${command}"`);
    printUsage();
    return 2;
}

const isEntrypoint = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isEntrypoint) {
    process.exit(runCli(process.argv.slice(2)));
}
