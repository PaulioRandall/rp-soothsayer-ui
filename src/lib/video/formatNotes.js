export function fmtNotesAsCSV(notes) {
	let rows = ''

	rows += createCsvHead()

	for (const n of notes) {
		rows += `\n${createCsvRow(n)}`
	}

	return rows.trim()
}

function createCsvHead() {
	return [`Time`, `Quote`, `Description`].map((s) => `"${s}"`).join(',')
}

function createCsvRow(note) {
	return [
		orEmpty(note.timeStamp?.trim()),
		orEmpty(note.quote?.trim()),
		orEmpty(note.description?.trim()),
	]
		.map((s) => `"${s}"`)
		.join(',')
}

function orEmpty(v) {
	v = v?.trim()
	return v ? v : ''
}

export function fmtNotesAsHtmlList(notes) {
	let htmlItems = ''

	for (const n of notes) {
		htmlItems += `<li>${formatNote(n)}</li>`
	}

	return `<ul>${htmlItems.trim()}</ul>`
}

function formatNote(note) {
	let result = ''

	const ts = note.timeStamp?.trim()
	if (ts) {
		result += `<b>${ts}</b>`
	}

	const q = note.quote?.trim()
	if (q) {
		if (result) result += `<br/><br/>`
		result += `<i>"${q}"</i>`
	}

	const d = note.description?.trim()
	if (d) {
		if (result) result += `<br/><br/>`
		result += `${d}`
	}

	return result.trim()
}
