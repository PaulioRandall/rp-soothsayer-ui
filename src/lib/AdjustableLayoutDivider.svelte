<script>
	let {
		parentWidth,
		hitboxWidth = '10px',
		px = $bindable(),
		percent = $bindable(),
		minPx = null,
		maxPx = null,
		minPercent = 20,
		maxPercent = 80,
	} = $props()

	const usingPxBounds = isNumber(minPx) || isNumber(maxPx)

	let active = $state(false)

	validate()
	initPosition()

	function validate() {
		if (usingPxBounds) {
			minPercent = null
			maxPercent = null
		}

		if (usingPxBounds && minPx > maxPx) {
			throw new Error(
				'[AdjustableLayooutDivider] minPx cannot be greater than maxPx'
			)
		}
	}

	function initPosition() {
		if (hasValidPercent()) {
			px = calcPxFromPercent(percent)
			return
		}

		if (!hasValidPx()) {
			px = calcPxFromPercent(50)
			percent = calcPercentFromPx(px)
			return
		}

		updatePosition(px)
	}

	function isNumber(n) {
		return typeof n === 'number'
	}

	function hasValidPercent() {
		return isNumber(percent) && percent >= 0 && percent <= 100
	}

	function hasValidPx() {
		return isNumber(px) && px >= 0 && px <= parentWidth
	}

	function updatePosition(newPx) {
		if (usingPxBounds) {
			px = keepPxInBounds(newPx)
			percent = calcPercentFromPx(px)
		} else {
			percent = calcPercentFromPx(newPx)
			percent = keepPercentInBounds(percent)
			px = calcPxFromPercent(percent)
		}
	}

	function keepPxInBounds(px) {
		if (isNumber(minPx) && minPx > px) {
			return minPx
		}

		if (isNumber(maxPx) && maxPx < px) {
			return maxPx
		}

		return px
	}

	function keepPercentInBounds(percent) {
		if (isNumber(minPercent) && minPercent > percent) {
			return minPercent
		}

		if (isNumber(maxPercent) && maxPercent < percent) {
			return maxPercent
		}

		return percent
	}

	function calcPercentFromPx(px) {
		return Math.round((px / parentWidth) * 100)
	}

	function calcPxFromPercent(percent) {
		return Math.round((parentWidth * percent) / 100)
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
</script>

<div
	class="adjustable-layout-divider-bg"
	onmousemove={mousemove}
	onmouseup={mouseup}
	style:cursor={active ? 'col-resize' : 'auto'}>
	<div
		class="adjustable-layout-divider"
		onmousedown={mousedown}
		style:left="{percent}%"
		style:width={hitboxWidth}>
	</div>
</div>

<style>
	.adjustable-layout-divider-bg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background: transparent;
	}

	.adjustable-layout-divider {
		position: absolute;
		top: 0;

		height: 100%;
		width: 20px;

		background: transparent;
		cursor: col-resize;
	}
</style>
