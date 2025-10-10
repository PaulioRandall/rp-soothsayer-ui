<script>
	import { getContext, tick } from 'svelte'

	const htmlVideoStore = getContext('html-video-store')
	const videoElementStore = getContext('video-element-store')

	let vid = $state(null)
	let isPlaying = $state(false)
	let slider = $state(null)
	let sliderValue = $state(0)
	let isUserSeeking = $state(false)

	function noVideo() {
		vid = null
		isPlaying = false
		slider = null
		sliderValue = 0
		isUserSeeking = false
	}

	async function newVideo(newVid) {
		await tick()
		vid = newVid

		await tick()
		onPlayPause(vid.element.paused)
		vid.onPlayStart(onPlayStart)
		vid.onPlayPause(onPlayPause)
		vid.onTimeUpdate(onTimeUpdate)
	}

	function onPlayStart(time, totalTime) {
		sliderValue = time
		slider.max = totalTime
	}

	function onPlayPause(paused) {
		isPlaying = !paused
	}

	function onTimeUpdate(time) {
		sliderValue = time
	}

	function userSeeking() {
		isUserSeeking = true
	}

	function userChanging() {
		isUserSeeking = false
	}

	$effect(() => {
		noVideo()
		if ($htmlVideoStore) {
			newVideo($htmlVideoStore)
		}
	})

	$effect(() => {
		if (isUserSeeking) {
			vid.element.currentTime = sliderValue
		}
	})
</script>

<div class="video-seekbar">
	{#if vid}
		<input
			bind:this={slider}
			bind:value={sliderValue}
			onmousedown={userSeeking}
			onchange={userChanging}
			class="slider"
			type="range"
			min={0}
			max={1} />
	{/if}
</div>

<style>
	.video-seekbar {
		display: flex;
		justify-content: center;
		align-items: center;

		height: 100px;
	}

	.slider {
		flex-grow: 1;
	}
</style>
