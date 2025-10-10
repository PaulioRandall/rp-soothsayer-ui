<script context="module">
	function isNumber(n) {
		return typeof n === 'number'
	}

	function hasValidPercent(percent) {
		return isNumber(percent) && percent >= 0 && percent <= 100
	}

	function hasValidPx(clientWidth, px) {
		return isNumber(px) && px >= 0 && px <= clientWidth
	}

	function calcPercentFromPx(clientWidth, px) {
		return Math.round((px / clientWidth) * 100)
	}

	function calcPxFromPercent(clientWidth, percent) {
		return Math.round((clientWidth * percent) / 100)
	}

	function keepInBounds(clientWidth, min, max, px) {
		if (px < 0) {
			return 0
		}

		if (px > clientWidth) {
			return clientWidth
		}

		if (isNumber(min) && min > px) {
			return min
		}

		if (isNumber(max) && max < px) {
			return max
		}

		return px
	}

	// If width < 0 then it is relative to right side of client.
	function normaliseWidth(clientWidth, width) {
		return width < 0 ? clientWidth + width : width
	}

	function splitCssValue(v) {
		const match = v.match(/^(\-?[0-9]+)?(.+)?$/)

		if (match[1] === undefined || match[2] === undefined) {
			throw new Error('Expected a number followed by units')
		}

		return match.slice(1) // [value, unit]
	}
</script>

<script>
	let {
		clientWidth,
		min = null,
		max = null,
		px = $bindable(),
		percent = $bindable(),
	} = $props()

	let active = $state(false)
	let pxMin = $state(0)
	let pxMax = $state(clientWidth)

	function initPosition() {
		if (hasValidPercent(percent)) {
			px = calcPxFromPercent(clientWidth, percent)
		} else if (!hasValidPx(clientWidth, px)) {
			px = calcPxFromPercent(clientWidth, 50)
		}

		updatePosition(px)
	}

	function updatePosition(newPx) {
		px = keepInBounds(clientWidth, pxMin, pxMax, newPx)
		percent = calcPercentFromPx(clientWidth, px)
	}

	function mousedown(event) {
		active = true
		updatePosition(event.clientX)
	}

	function mousemove(event) {
		if (active) {
			updatePosition(event.clientX)
		}
	}

	function mouseup(event) {
		active = false
	}

	$effect(() => {
		pxMin = normaliseWidth(clientWidth, min)
		pxMax = normaliseWidth(clientWidth, max)
	})

	initPosition()
</script>

<div
	class="adjustable-split-screen-divider-bg"
	onmousemove={mousemove}
	onmouseup={mouseup}
	style:pointer-events={active ? 'auto' : 'none'}
	style:cursor={active ? 'col-resize' : 'auto'}>
	<div
		class="adjustable-split-screen-divider"
		onmousedown={mousedown}
		style:left="{percent}%">
	</div>
</div>

<style>
	.adjustable-split-screen-divider-bg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background: transparent;
	}

	.adjustable-split-screen-divider {
		position: absolute;
		top: 0;
		left: 50%;

		height: 100%;
		width: 12px;

		background: transparent;
		cursor: col-resize;
		pointer-events: auto;
	}
</style>
