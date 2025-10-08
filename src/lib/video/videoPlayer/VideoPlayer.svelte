<script>
	import VideoPlayer from './VideoPlayer.js'
	import VideoElement from './VideoElement.svelte'

	// TODO: Refactor to use svelte reactivity + styling
	// THEN: Design project folder structure inside ./testdata
	// THEN: Allow project folder to be selected rather than using testdata
	// THEN: Store last project folder in local storage? (is it possible?)

	let { videoPlayer = $bindable() } = $props()

	let src = $state()
	let videoElement = $state(null)

	$effect(() => {
		if (videoElement) {
			videoPlayer = new VideoPlayer(videoElement)
		} else {
			videoPlayer = null
		}
	})

	function updateVideoSelection() {
		fetch('http://localhost:3333/list')
			.then(parseOrThrowResponse)
			.then(updateVideoSelect)
			.catch(console.error)
	}

	function parseOrThrowResponse(r) {
		if (!r.ok) {
			throw new Error('Unable to access video list')
		}
		return r.json()
	}

	function updateVideoSelect(videos) {
		const videoSelect = document.getElementById('video-select')
		videoSelect.replaceChildren()

		for (const v of videos) {
			const o = document.createElement('option')
			o.value = v
			o.innerHTML = v
			videoSelect.appendChild(o)
		}

		const loadButton = document.getElementById('load-video')
		loadButton.style.display = videos.length > 0 ? 'inline' : 'none'
	}

	function fetchVideo() {
		const videoSelect = document.getElementById('video-select')

		const filename = videoSelect.value
		const url = `http://localhost:3333/files/${filename}`

		src = url
	}
</script>

<div class="video-player">
	<div class="input-container">
		<button onclick={updateVideoSelection}>Update Video List</button>
		<select id="video-select"></select>
		<button id="load-video" onclick={fetchVideo} style="display: none;"
			>Load</button>
	</div>

	{#if src}
		<VideoElement {src} bind:element={videoElement} />
	{/if}
</div>

<style>
	.video-player {
		position: relative;

		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		background: #111;
	}

	.input-container {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;

		padding: 4px;

		background: rgba(100, 100, 100, 0.5);
	}
</style>
