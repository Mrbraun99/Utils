import { Intersection__Point } from "./intersection__point.js";
import { Intersection__Line } from "./intersection__line.js";

export class Intersection__Rect {
	static _instance = {
		pos: null,
		size: null,
		rotation: 0,
		anchor: null,

		point(x, y) {
			return Intersection__Point.rect(x, y, this.pos, this.size, this.rotation, this.anchor);
		},

		line(p1, p2, details = false) {
			return Intersection__Line.rect(p1, p2, this.pos, this.size, this.rotation, this.anchor, details);
		},
	};

	static instance(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }) {
		this._instance.pos = pos;
		this._instance.size = size;
		this._instance.rotation = rotation;
		this._instance.anchor = anchor;
		return this._instance;
	}
}
