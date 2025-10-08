<script>
	let { videoPlayer } = $props()

	$effect(() => {
		if (videoPlayer) {
			console.log('VideoSeekbar.svelte', videoPlayer)
		}
	})
</script>

<div class="video-seekbar">
	<b>Video Seekbar</b>
</div>

<style>
	.video-seekbar {
		display: flex;
		justify-content: center;
		align-items: center;

		height: 100px;
	}
</style>
