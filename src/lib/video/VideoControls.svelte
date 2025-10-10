<script>
	import { getContext, tick } from 'svelte'

	const htmlVideoStore = getContext('html-video-store')
	const notesStore = getContext('notes-store')
	const openedNoteStore = getContext('opened-note-store')

	let vid = $state(null)
	let isPlaying = $state(false)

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

	$effect(() => {
		noVideo()
		if ($htmlVideoStore) {
			newVideo($htmlVideoStore)
		}
	})
</script>

<div class="video-controls">
	{#if vid}
		<button class="speed-button" onclick={slowDown}>⏪</button>
		{#if isPlaying}
			<button class="play-pause-button" onclick={pauseVid}>⏸</button>
		{:else}
			<button class="play-pause-button" onclick={playVid}>▶</button>
		{/if}
		<button class="speed-button" onclick={speedUp}>⏩</button>
		<button class="add-note-button" onclick={addNote}> New Note ⮞ </button>
	{/if}
</div>

<style>
	.video-controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 2rem;

		margin: auto;
	}

	.play-pause-button {
		font-size: 5rem;
	}

	.speed-button {
		font-size: 2.5rem;
	}

	.add-note-button {
		font-size: 2rem;
	}

	button {
		background: transparent;
		cursor: pointer;

		&:hover {
			background: lightgrey;
		}
	}
</style>
