import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import * as path from "node:path";
import { randomUUID } from "node:crypto";
import type { CompleteData } from "./main.ts";

const DIRECTORY_PATH = path.resolve(import.meta.dirname, "..", "data");

function replacer(
	this: Record<string, unknown>,
	key: string,
	value: unknown,
): unknown {
	// `this[key]` is the original value, before Date.toJSON() ran
	if (this[key] instanceof Date) return { __type: "Date", data: value };
	if (value instanceof Map) return { __type: "Map", data: [...value] };
	if (value instanceof Set) return { __type: "Set", data: [...value] };
	return value;
}

export async function saveFile(
	data: CompleteData,
	filename: string,
): Promise<void> {
	if (path.basename(filename) !== filename || !filename.endsWith(".json")) {
		throw new Error(`Invalid filename: ${filename}`);
	}

	const filePath = path.join(DIRECTORY_PATH, filename);
	const tempPath = `${filePath}.${randomUUID()}.tmp`;

	await mkdir(DIRECTORY_PATH, { recursive: true });

	try {
		await writeFile(tempPath, JSON.stringify(data, replacer), "utf-8");
		await rename(tempPath, filePath);
	} finally {
		await rm(tempPath, { force: true });
	}
}
