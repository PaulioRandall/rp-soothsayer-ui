<script>
	import { getContext, tick } from 'svelte'

	const htmlVideoStore = getContext('html-video-store')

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
		user-select: auto;
	}

	.speed-button {
		font-size: 2.5rem;
		user-select: auto;
	}
</style>
