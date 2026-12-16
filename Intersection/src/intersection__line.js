export class Intersection__Line {
	static _instance = {
		p1: null,
		p2: null,

		line(q1, q2, details = false) {
			return Intersection__Line.line(this.p1, this.p2, q1, q2, details);
		},

		rect(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }, details = false) {
			return Intersection__Line.rect(this.p1, this.p2, pos, size, rotation, anchor, details);
		},
	};

	static instance(p1, p2) {
		this._instance.p1 = p1;
		this._instance.p2 = p2;
		return this._instance;
	}

	static line(p1, p2, q1, q2, details = false) {
		const s1 = { x: p2.x - p1.x, y: p2.y - p1.y };
		const s2 = { x: q2.x - q1.x, y: q2.y - q1.y };

		const denom = -s2.x * s1.y + s1.x * s2.y;
		if (denom == 0) {
			return details ? null : false;
		}

		const s = (-s1.y * (p1.x - q1.x) + s1.x * (p1.y - q1.y)) / denom;
		const t = (s2.x * (p1.y - q1.y) - s2.y * (p1.x - q1.x)) / denom;

		if (s >= 0 && s <= 1 && t >= 0 && t <= 1) {
			return details ? { x: p1.x + t * s1.x, y: p1.y + t * s1.y, t } : true;
		}

		return details ? null : false;
	}

	static rect(p1, p2, pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }, details = false) {
		const l = -anchor.x * size.x;
		const r = (1 - anchor.x) * size.x;
		const t = -anchor.y * size.y;
		const b = (1 - anchor.y) * size.y;

		let corners = [{ x: l, y: t }, { x: r, y: t }, { x: r, y: b }, { x: l, y: b }];

		if (rotation != 0) {
			const cos = Math.cos(rotation);
			const sin = Math.sin(rotation);

			corners = corners.map(corner => ({
				x: pos.x + corner.x * cos - corner.y * sin,
				y: pos.y + corner.x * sin + corner.y * cos,
			}));
		} else {
			corners = corners.map(corner => ({
				x: pos.x + corner.x,
				y: pos.y + corner.y,
			}));
		}

		const intersections = [];
		for (let i = 0; i < 4; i++) {
			const result = Intersection__Line.line(p1, p2, corners[i], corners[(i + 1) % 4], details);

			if (!details && result) {
				return true;
			}

			if (details && result) intersections.push(result);
		}

		return details ? intersections : false;
	}
}
