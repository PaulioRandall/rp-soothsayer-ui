<script>
	let { videoPlayer } = $props()

	$effect(() => {
		if (videoPlayer) {
			console.log('VideoControls.svelte', videoPlayer)
		}
	})
</script>

<div class="video-controls">
	{#if videoPlayer}
		{#if videoPlayer.isPaused()}
			<button onclick={() => videoPlayer.play()}>▶</button>
		{:else}
			<button onclick={() => videoPlayer.pause()}>⏸</button>
		{/if}
	{/if}
</div>

<style>
	.video-controls {
		display: flex;
		justify-content: center;
		align-items: center;

		height: 100px;
	}
</style>
