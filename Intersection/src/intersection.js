import { Intersection__Point } from "./intersection__point.js";
import { Intersection__Rect } from "./intersection__rect.js";
import { Intersection__Circle } from "./intersection__circle.js";
import { Intersection__Line } from "./intersection__line.js";

export class Intersection {
	static point(x, y) {
		return Intersection__Point.instance(x, y);
	}

	static rect(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }) {
		return Intersection__Rect.instance(pos, size, rotation, anchor);
	}

	static circle(pos, radius) {
		return Intersection__Circle.instance(pos, radius);
	}

	static line(p1, p2) {
		return Intersection__Line.instance(p1, p2);
	}
}
