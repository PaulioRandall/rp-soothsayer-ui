<script>
	import AdjustableLayoutDivider from './AdjustableLayoutDivider.svelte'

	const hitboxWidth = '10px'

	let { left, right } = $props()

	let clientWidth = $state()
	let px = $state()
	let percent = $state()
</script>

<div class="adjustable-layout" bind:clientWidth>
	<div class="left-side" style:flex-basis="{percent}%">
		{@render left?.()}
	</div>
	<div class="divider" style:width={hitboxWidth} />
	<div class="right-side">
		{@render right?.()}
	</div>
	{#if clientWidth}
		<AdjustableLayoutDivider
			parentWidth={clientWidth}
			{hitboxWidth}
			bind:px
			bind:percent />
	{/if}
</div>

<style>
	.adjustable-layout {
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

		background: dimgrey;
		cursor: col-resize;
	}
</style>
