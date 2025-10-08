<script>
	import VideoPlayer from './videoPlayer/VideoPlayer.svelte'
	import VideoSeekbar from './VideoSeekbar.svelte'
	import VideoControls from './VideoControls.svelte'

	let videoPlayer = $state()
</script>

<div class="video">
	<VideoPlayer bind:videoPlayer />
	<VideoSeekbar {videoPlayer} />
	<VideoControls {videoPlayer} />
</div>

<style>
	.video {
		flex: 1 0 100px;
		height: 100%;

		display: flex;
		flex-direction: column;

		& > :global(:first-child) {
			flex: 1 0 400px;
			max-height: calc(100% - 100px - 100px);
		}

		& > :global(:not(:first-child)) {
			flex: 0 0 100px;
			min-height: 100px;
			border-top: 1px solid black;
		}
	}
</style>
