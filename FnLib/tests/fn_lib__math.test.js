import { FnLib } from "../src/fn_lib.js";

test("FnLib.Math.mod()", () => {
    expect(FnLib.Math.mod(5, 3)).toBe(2);
    expect(FnLib.Math.mod(-2, 5)).toBe(3);
});

test("FnLib.Math.wrapToPi()", () => {
    expect(FnLib.Math.wrapToPi(0)).toBeCloseTo(0);
    expect(FnLib.Math.wrapToPi(3 * Math.PI / 2)).toBeCloseTo(-Math.PI / 2);
    expect(FnLib.Math.wrapToPi(-3 * Math.PI / 2)).toBeCloseTo(Math.PI / 2);
    expect(FnLib.Math.wrapToPi(2 * Math.PI)).toBeCloseTo(0);
});

test("FnLib.Math.toPolar()", () => {
    const p1 = FnLib.Math.toPolar(3, 4);
    expect(p1.r).toBeCloseTo(5);
    expect(p1.theta).toBeCloseTo(Math.atan2(4, 3));

    const p2 = FnLib.Math.toPolar(0, -2);
    expect(p2.r).toBeCloseTo(2);
    expect(p2.theta).toBeCloseTo(-Math.PI / 2);
});