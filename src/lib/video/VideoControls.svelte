<script>
	import { getContext, tick } from 'svelte'
	import { fmtNotesAsCSV, fmtNotesAsHtmlTable } from './formatNotes'

	const htmlVideoStore = getContext('html-video-store')
	const notesStore = getContext('notes-store')
	const openedNoteStore = getContext('opened-note-store')

	let vid = $state(null)
	let isPlaying = $state(false)
	let showCopyMessage = $state(false)

	function noVideo() {
		vid = null
		isPlaying = false
	}

	async function newVideo(newVid) {
		await tick()
		vid = newVid

		await tick()
		onPlayPause(vid.element.paused)
		vid.onPlayPause(onPlayPause)
	}

	const onPlayPause = (paused) => (isPlaying = !paused)
	const playVid = () => vid.element.play()
	const pauseVid = () => vid.element.pause()
	const speedUp = () => vid.incPlaybackRate(0.2)
	const slowDown = () => vid.incPlaybackRate(-0.2)

	async function addNote() {
		const ISO_DATETIME_TIME_START_INDEX = 11
		const ISO_DATETIME_TIME_END_INDEX = 19

		const timeSeconds = vid.element.currentTime
		const time = new Date(0)
		time.setSeconds(vid.element.currentTime)

		const newNote = {
			id: crypto.randomUUID(),
			timeSeconds,
			timeStamp: time
				.toISOString()
				.substring(ISO_DATETIME_TIME_START_INDEX, ISO_DATETIME_TIME_END_INDEX),
		}

		notesStore.update((notes) => {
			notes.push(newNote)
			notes.sort((a, b) => {
				if (a.timeSeconds < b.timeSeconds) return -1
				if (a.timeSeconds > b.timeSeconds) return 1
				return 0
			})

			return notes
		})

		await tick()
		openedNoteStore.set(newNote)
	}

	function copyAsCsv() {
		const data = fmtNotesAsCSV($notesStore)
		navigator.clipboard.writeText(data)
		displayCopyMessage()
	}

	function copyAsHtmlList() {
		const data = fmtNotesAsHtmlTable($notesStore)
		const cbi = new ClipboardItem({
			'text/html': data,
		})
		navigator.clipboard.write([cbi])
		displayCopyMessage()
	}

	function displayCopyMessage() {
		showCopyMessage = true
		setTimeout(() => {
			showCopyMessage = false
		}, 2000)
	}

	$effect(() => {
		noVideo()
		if ($htmlVideoStore) {
			newVideo($htmlVideoStore)
		}
	})
</script>

<div class="video-controls">
	{#if vid}
		<div class="top-layer-controls">
			<button class="speed-button" onclick={slowDown}>⏪</button>
			{#if isPlaying}
				<button class="play-pause-button" onclick={pauseVid}>⏸</button>
			{:else}
				<button class="play-pause-button" onclick={playVid}>▶</button>
			{/if}
			<button class="speed-button" onclick={speedUp}>⏩</button>
			<button class="add-note-button" onclick={addNote}> New Note ⮞</button>
		</div>
		<div class="bottom-layer-controls">
			<button class="copy-csv-button" onclick={copyAsCsv}
				>Copy CSV (for spreadsheets)</button>
			<button class="copy-as-list-button" onclick={copyAsHtmlList}
				>Copy as HTML Table (for Miro)</button>
		</div>
	{/if}
</div>

{#if showCopyMessage}
	<p class="copied-message">Copied!</p>
{/if}

<style>
	.video-controls {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;

		width: 100%;
		padding: 0.25rem;
	}

	.top-layer-controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1rem;
	}

	.bottom-layer-controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 2rem;
	}

	.play-pause-button {
		font-size: 3rem;
	}

	.speed-button {
		font-size: 1.5rem;
	}

	.add-note-button {
		font-size: 1.5rem;
	}

	.copy-csv-button {
		font-size: 1.25rem;
	}

	.copy-as-list-button {
		font-size: 1.25rem;
	}

	button {
		background: transparent;
		cursor: pointer;

		&:hover {
			background: lightgrey;
		}
	}

	.copied-message {
		font-size: 5rem;
		background: #222;
		color: #eee;

		position: fixed;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);

		padding: 1rem;

		border-radius: 50px;
		border: 4px solid #eee;
	}
</style>
