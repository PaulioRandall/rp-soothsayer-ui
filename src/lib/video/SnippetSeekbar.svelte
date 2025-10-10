<script>
	import { getContext, tick } from 'svelte'
	import Seekbar from './Seekbar.svelte'

	const htmlVideoStore = getContext('html-video-store')

	let vid = $state(null)
	let isPlaying = $state(false)

	let currentTime = $state(0)
	let seeking = $state()
	let duration = $state(1)

	function noVideo() {
		vid = null
		isPlaying = false
	}

	async function newVideo(newVid) {
		await tick()
		vid = newVid

		await tick()
		vid.onPlayStart(onPlayStart)
		onPlayPause(vid.element.paused)
		vid.onPlayPause(onPlayPause)
		vid.onTimeUpdate(onTimeUpdate)
	}

	function onPlayStart(time, totalTime) {
		currentTime = time
		duration = totalTime
	}

	function onPlayPause(paused) {
		isPlaying = !paused
	}

	function onTimeUpdate(time) {
		currentTime = time
	}

	$effect(() => {
		noVideo()
		if ($htmlVideoStore) {
			newVideo($htmlVideoStore)
		}
	})

	$effect(() => {
		if (seeking) {
			vid.element.currentTime = currentTime
		}
	})
</script>

<div class="snippet-seekbar">
	{#if vid}
		<Seekbar {duration} bind:value={currentTime} bind:seeking />
	{/if}
</div>

<style>
	.snippet-seekbar {
	}
</style>
