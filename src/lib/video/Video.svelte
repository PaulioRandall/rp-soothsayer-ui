<script>
	import VideoPlayer from './videoPlayer/VideoPlayer.svelte'
	import FullVideoSeekbar from './FullVideoSeekbar.svelte'
	// import SnippetSeekbar from './SnippetSeekbar.svelte'
	import VideoControls from './VideoControls.svelte'
</script>

<div class="video">
	<VideoPlayer />
	<FullVideoSeekbar />
	<!-- <SnippetSeekbar /> -->
	<VideoControls />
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
			flex: 0 0 auto;
		}
	}
</style>
