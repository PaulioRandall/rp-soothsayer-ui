<script>
	import AdjustableSplitScreenDivider from './AdjustableSplitScreenDivider.svelte'

	let { left, right } = $props()

	let clientWidth = $state()
	let percent = $state()
</script>

<div class="adjustable-split-screen" bind:clientWidth>
	<div class="left-side" style:flex-basis="{percent}%">
		{@render left?.()}
	</div>
	<div class="divider" />
	<div class="right-side">
		{@render right?.()}
	</div>
	{#if clientWidth}
		<AdjustableSplitScreenDivider
			{clientWidth}
			min={400}
			max={-200}
			bind:percent />
	{/if}
</div>

<style>
	.adjustable-split-screen {
		position: relative;
		display: flex;
		height: 100%;
		width: 100%;
	}

	.left-side {
		flex-grow: 0;
		flex-shrink: 0;
	}

	.right-side {
		flex-grow: 1;
		flex-shrink: 0;
	}

	.divider {
		height: 100%;
		width: 12px;

		background: dimgrey;
		cursor: col-resize;
	}
</style>
