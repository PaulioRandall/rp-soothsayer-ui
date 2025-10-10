export default class HtmlVideo {
	constructor(videoElement) {
		this._element = videoElement
	}

	get element() {
		return this._element
	}

	// Changes the playback rate by the amount specified.
	// Pass a negative number to slow down. Rates are capped
	// between 0.5 and 2 playback rate.
	incPlaybackRate(amount) {
		const MIN_RATE = 0.5
		const MAX_RATE = 2.0
		let newRate = this._element.playbackRate + amount

		if (newRate > MAX_RATE) {
			newRate = MAX_RATE
		}

		if (newRate < MIN_RATE) {
			newRate = MIN_RATE
		}

		this._element.playbackRate = newRate
	}

	// Passed function is called when the video starts
	// playing or restarting from being paused, stopped,
	// or reaching the end and looping is enabled.
	//
	// Callback args:
	//   1: current time (during playback)
	//   2: total time (video length)
	onPlayStart(func) {
		const element = this.element

		element.addEventListener('playing', () => {
			func(element.currentTime, element.duration)
		})
	}

	// Passed function is called when the video paused
	// property changes, i.e. when changing from playing
	// to paused and vice versa
	//
	// Callback args:
	//   1: true if video is paused
	onPlayPause(func) {
		const element = this.element

		element.addEventListener('play', () => {
			func(element.paused)
		})

		element.addEventListener('pause', () => {
			func(element.paused)
		})
	}

	// Passed function is called when the currentTime
	// property changes. This is usually because the
	// video is playing but could because the user
	// initiated a seek, directly or indirectly.
	//
	// Callback args:
	//   1: current time (during playback)
	onTimeUpdate(func) {
		const element = this.element

		element.addEventListener('timeupdate', (event) => {
			func(element.currentTime)
		})
	}
}
