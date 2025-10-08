const states = ['playing', 'paused']

export default class VideoPlayer {
	constructor(videoElement) {
		this._vid = videoElement
	}

	isPlaying() {
		return !this._vid.paused
	}

	isPaused() {
		return this._vid.paused
	}

	playPause() {
		const vid = this._vid

		if (vid.paused) {
			vid.play().then(() => {})
		} else {
			vid.pause().then(() => {})
		}
	}

	play() {
		this._vid.play()
	}

	pause() {
		this._vid.pause()
	}
}
