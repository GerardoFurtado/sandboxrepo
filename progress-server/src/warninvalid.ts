function warnInvalidSchema(
	file: string,
	row: Record<string, unknown>,
	error: string,
): never {
	console.error(`Invalid ${file} data:`, error);
	console.error("Invalid row:", row);
	throw new Error(`Invalid ${file} data`);
}

function warnProjectNotFound(
	projectCode: string,
	row: Record<string, unknown>,
	error: string,
) {
	console.error(`Project code ${projectCode} not found:`, error);
	console.error("Invalid row:", row);
}

export { warnProjectNotFound };

export default warnInvalidSchema;
