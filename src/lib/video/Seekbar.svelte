<script>
	// TODO: need more control over things in future
	// TODO create custom slider component, i.e. don't use input
	// TODO use window.addEventListener that removes itself

	let {
		min = 0,
		max = 100,
		value = $bindable(),
		seeking = $bindable(),
	} = $props()

	function onmousedown() {
		seeking = true
	}

	function onchange() {
		seeking = false
	}
</script>

<div class="seekbar">
	<input
		bind:value
		{onmousedown}
		{onchange}
		class="slider"
		type="range"
		{min}
		{max} />
</div>

<style>
	.seekbar {
		width: 100%;
	}

	.slider {
		width: 100%;
	}
</style>
