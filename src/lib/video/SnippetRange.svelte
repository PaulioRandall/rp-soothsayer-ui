<script>
	// TODO create custom slider component, i.e. don't use input
	// TODO use window.addEventListener that removes itself

	let {
		min = 0,
		max = 100,
		minRange = 20,
		maxRange = Infinity,
		start = $bindable(),
		end = $bindable(),
		startPercent = $bindable(),
		endPercent = $bindable(),
	} = $props()

	let seekingStart = $state(false)
	let seekingEnd = $state(false)

	function onmousedownStart() {
		seekingStart = true
	}

	function onchangeStart() {
		seekingStart = false
	}

	function onmousedownEnd() {
		seekingEnd = true
	}

	function onchangeEnd() {
		seekingEnd = false
	}

	function calcPercents() {
		startPercent = Math.round((100 / max) * start)
		endPercent = Math.round((100 / max) * end)
	}

	$effect(() => {
		// TODO optimise

		if (seekingStart) {
			if (end - start < minRange) {
				start = Math.round(end - minRange)
			} else if (end - start > maxRange) {
				start = Math.round(end - maxRange)
			}
		} else if (seekingEnd) {
			if (end - start < minRange) {
				end = Math.round(start + minRange)
			} else if (end - start > maxRange) {
				end = Math.round(start + maxRange)
			}
		}

		calcPercents()
	})

	$effect(() => {
		start = min
		end = max
		calcPercents()
	})
</script>

<div class="snippet-range">
	<input
		bind:value={start}
		class="slider"
		type="range"
		onmousedown={onmousedownStart}
		onchange={onchangeStart}
		{min}
		{max} />
	<input
		bind:value={end}
		class="slider"
		type="range"
		onmousedown={onmousedownEnd}
		onchange={onchangeEnd}
		{min}
		{max} />
</div>

<style>
	.snippet-range {
		position: relative;

		height: 50px;
	}

	.slider {
		position: absolute;
		top: 0;
		left: 0;

		width: 100%;
		max-width: 100%;
	}

	input[type='range']:focus,
	input[type='range']::-ms-fill-lower,
	input[type='range']::-ms-fill-upper,
	input[type='range']:focus::-ms-fill-lower,
	input[type='range']:focus::-ms-fill-upper,
	input[type='range']::-ms-track,
	input[type='range']::-moz-range-track,
	input[type='range']::-webkit-slider-runnable-track,
	input[type='range']:focus::-webkit-slider-runnable-track {
		-webkit-appearance: none;
		visibility: hidden;
	}

	input[type='range']::-ms-thumb,
	input[type='range']::-moz-range-thumb,
	input[type='range']::-webkit-slider-thumb {
		border-radius: 10rem;
		width: 16px;
		height: 16px;

		cursor: grabbing;
	}

	.slider-handle {
		border: 2px solid black;
		background: indianred;

		cursor: grabbing;
	}
</style>
