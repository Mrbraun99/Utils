(() => {
  // src/intersection__point.js
  class Intersection__Point {
    static _instance = {
      x: 0,
      y: 0,
      rect(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }) {
        return Intersection__Point.rect(this.x, this.y, pos, size, rotation, anchor);
      },
      circle(pos, radius) {
        return Intersection__Point.circle(this.x, this.y, pos, radius);
      }
    };
    static instance(x, y) {
      this._instance.x = x;
      this._instance.y = y;
      return this._instance;
    }
    static rect(x, y, pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }) {
      const dx = x - pos.x;
      const dy = y - pos.y;
      let local_x = dx;
      let local_y = dy;
      if (rotation != 0) {
        local_x = dx * Math.cos(rotation) + dy * Math.sin(rotation);
        local_y = -dx * Math.sin(rotation) + dy * Math.cos(rotation);
      }
      if (anchor.x == 0.5 && anchor.y == 0.5) {
        return Math.abs(local_x) <= size.x / 2 && Math.abs(local_y) <= size.y / 2;
      }
      return local_x >= -anchor.x * size.x && local_x <= (1 - anchor.x) * size.x && local_y >= -anchor.y * size.y && local_y <= (1 - anchor.y) * size.y;
    }
    static circle(x, y, pos, radius) {
      const dx = x - pos.x;
      const dy = y - pos.y;
      return dx * dx + dy * dy <= radius * radius;
    }
  }

  // src/intersection__line.js
  class Intersection__Line {
    static _instance = {
      p1: null,
      p2: null,
      line(q1, q2, details = false) {
        return Intersection__Line.line(this.p1, this.p2, q1, q2, details);
      },
      rect(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }, details = false) {
        return Intersection__Line.rect(this.p1, this.p2, pos, size, rotation, anchor, details);
      }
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
      if (denom == 0)
        return details ? null : false;
      const s = (-s1.y * (p1.x - q1.x) + s1.x * (p1.y - q1.y)) / denom;
      const t = (s2.x * (p1.y - q1.y) - s2.y * (p1.x - q1.x)) / denom;
      if (s >= 0 && s <= 1 && t >= 0 && t <= 1) {
        return details ? { x: p1.x + t * s1.x, y: p1.y + t * s1.y, t } : true;
      }
      return details ? null : false;
    }
    static rect(p1, p2, pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }, details = false) {
      const left = -anchor.x * size.x;
      const right = (1 - anchor.x) * size.x;
      const top = -anchor.y * size.y;
      const bottom = (1 - anchor.y) * size.y;
      let corners = [
        { x: left, y: top },
        { x: right, y: top },
        { x: right, y: bottom },
        { x: left, y: bottom }
      ];
      if (rotation != 0) {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);
        corners = corners.map((c) => ({
          x: pos.x + c.x * cos - c.y * sin,
          y: pos.y + c.x * sin + c.y * cos
        }));
      } else {
        corners = corners.map((c) => ({
          x: pos.x + c.x,
          y: pos.y + c.y
        }));
      }
      const intersections = [];
      for (let i = 0;i < 4; i++) {
        const result = Intersection__Line.line(p1, p2, corners[i], corners[(i + 1) % 4], details);
        if (!details && result)
          return true;
        if (details && result)
          intersections.push(result);
      }
      return details ? intersections : false;
    }
  }

  // src/intersection__rect.js
  class Intersection__Rect {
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
      }
    };
    static instance(pos, size, rotation = 0, anchor = { x: 0.5, y: 0.5 }) {
      this._instance.pos = pos;
      this._instance.size = size;
      this._instance.rotation = rotation;
      this._instance.anchor = anchor;
      return this._instance;
    }
  }

  // src/intersection__circle.js
  class Intersection__Circle {
    static _instance = {
      pos: null,
      radius: 0,
      point(x, y) {
        return Intersection__Point.circle(x, y, this.pos, this.radius);
      }
    };
    static instance(pos, radius) {
      this._instance.pos = pos;
      this._instance.radius = radius;
      return this._instance;
    }
  }

  // src/intersection.js
  class Intersection {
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

  // src/main.js
  globalThis.Intersection = Intersection;
})();
