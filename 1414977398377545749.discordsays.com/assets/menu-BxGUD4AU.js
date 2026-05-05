import {V as t, B as e, T as s, a as i, A as n, c as o, b as r, e as a, u as l, t as c, w as h, W as u, s as d, M as m, p, f as g, g as f, U as y, P as w, D as v, h as b, i as E, j as k, C as z, E as S, k as x, m as D, l as C, n as T, o as L, L as B, q as P, v as M, x as A, y as j, r as I, z as _} from "./game-Dsh5aqkV.js";
import {g as U} from "./main-C6hRU6A3.js";
import {P as R, a as N, A as O, f as q} from "./discord-Bz7aR0lX.js";
import {V as W, f as H, m as F, b as X, n as Y, M as V, O as $, h as K, o as J, p as Q, q as Z, c as G, j as tt, B as et, F as st, d as it, W as nt, i as ot, P as rt} from "./three-BOTPcgey.js";
import {G as at, T as lt, E as ct} from "./tween-C9YEcV0Y.js";
import {c as ht} from "./confetti-CrG1Kxcs.js";
import {ErrorControl as ut} from "./error-CpHXcAce.js";
import "./ZyngaOptimize-B12jz9lR.js";
import {debugControl as dt} from "./debug-BnlO3N3U.js";
const mt = new H(0,1,0)
  , pt = new H(0,0,1);
class gt extends t {
    puzzle;
    objects = new Map;
    tweens = new Array;
    _canvasSize = new W(NaN,NaN);
    hintCount = 0;
    origin = new W(NaN,NaN);
    tileSize = NaN;
    constructor(t, s) {
        super(t),
        this.puzzle = s;
        for (const [i,n] of this.puzzle.acrostic.entries())
            for (const [t,s] of n.entries()) {
                if (!s)
                    continue;
                const n = new e(this.scene);
                this.addTile(n, new W(t,i))
            }
    }
    setCanvasSize(t, e, i) {
        this._canvasSize = t;
        const {x: n, y: o} = this._canvasSize
          , r = .12 * o;
        let a = new H;
        i.getSize(a);
        let l, c, h, u;
        n > o ? (l = 0,
        c = e.x - a.x / 2,
        h = r,
        u = o) : (l = 0,
        c = n,
        h = r,
        u = e.y - a.y / 2);
        const d = .5 * (l + c)
          , m = .5 * (h + u)
          , p = .85 * (u - h)
          , g = .85 * (c - l) / this.puzzle.width
          , f = p / this.puzzle.height
          , y = .7 * Math.min(g, f);
        this.tileSize = y;
        const w = d - .5 * ((this.puzzle.width - 1) * this.tileSize * s)
          , v = m - .5 * ((this.puzzle.height - 1) * this.tileSize * s);
        this.origin = new W(w,v);
        for (const [s,b] of this.objects.entries())
            this.setTileTransform(s, b)
    }
    getTileSize() {
        return this.tileSize
    }
    addTile(t, e, r=!1) {
        if (t instanceof i) {
            const a = new at;
            if (this.tweens.push(a),
            0 === t.object.position.x && 0 === t.object.position.y) {
                this.hintCount++,
                t.object.position.setX(this.origin.x + this.tileSize * e.x * s),
                t.object.position.setY(this.origin.y + this.tileSize * e.y * s);
                {
                    const e = {
                        scale: 1.3 * this.tileSize
                    };
                    new lt(e,a).to({
                        scale: 1 * this.tileSize
                    }, 400 * n).easing(ct.Elastic.Out).onUpdate( () => {
                        t.object.scale.setScalar(e.scale)
                    }
                    ).onComplete( () => {
                        t.object.scale.setScalar(this.tileSize)
                    }
                    ).start()
                }
                {
                    const t = r ? 16172641 : 8051917
                      , i = new F(.35 * this.tileSize,16)
                      , o = this.origin.x + this.tileSize * e.x * s
                      , l = this.origin.y + this.tileSize * e.y * s;
                    for (let e = 0; e < 4; e++) {
                        const s = new X({
                            color: t,
                            opacity: 0,
                            transparent: !0,
                            side: Y
                        })
                          , r = new V(i,s);
                        r.position.x = o,
                        r.position.y = l,
                        r.position.z = 0,
                        this.scene.add(r);
                        const c = Math.random() * Math.PI * 2
                          , h = (.05 * Math.random() + .07) * Math.PI * 2
                          , u = .75 * Math.random() + 2.5;
                        new lt({
                            amount: 0
                        },a).delay(60 * e * n).to({
                            amount: 1
                        }, 750 * n).onUpdate(t => {
                            const e = h * t.amount + c
                              , i = t.amount * this.tileSize * u;
                            r.position.x = Math.sin(e) * i + o,
                            r.position.y = Math.cos(e) * i + l;
                            const n = .5 - Math.abs(.5 - t.amount);
                            r.scale.setScalar(n),
                            s.setValues({
                                opacity: n
                            })
                        }
                        ).onComplete( () => {
                            this.scene.remove(r)
                        }
                        ).start()
                    }
                }
            } else if (t instanceof i) {
                let l = !1;
                for (const [t,s] of this.objects)
                    if (s.x === e.x && s.y === e.y && t instanceof i) {
                        l = !0;
                        break
                    }
                {
                    const i = {
                        x: t.object.position.x,
                        y: t.object.position.y
                    };
                    new lt(i,a).to({
                        x: this.origin.x + this.tileSize * e.x * s,
                        y: this.origin.y + this.tileSize * e.y * s
                    }, 1500 * n).easing(ct.Exponential.InOut).onUpdate( () => {
                        t.object.position.setX(i.x),
                        t.object.position.setY(i.y)
                    }
                    ).start()
                }
                {
                    const e = {
                        angle: 0
                    };
                    new lt(e,a).to({
                        angle: 2 * Math.PI
                    }, 1500 * n).easing(ct.Exponential.InOut).onUpdate( () => {
                        t.object.setRotationFromAxisAngle(mt, e.angle),
                        t.object.rotateX(Math.PI)
                    }
                    ).onComplete( () => {
                        t.object.setRotationFromAxisAngle(mt, 0),
                        t.object.rotateX(Math.PI)
                    }
                    ).start()
                }
                {
                    const e = {
                        scale: t.object.scale.x
                    };
                    if (l) {
                        const s = new lt(e,a).to({
                            scale: this.tileSize
                        }, 700 * n).easing(ct.Linear.In).onUpdate( () => {
                            t.object.scale.setScalar(e.scale)
                        }
                        ).onComplete( () => {
                            t.object.scale.setScalar(this.tileSize)
                        }
                        )
                          , i = new lt(e,a).to({
                            scale: 0
                        }, 100 * n).easing(ct.Linear.Out).onUpdate( () => {
                            t.object.scale.setScalar(e.scale)
                        }
                        ).onComplete( () => {
                            t.dispose(),
                            this.objects.delete(t)
                        }
                        );
                        o(s, i).start()
                    } else {
                        const s = new lt(e,a).to({
                            scale: 1.2 * this.tileSize
                        }, 1500 * n).easing(ct.Quadratic.In).onUpdate( () => {
                            t.object.scale.setScalar(e.scale)
                        }
                        )
                          , i = new lt(e,a).to({
                            scale: this.tileSize
                        }, 300 * n).easing(ct.Elastic.Out).onUpdate( () => {
                            t.object.scale.setScalar(e.scale)
                        }
                        ).onComplete( () => {
                            t.object.scale.setScalar(this.tileSize)
                        }
                        );
                        o(s, i).start()
                    }
                }
                {
                    const t = r ? 16172641 : 8051917
                      , i = new F(.35 * this.tileSize,16)
                      , o = this.origin.x + this.tileSize * e.x * s
                      , l = this.origin.y + this.tileSize * e.y * s;
                    for (let e = 0; e < 4; e++) {
                        const s = new X({
                            color: t,
                            opacity: 0,
                            transparent: !0,
                            side: Y
                        })
                          , r = new V(i,s);
                        r.position.x = o,
                        r.position.y = l,
                        r.position.z = 0,
                        this.scene.add(r);
                        const c = Math.random() * Math.PI * 2
                          , h = (.05 * Math.random() + .07) * Math.PI * 2
                          , u = .75 * Math.random() + 2.5;
                        new lt({
                            amount: 0
                        },a).delay(60 * e * n + 1400 * n).to({
                            amount: 1
                        }, 750 * n).onUpdate(t => {
                            const e = h * t.amount + c
                              , i = t.amount * this.tileSize * u;
                            r.position.x = Math.sin(e) * i + o,
                            r.position.y = Math.cos(e) * i + l;
                            const n = .5 - Math.abs(.5 - t.amount);
                            r.scale.setScalar(n),
                            s.setValues({
                                opacity: n
                            })
                        }
                        ).onComplete( () => {
                            this.scene.remove(r)
                        }
                        ).start()
                    }
                }
            }
        } else
            this.setTileTransform(t, e),
            t.object.position.setZ(10);
        this.objects.set(t, new W(e.x,e.y))
    }
    addBonusTile(t, e, s, o, r) {
        if (t instanceof i) {
            const i = new at;
            this.tweens.push(i);
            const a = 1500 * n
              , l = 1e3 * n
              , c = new W(e.x,e.y);
            c.sub(s);
            const h = c.angle()
              , u = c.length()
              , d = new $;
            d.position.x = s.x,
            d.position.y = s.y,
            d.position.z = -10,
            this.scene.add(d),
            d.add(t.object);
            const m = new W(t.object.position.x,t.object.position.y);
            m.sub(s);
            const p = m.angle()
              , g = m.length();
            t.object.position.x = g,
            t.object.position.y = 0,
            d.setRotationFromAxisAngle(pt, m.angle()),
            t.unRotateWorldZ();
            {
                const e = {
                    angle: p
                };
                new lt(e,i).delay(o).to({
                    angle: h
                }, a).easing(ct.Exponential.InOut).onUpdate( () => {
                    d.setRotationFromAxisAngle(pt, e.angle),
                    t.unRotateWorldZ()
                }
                ).onComplete( () => {
                    t.dispose(),
                    this.scene.remove(d)
                }
                ).start()
            }
            {
                const e = {
                    x: t.object.position.x
                };
                new lt(e,i).delay(o).to({
                    x: u
                }, l).easing(ct.Quadratic.In).onUpdate( () => {
                    t.object.position.setX(e.x)
                }
                ).onComplete( () => {
                    t.dispose(),
                    this.scene.remove(d),
                    0 == o && r()
                }
                ).start()
            }
            {
                const e = {
                    scale: t.object.scale.x
                };
                new lt(e,i).delay(o).to({
                    scale: .1
                }, l).easing(ct.Cubic.In).onUpdate( () => {
                    t.object.scale.setScalar(e.scale)
                }
                ).start()
            }
        }
    }
    animateOut() {
        const t = new at;
        this.tweens.push(t);
        const e = new Array;
        let[s,l] = [1e5, -1e5];
        for (const n of this.objects.keys())
            n instanceof i ? (e.push(n),
            s = Math.min(s, n.object.position.x),
            l = Math.max(l, n.object.position.x)) : n.dispose();
        const c = (l + s) / 2
          , h = this._canvasSize.x / 2 - c
          , u = Math.min(this._canvasSize.x, this._canvasSize.y);
        let d = r(["drop", "explode", "glitch", "slide", "spin"]);
        for (const [r,m] of e.entries()) {
            const e = {
                x: m.object.position.x
            }
              , s = {
                x: m.object.position.x + h
            }
              , l = new lt(e,t).to(s, 1600 * n).easing(ct.Exponential.InOut).onUpdate(t => {
                m.object.position.setX(t.x)
            }
            ).onComplete( () => {
                m.object.position.setX(s.x)
            }
            )
              , c = new K
              , p = Math.sign(r % 2 - .5);
            switch (d) {
            case "drop":
                const e = {
                    angularVelocity: {
                        x: Math.random() - .5,
                        y: Math.random() - .5,
                        z: a(1, 3) * p
                    },
                    linearVelocity: {
                        x: a(15, 20) * this.tileSize * p,
                        y: -a(25, 120) * this.tileSize,
                        z: -a(1, 10) * this.tileSize
                    }
                }
                  , s = new lt(e,t).duration(4e3).onUpdate(t => {
                    const e = c.getDelta();
                    {
                        const {x: s, y: i, z: n} = t.linearVelocity;
                        m.object.position.add(new H(s,i,n).multiplyScalar(.2 * e))
                    }
                    {
                        const {x: s, y: i, z: n} = t.angularVelocity
                          , o = new H(s,i,n).multiplyScalar(20 * e);
                        m.object.rotateX(o.x),
                        m.object.rotateY(o.y),
                        m.object.rotateZ(o.z)
                    }
                    t.linearVelocity.y += 2.8 * e * this.tileSize * u * .05
                }
                );
                o(l, s.delay(75 * r + 50)).start();
                break;
            case "explode":
                const n = {
                    angularVelocity: {
                        x: Math.random() - .5,
                        y: Math.random() - .5,
                        z: Math.random() - .5
                    },
                    linearVelocity: {
                        x: 50 * this.tileSize * p * (Math.random() / 2 + .5),
                        y: 50 * this.tileSize * -(Math.random() / 2 + .5),
                        z: 50 * this.tileSize * -(Math.random() / 2 + .5)
                    }
                }
                  , h = new lt(n,t).duration(4e3).onUpdate(t => {
                    const e = c.getDelta();
                    {
                        const {x: s, y: i, z: n} = t.linearVelocity;
                        m.object.position.add(new H(s,i,n).multiplyScalar(.2 * e))
                    }
                    {
                        const {x: s, y: i, z: n} = t.angularVelocity
                          , o = new H(s,i,n).multiplyScalar(20 * e);
                        m.object.rotateX(o.x),
                        m.object.rotateY(o.y),
                        m.object.rotateZ(o.z)
                    }
                    t.linearVelocity.y += .8 * e * this.tileSize * u * .05
                }
                );
                o(l, h.delay(25 * r + 50)).start();
                break;
            case "glitch":
                const d = {
                    coord: this.objects.get(m),
                    tile: m,
                    x: a(15, 50) * this.tileSize * p,
                    y: -a(25, 160) * this.tileSize
                }
                  , g = new lt(d,t).duration(4e3).onUpdate(t => {
                    const e = new i(this.scene,t.tile.model);
                    this.objects.set(e, t.coord),
                    e.object.position.set(t.tile.object.position.x, t.tile.object.position.y, t.tile.object.position.z - .1),
                    e.object.rotation.set(t.tile.object.rotation.x, t.tile.object.rotation.y, t.tile.object.rotation.z, t.tile.object.rotation.order),
                    e.object.scale.set(t.tile.object.scale.x, t.tile.object.scale.y, t.tile.object.scale.z),
                    t.tile = e;
                    const s = c.getDelta();
                    t.y += 2.8 * s * this.tileSize * u * .1,
                    e.object.position.add(new H(t.x,t.y,0).multiplyScalar(.2 * s))
                }
                );
                o(l, g.delay(75 * r + 50)).start();
                break;
            case "spin":
                const f = {
                    x: 0,
                    y: a(4, 15) * p,
                    z: 0
                }
                  , y = new lt(f,t).duration(1e3).onUpdate(t => {
                    const e = c.getDelta();
                    {
                        const {x: s, y: i, z: n} = t
                          , o = new H(s,i,n).multiplyScalar(e);
                        m.object.rotateX(o.x),
                        m.object.rotateY(o.y),
                        m.object.rotateZ(o.z)
                    }
                }
                )
                  , w = {
                    x: 0,
                    y: -a(5, 20) * this.tileSize,
                    z: 0
                }
                  , v = new lt(w,t).duration(3e3).onUpdate(t => {
                    const e = c.getDelta();
                    {
                        const {x: s, y: i, z: n} = t;
                        m.object.position.add(new H(s,i,n).multiplyScalar(e))
                    }
                    t.y += 2.8 * e * this.tileSize * u * .05
                }
                );
                o(l, y.delay(75 * r + 50), v).start();
                break;
            case "slide":
                const b = Math.random() > .5
                  , E = {
                    x: a(5, 20) * this.tileSize * p * (b ? 1 : 0),
                    y: a(5, 20) * this.tileSize * p * (b ? 0 : 1)
                }
                  , k = new lt(E,t).duration(4e3).onUpdate(t => {
                    const e = c.getDelta()
                      , {x: s, y: i} = t;
                    m.object.position.add(new H(s,i,0).multiplyScalar(e)),
                    t.x += Math.sin(t.x) * e * .5,
                    t.y += Math.sin(t.y) * e * .5
                }
                );
                o(l, k.delay(125 * r + 50)).start()
            }
        }
    }
    dispose() {
        if (this.objects.size) {
            for (const t of this.objects.keys())
                t.dispose();
            this.objects.clear()
        }
    }
    draw(t) {
        l(this.tweens, t)
    }
    highlightWord(t) {
        const e = new Array;
        let {x: s, y: r} = t;
        for (; ; ) {
            const n = [...this.objects.entries()].find( ([t,e]) => t instanceof i && e.x === s && e.y === r);
            if (!n)
                break;
            s += t.horizontal ? 1 : 0,
            r += t.horizontal ? 0 : 1,
            e.push(n[0].object)
        }
        if (!e.length)
            return;
        const a = new at;
        this.tweens.push(a);
        for (const [i,l] of e.entries()) {
            const t = {
                scale: 1,
                z: 0
            }
              , e = new lt(t,a).delay(60 * i * n).to({
                scale: 1.25,
                z: -150
            }, 200 * n).easing(ct.Exponential.InOut).onUpdate(t => {
                l.position.setZ(t.z),
                l.scale.setScalar(t.scale * this.tileSize)
            }
            )
              , s = new lt(t,a).to({
                scale: 1,
                z: 0
            }, 300 * n).easing(ct.Exponential.InOut).onUpdate(t => {
                l.position.setZ(t.z),
                l.scale.setScalar(t.scale * this.tileSize)
            }
            );
            o(e, s).start()
        }
    }
    setTileTransform(t, e) {
        t.object.scale.setScalar(this.tileSize),
        t.object.position.setX(this.origin.x + this.tileSize * e.x * s),
        t.object.position.setY(this.origin.y + this.tileSize * e.y * s)
    }
    waitForAnimation() {
        return c(h(this.tweens), 1e4)
    }
}
const ft = new Map;
function yt(t) {
    t.foundDomElement.innerText = t.found.toString();
    const e = `${0 == t.count ? 360 : 360 * t.found / t.count}deg`;
    t.domElement.style.setProperty("--rotation-angle", e)
}
const wt = .25
  , vt = new W(.75,.5)
  , bt = 500
  , Et = .7
  , kt = (t, e) => {
    const s = (new G).lerp(new G(3644908), e);
    t.material.setValues({
        color: s,
        opacity: tt.lerp(.12, .2, e)
    })
}
  , zt = (t, e) => {
    const s = new G(16777215).lerp(new G(8708306), e);
    t.material.setValues({
        color: s,
        opacity: tt.lerp(.12, .2, e)
    })
}
  , St = (t, e) => {
    const s = new G(16777215).lerp(new G(15554394), e);
    t.material.setValues({
        color: s,
        opacity: tt.lerp(.12, .2, e)
    })
}
  , xt = (t, e) => {
    t.material.setValues({
        opacity: tt.lerp(.12, .32, e)
    })
}
  , Dt = (t, e) => {
    const s = new G(16777215).lerp(new G(16777138), e);
    t.material.setValues({
        color: s,
        opacity: tt.lerp(.12, .2, e)
    })
}
;
class Ct extends t {
    objects = new Array;
    puzzle;
    _tiles = new Array;
    tweens = new Array;
    _canvasSize = new W(NaN,NaN);
    innerRing;
    shuffleCount = 0;
    boundingBox = new J;
    constructor(t, e) {
        super(t),
        this.puzzle = e;
        {
            const t = new V(new F(.92,64),new X({
                blending: Q,
                color: 16777215,
                opacity: .2,
                side: Y
            }));
            t.name = "mainCircle",
            t.position.setZ(10),
            this.scene.add(t),
            this.objects.push(t)
        }
        {
            const t = new V(new Z(1.6,.02,2,48),new X({
                blending: Q,
                color: 16777215,
                opacity: .05
            }));
            t.name = "outerRing",
            t.position.setZ(10),
            this.scene.add(t),
            this.objects.push(t)
        }
        {
            const t = new V(new Z(1,.05,2),new X({
                blending: Q,
                color: 16777215,
                opacity: .12
            }));
            t.name = "innerRing",
            t.position.setZ(10),
            this.scene.add(t),
            this.objects.push(t),
            this.innerRing = t
        }
        for (const s of this.puzzle.letters) {
            const t = new u(this.scene,s);
            this.objects.push(t.object),
            this._tiles.push(t)
        }
    }
    get aspect() {
        return this._canvasSize.x / this._canvasSize.y
    }
    set canvasSize(t) {
        this._canvasSize = t;
        const e = this.vmin * wt * this.scale;
        for (const i of this.objects)
            i.scale.setX(e),
            i.scale.setY(e),
            i.position.setX(t.x * (this.landscape ? vt.x : vt.y)),
            i.position.setY(t.y * (this.landscape ? vt.y : vt.x)),
            "outerRing" == i.name && this.boundingBox.setFromObject(i);
        const s = .2 * e;
        for (const i of this.tiles) {
            const e = this.puzzle.letters.indexOf(i.model)
              , n = 2 * Math.PI * e / this.puzzle.letters.length
              , o = this.landscape ? Math.PI : .5 * Math.PI
              , r = {
                x: Math.sin(n - o) * wt * this.scale * Et,
                y: Math.cos(n - o) * wt * this.scale * Et
            };
            i.object.scale.setX(s),
            i.object.scale.setY(s),
            i.object.position.setX(this.landscape ? vt.x * t.x + r.x * this.vmin : vt.y * t.x + r.y * this.vmin),
            i.object.position.setY(this.landscape ? vt.y * t.y + r.y * this.vmin : vt.x * t.y + r.x * this.vmin)
        }
    }
    get landscape() {
        return this.aspect > 1
    }
    get scale() {
        return this.aspect > 1 && this.aspect < 1.5 ? 1 - .5 * (1.5 - this.aspect) : 1
    }
    get tiles() {
        return this._tiles
    }
    get vmin() {
        return Math.min(this._canvasSize.x, this._canvasSize.y)
    }
    dispose() {
        this.objects.length && this.scene.remove(...this.objects.splice(0));
        for (const t of this._tiles.splice(0))
            t.dispose()
    }
    draw(t) {
        l(this.tweens, t)
    }
    animateInnerRing(t) {
        const e = new at;
        this.tweens.push(e);
        const s = new lt({
            progress: 0
        },e).to({
            progress: 1
        }, 250 * n).onUpdate(e => {
            t(this.innerRing, e.progress)
        }
        )
          , i = new lt({
            progress: 1
        },e).delay(250 * n).to({
            progress: 0
        }, 250 * n).onUpdate(e => {
            t(this.innerRing, e.progress)
        }
        );
        o(s, i).start()
    }
    animateOut() {
        const t = new at;
        this.tweens.push(t);
        for (const e of this.objects) {
            const s = {
                x: e.position.x
            };
            new lt(s,t).to({
                x: s.x + this._canvasSize.x / 2
            }, 400 * n).easing(ct.Cubic.Out).onUpdate( () => {
                e.position.setX(s.x)
            }
            ).start()
        }
        setTimeout( () => this.dispose(), 400)
    }
    animateOuterRing(t) {
        const e = .12
          , s = new V(new Z(1.1,0,2),new X({
            blending: Q,
            color: 16777215,
            opacity: e
        }));
        s.position.setZ(10),
        this.scene.add(s),
        this.objects.push(s),
        this.canvasSize = this._canvasSize;
        const i = new at;
        this.tweens.push(i),
        new lt({
            progress: 0,
            radius: 1.1,
            tube: 0
        },i).to({
            progress: 1,
            radius: 1.3,
            tube: .22
        }, 750 * n).easing(ct.Exponential.InOut).onUpdate(e => {
            s.geometry = new Z(e.radius,e.tube,2),
            t(s, e.progress)
        }
        ).start();
        {
            const t = new lt({
                opacity: 0
            },i).to({
                opacity: e
            }, 500 * n).onUpdate(t => {
                s.material.setValues({
                    opacity: t.opacity
                })
            }
            )
              , r = new lt({
                opacity: e
            },i).delay(350 * n).to({
                opacity: 0
            }, 500 * n).onUpdate(t => {
                s.material.setValues({
                    opacity: t.opacity
                })
            }
            ).onComplete( () => {
                this.scene.remove(s),
                this.objects.splice(this.objects.indexOf(s), 1)
            }
            );
            o(t, r).start()
        }
    }
    animateWordBonus() {
        this.animateInnerRing(kt),
        this.animateOuterRing(kt)
    }
    animateWordDuplicate() {
        this.animateInnerRing(xt)
    }
    animateWordIncorrect() {
        this.animateInnerRing(St)
    }
    animateWordSolution(t) {
        t ? (this.animateInnerRing(Dt),
        this.animateOuterRing(Dt)) : (this.animateInnerRing(zt),
        this.animateOuterRing(zt))
    }
    shuffle() {
        this.shuffleCount++;
        const {x: t, y: e} = this._canvasSize
          , s = new at;
        this.tweens.push(s);
        for (const i of this.tiles) {
            const r = this.puzzle.letters.indexOf(i.model)
              , a = (r + this.shuffleCount) % 2;
            {
                const l = 2 * Math.PI * r / this.puzzle.letters.length
                  , c = this.landscape ? Math.PI : .5 * Math.PI
                  , h = {
                    x: Math.sin(l - c) * wt * this.scale * Et,
                    y: Math.cos(l - c) * wt * this.scale * Et
                }
                  , u = {
                    x: i.object.position.x,
                    y: i.object.position.y
                }
                  , d = u
                  , m = {
                    x: this.landscape ? vt.x * t + h.x * this.vmin : vt.y * t + h.y * this.vmin,
                    y: this.landscape ? vt.y * e + h.y * this.vmin : vt.x * e + h.x * this.vmin
                }
                  , p = (new W).subVectors(d, m).normalize().multiplyScalar(.05 * this.vmin)
                  , g = new W(p.y,-p.x);
                a && (g.x = -p.y,
                g.y = p.x),
                g.x += d.x,
                g.y += d.y;
                const f = new lt(u,s).to(g, n * bt / 2).easing(ct.Exponential.In).onUpdate( () => {
                    i.object.position.setX(u.x),
                    i.object.position.setY(u.y)
                }
                )
                  , y = new lt(u,s).to(m, n * bt / 2).easing(ct.Sinusoidal.Out).onUpdate( () => {
                    i.object.position.setX(u.x),
                    i.object.position.setY(u.y)
                }
                );
                o(f, y).start()
            }
            {
                const t = a - .5
                  , e = {
                    angle: i.object.rotation.z
                }
                  , r = new lt(e,s).to({
                    angle: .25 * Math.PI * t
                }, n * bt / 2).easing(ct.Linear.In).onUpdate( () => {
                    i.object.setRotationFromAxisAngle(new H(0,0,1), e.angle)
                }
                )
                  , l = new lt(e,s).to({
                    angle: 0
                }, n * bt / 2).easing(ct.Linear.Out).onUpdate( () => {
                    i.object.setRotationFromAxisAngle(new H(0,0,1), e.angle)
                }
                );
                o(r, l).start()
            }
        }
    }
    waitForAnimation() {
        return c(h(this.tweens), 1e4)
    }
    getCenterPosition() {
        if (this.objects.length) {
            const t = this.objects[0].position;
            return new W(t.x,t.y)
        }
        return new W(0,0)
    }
    getBoundingBox() {
        return this.boundingBox.clone()
    }
}
class Tt extends t {
    _letters = new Array;
    tiles = new Array;
    tweens = new Array;
    origin = new W(NaN,NaN);
    tileSize = NaN;
    constructor(t) {
        super(t)
    }
    set canvasSize(t) {
        const {x: e, y: s} = t
          , i = e / s > 1;
        this.origin = {
            x: i ? 3 * e / 4 : e / 2,
            y: i ? s / 5 : s / 2
        },
        this.tileSize = .05 * Math.min(e, s),
        this.updateTileLayout()
    }
    get letters() {
        return this._letters
    }
    animateWordDuplicate() {
        this.updateTileLayout();
        const t = this.takeLetters();
        if (!t.length)
            return;
        const e = new at;
        this.tweens.push(e);
        const s = {
            opacity: 1,
            y: t[0].object.position.y
        };
        new lt(s,e).to({
            opacity: 0,
            y: s.y + 2 * this.tileSize
        }, 250 * n).easing(ct.Quadratic.In).onUpdate(e => {
            for (const s of t)
                s.object.position.setY(e.y),
                s.object.scale.setScalar(e.opacity * this.tileSize)
        }
        ).onComplete( () => t.forEach(t => t.dispose())).start()
    }
    clearLetters() {
        this.updateTileLayout();
        const t = this.takeLetters()
          , e = new at;
        this.tweens.push(e);
        for (const s of t) {
            const t = {
                x: s.object.position.x
            }
              , i = new lt(t,e).to({
                x: t.x - 15
            }, 75 * n).easing(ct.Quadratic.In).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            )
              , r = new lt(t,e).to({
                x: t.x + 25
            }, 150 * n).easing(ct.Quadratic.InOut).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            )
              , a = new lt(t,e).to({
                x: t.x - 35
            }, 150 * n).easing(ct.Quadratic.InOut).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            )
              , l = new lt(t,e).to({
                x: t.x + 25
            }, 150 * n).easing(ct.Quadratic.InOut).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            )
              , c = new lt(t,e).to({
                x: t.x - 15
            }, 100 * n).easing(ct.Quadratic.InOut).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            )
              , h = new lt(t,e).to({
                x: t.x + 10
            }, 100 * n).easing(ct.Quadratic.Out).onUpdate(t => {
                s.object.position.setX(t.x)
            }
            ).onComplete( () => s.dispose());
            o(i, r, a, l, c, h).start()
        }
    }
    dispose() {
        for (const t of this.tiles.splice(0))
            t.dispose();
        this._letters.splice(0)
    }
    draw(t) {
        l(this.tweens, t)
    }
    pushLetter(t) {
        this._letters.push(t);
        const e = new i(this.scene,t);
        e.object.position.setY(this.origin.y + 2 * this.tileSize),
        e.object.scale.setScalar(this.tileSize),
        this.tiles.push(e);
        const s = new at;
        this.tweens.push(s);
        const r = {
            scale: 0,
            y: this.origin.y + 2 * this.tileSize
        }
          , a = new lt(r,s).to({
            scale: this.tileSize,
            y: this.origin.y - this.tileSize
        }, 400 * n).easing(ct.Quadratic.In).onUpdate( () => {
            e.object.scale.setX(r.scale),
            e.object.scale.setY(r.scale),
            e.object.position.setY(r.y)
        }
        )
          , l = new lt(r,s).to({
            y: this.origin.y
        }, 400 * n).easing(ct.Elastic.Out).onUpdate( () => {
            e.object.scale.setX(this.tileSize),
            e.object.scale.setY(this.tileSize),
            e.object.position.setY(r.y)
        }
        );
        o(a, l).start(),
        this.updateTileLayout()
    }
    popLetter() {
        const t = this.tiles.pop();
        if (this._letters.pop(),
        !t)
            return;
        const e = new at;
        this.tweens.push(e);
        const s = {
            scale: this.tileSize
        }
          , i = new lt(s,e).to({
            scale: 1.5 * this.tileSize
        }, 250 * n).easing(ct.Quadratic.InOut).onUpdate( () => {
            t.object.scale.setX(s.scale),
            t.object.scale.setY(s.scale)
        }
        )
          , r = new lt(s,e).to({
            scale: 0
        }, 150 * n).easing(ct.Quadratic.InOut).onUpdate( () => {
            t.object.scale.setX(s.scale),
            t.object.scale.setY(s.scale)
        }
        ).onComplete( () => t.dispose());
        o(i, r).start()
    }
    takeLetters() {
        const t = this.tiles.splice(0);
        return this.dispose(),
        t
    }
    updateTileLayout() {
        const t = .5 * (this.tiles.length * this.tileSize * s);
        for (const [e,i] of this.tiles.entries())
            i.object.scale.setX(this.tileSize),
            i.object.scale.setY(this.tileSize),
            i.object.position.setX(this.origin.x - t + e * this.tileSize * s + this.tileSize * s * .5),
            i.object.position.setY(this.origin.y)
    }
    waitForAnimation() {
        return c(h(this.tweens), 1e4)
    }
    stopMovement() {
        d(this.tweens),
        this.updateTileLayout()
    }
    length() {
        return this._letters.length
    }
}
class Lt extends m {
    constructor() {
        super("menuHelp"),
        this.div.addEventListener("click", this.#t)
    }
    dispose() {
        super.dispose(),
        this.div.removeEventListener("click", this.#t)
    }
    #t = () => {
        this.closeButtonClick()
    }
    ;
    show() {
        this.animate("fadeIn")
    }
}
class Bt extends m {
    sdk;
    zdk;
    url;
    constructor(t, e) {
        super("personalDataRequest"),
        this.sdk = t,
        this.zdk = e,
        this.playerIdDomElement.innerText = e.account.getDetails().playerId.toString(),
        this.closeButtonDomElement.addEventListener("click", this.#e),
        this.personalDataRequestLinkDomElement.addEventListener("click", this.#s),
        this.supportLinkDomElement.addEventListener("click", this.#i)
    }
    get closeButtonDomElement() {
        return this.querySelector("button.okay")
    }
    get gamePinDomElement() {
        return this.querySelector("span.gamePin")
    }
    get personalDataRequestLinkDomElement() {
        return this.querySelector("a.personalDataRequest")
    }
    get playerIdDomElement() {
        return this.querySelector("span.playerId")
    }
    get supportLinkDomElement() {
        return this.querySelector("a.support")
    }
    dispose() {
        super.dispose(),
        this.closeButtonDomElement.removeEventListener("click", this.#e),
        this.personalDataRequestLinkDomElement.removeEventListener("click", this.#s),
        this.supportLinkDomElement.removeEventListener("click", this.#i)
    }
    #e = () => {
        p("click"),
        this.animate("fadeOut", {
            callback: this.#n
        })
    }
    ;
    #n = () => {
        super.fadeOut()
    }
    ;
    #s = () => {
        p("back"),
        this.sdk.openExternalLink(this.url)
    }
    ;
    #i = () => {
        p("back"),
        this.sdk.openExternalLink(this.zdk.supportUrl)
    }
    ;
    async show() {
        const t = await this.zdk.retrieveComplianceData();
        this.gamePinDomElement.innerText = t.pin,
        this.url = t.url,
        this.animate("fadeIn")
    }
}
class Pt {
    onclick = new g;
    div;
    constructor(t) {
        this.div = t,
        this.div.addEventListener("click", this.onImageClick)
    }
    dispose() {
        this.div.removeEventListener("click", this.onImageClick)
    }
    get imageDomElement() {
        return this.div.querySelector("img")
    }
    get textDomElement() {
        return this.div.querySelector("span")
    }
    get toggled() {
        return "ON" === this.textDomElement.innerText
    }
    set toggled(t) {
        this.textDomElement.innerText = t ? "ON" : "OFF",
        this.imageDomElement.src = t ? "slider_true.png" : "slider_false.png"
    }
    onImageClick = () => {
        const t = this.toggled;
        this.toggled = !t,
        this.onclick.fire(!t)
    }
}
class Mt extends m {
    musicToggle = new Pt(this.musicDomElement);
    soundToggle = new Pt(this.soundDomElement);
    sdk;
    user;
    zdk;
    constructor(t, e, s, i) {
        super("menuSettings"),
        this.user = t,
        this.sdk = s,
        this.zdk = i,
        this.musicToggle.onclick.addListener(this.#o),
        this.musicToggle.toggled = this.user.music,
        this.soundToggle.onclick.addListener(this.#r),
        this.soundToggle.toggled = this.user.sound,
        this.personalDataRequestAnchorDomElement.addEventListener("click", this.#a),
        this.privacyPolicyLinkDomElement.addEventListener("click", this.#l),
        this.termsOfServiceLinkDomElement.addEventListener("click", this.#c),
        this.supportDomElement.addEventListener("click", this.#h),
        this.buildDomElement.innerText = `${e}`;
        const {playerId: n} = this.zdk.account.getDetails();
        this.zidDomElement.innerText = `Player ID ${n}`
    }
    get musicDomElement() {
        return this.querySelector("div.music")
    }
    get soundDomElement() {
        return this.querySelector("div.sound")
    }
    get buildDomElement() {
        return this.querySelector("div.build")
    }
    get personalDataRequestAnchorDomElement() {
        return this.querySelector("a.personalDataRequest")
    }
    get privacyPolicyLinkDomElement() {
        return this.querySelector("a.privacyPolicy")
    }
    get termsOfServiceLinkDomElement() {
        return this.querySelector("a.termsOfService")
    }
    get zidDomElement() {
        return this.querySelector("div.zid")
    }
    get supportDomElement() {
        return this.querySelector("button.support")
    }
    dispose() {
        super.dispose(),
        this.musicToggle.dispose(),
        this.soundToggle.dispose(),
        this.personalDataRequestAnchorDomElement.removeEventListener("click", this.#a),
        this.privacyPolicyLinkDomElement.removeEventListener("click", this.#l),
        this.termsOfServiceLinkDomElement.removeEventListener("click", this.#c),
        this.supportDomElement.removeEventListener("click", this.#h)
    }
    #o = t => {
        p("back"),
        this.user.music = t,
        f(this.user),
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "music",
            phylum: t ? "on" : "off",
            value: 1
        })
    }
    ;
    #a = async () => {
        p("back");
        try {
            const t = new Bt(this.sdk,this.zdk);
            await t.show()
        } catch (t) {
            const e = "Unable to show compliance dialog";
            console.error(new Error(e,{
                cause: t
            })),
            ut.show({
                cause: t,
                message: e,
                zdk: this.zdk
            })
        }
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "personal_data_request",
            phylum: "click",
            value: 1
        })
    }
    ;
    #l = () => {
        p("back"),
        this.sdk.openExternalLink(this.zdk.privacyPolicyUrl),
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "privacy_policy",
            phylum: "click",
            class: this.zdk.privacyPolicyUrl,
            value: 1
        })
    }
    ;
    #r = t => {
        this.user.sound = t,
        p("back"),
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "sound",
            phylum: t ? "on" : "off",
            value: 1
        })
    }
    ;
    #c = () => {
        p("back"),
        this.sdk.openExternalLink(this.zdk.termsOfServiceUrl),
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "tos",
            phylum: "click",
            class: this.zdk.termsOfServiceUrl,
            value: 1
        })
    }
    ;
    #h = () => {
        const {supportUrl: t} = this.zdk;
        this.sdk.openExternalLink(t),
        this.zdk.logCount({
            counter: "settings_dialog",
            kingdom: "support",
            phylum: "click",
            class: t,
            value: 1
        })
    }
    ;
    show() {
        this.animate("fadeIn")
    }
}
var At, jt, It = {};
var _t, Ut = {}, Rt = {};
function Nt() {
    if (_t)
        return Rt;
    let t;
    _t = 1;
    const e = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706];
    return Rt.getSymbolSize = function(t) {
        if (!t)
            throw new Error('"version" cannot be null or undefined');
        if (t < 1 || t > 40)
            throw new Error('"version" should be in range from 1 to 40');
        return 4 * t + 17
    }
    ,
    Rt.getSymbolTotalCodewords = function(t) {
        return e[t]
    }
    ,
    Rt.getBCHDigit = function(t) {
        let e = 0;
        for (; 0 !== t; )
            e++,
            t >>>= 1;
        return e
    }
    ,
    Rt.setToSJISFunction = function(e) {
        if ("function" != typeof e)
            throw new Error('"toSJISFunc" is not a valid function.');
        t = e
    }
    ,
    Rt.isKanjiModeEnabled = function() {
        return void 0 !== t
    }
    ,
    Rt.toSJIS = function(e) {
        return t(e)
    }
    ,
    Rt
}
var Ot, qt, Wt, Ht, Ft, Xt = {};
function Yt() {
    return Ot || (Ot = 1,
    (t = Xt).L = {
        bit: 1
    },
    t.M = {
        bit: 0
    },
    t.Q = {
        bit: 3
    },
    t.H = {
        bit: 2
    },
    t.isValid = function(t) {
        return t && void 0 !== t.bit && t.bit >= 0 && t.bit < 4
    }
    ,
    t.from = function(e, s) {
        if (t.isValid(e))
            return e;
        try {
            return function(e) {
                if ("string" != typeof e)
                    throw new Error("Param is not a string");
                switch (e.toLowerCase()) {
                case "l":
                case "low":
                    return t.L;
                case "m":
                case "medium":
                    return t.M;
                case "q":
                case "quartile":
                    return t.Q;
                case "h":
                case "high":
                    return t.H;
                default:
                    throw new Error("Unknown EC Level: " + e)
                }
            }(e)
        } catch (i) {
            return s
        }
    }
    ),
    Xt;
    var t
}
var Vt, $t = {};
var Kt, Jt = {};
var Qt, Zt = {};
var Gt, te = {};
function ee() {
    if (Gt)
        return te;
    Gt = 1;
    const t = Yt()
      , e = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81]
      , s = [7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430];
    return te.getBlocksCount = function(s, i) {
        switch (i) {
        case t.L:
            return e[4 * (s - 1) + 0];
        case t.M:
            return e[4 * (s - 1) + 1];
        case t.Q:
            return e[4 * (s - 1) + 2];
        case t.H:
            return e[4 * (s - 1) + 3];
        default:
            return
        }
    }
    ,
    te.getTotalCodewordsCount = function(e, i) {
        switch (i) {
        case t.L:
            return s[4 * (e - 1) + 0];
        case t.M:
            return s[4 * (e - 1) + 1];
        case t.Q:
            return s[4 * (e - 1) + 2];
        case t.H:
            return s[4 * (e - 1) + 3];
        default:
            return
        }
    }
    ,
    te
}
var se, ie, ne, oe, re = {}, ae = {};
function le() {
    return ie || (ie = 1,
    function(t) {
        const e = function() {
            if (se)
                return ae;
            se = 1;
            const t = new Uint8Array(512)
              , e = new Uint8Array(256);
            return function() {
                let s = 1;
                for (let i = 0; i < 255; i++)
                    t[i] = s,
                    e[s] = i,
                    s <<= 1,
                    256 & s && (s ^= 285);
                for (let e = 255; e < 512; e++)
                    t[e] = t[e - 255]
            }(),
            ae.log = function(t) {
                if (t < 1)
                    throw new Error("log(" + t + ")");
                return e[t]
            }
            ,
            ae.exp = function(e) {
                return t[e]
            }
            ,
            ae.mul = function(s, i) {
                return 0 === s || 0 === i ? 0 : t[e[s] + e[i]]
            }
            ,
            ae
        }();
        t.mul = function(t, s) {
            const i = new Uint8Array(t.length + s.length - 1);
            for (let n = 0; n < t.length; n++)
                for (let o = 0; o < s.length; o++)
                    i[n + o] ^= e.mul(t[n], s[o]);
            return i
        }
        ,
        t.mod = function(t, s) {
            let i = new Uint8Array(t);
            for (; i.length - s.length >= 0; ) {
                const t = i[0];
                for (let o = 0; o < s.length; o++)
                    i[o] ^= e.mul(s[o], t);
                let n = 0;
                for (; n < i.length && 0 === i[n]; )
                    n++;
                i = i.slice(n)
            }
            return i
        }
        ,
        t.generateECPolynomial = function(s) {
            let i = new Uint8Array([1]);
            for (let n = 0; n < s; n++)
                i = t.mul(i, new Uint8Array([1, e.exp(n)]));
            return i
        }
    }(re)),
    re
}
var ce, he = {}, ue = {}, de = {};
function me() {
    return ce || (ce = 1,
    de.isValid = function(t) {
        return !isNaN(t) && t >= 1 && t <= 40
    }
    ),
    de
}
var pe, ge, fe, ye = {};
function we() {
    if (pe)
        return ye;
    pe = 1;
    const t = "[0-9]+";
    let e = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    e = e.replace(/u/g, "\\u");
    const s = "(?:(?![A-Z0-9 $%*+\\-./:]|" + e + ")(?:.|[\r\n]))+";
    ye.KANJI = new RegExp(e,"g"),
    ye.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),
    ye.BYTE = new RegExp(s,"g"),
    ye.NUMERIC = new RegExp(t,"g"),
    ye.ALPHANUMERIC = new RegExp("[A-Z $%*+\\-./:]+","g");
    const i = new RegExp("^" + e + "$")
      , n = new RegExp("^" + t + "$")
      , o = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    return ye.testKanji = function(t) {
        return i.test(t)
    }
    ,
    ye.testNumeric = function(t) {
        return n.test(t)
    }
    ,
    ye.testAlphanumeric = function(t) {
        return o.test(t)
    }
    ,
    ye
}
function ve() {
    return ge || (ge = 1,
    function(t) {
        const e = me()
          , s = we();
        t.NUMERIC = {
            id: "Numeric",
            bit: 1,
            ccBits: [10, 12, 14]
        },
        t.ALPHANUMERIC = {
            id: "Alphanumeric",
            bit: 2,
            ccBits: [9, 11, 13]
        },
        t.BYTE = {
            id: "Byte",
            bit: 4,
            ccBits: [8, 16, 16]
        },
        t.KANJI = {
            id: "Kanji",
            bit: 8,
            ccBits: [8, 10, 12]
        },
        t.MIXED = {
            bit: -1
        },
        t.getCharCountIndicator = function(t, s) {
            if (!t.ccBits)
                throw new Error("Invalid mode: " + t);
            if (!e.isValid(s))
                throw new Error("Invalid version: " + s);
            return s >= 1 && s < 10 ? t.ccBits[0] : s < 27 ? t.ccBits[1] : t.ccBits[2]
        }
        ,
        t.getBestModeForData = function(e) {
            return s.testNumeric(e) ? t.NUMERIC : s.testAlphanumeric(e) ? t.ALPHANUMERIC : s.testKanji(e) ? t.KANJI : t.BYTE
        }
        ,
        t.toString = function(t) {
            if (t && t.id)
                return t.id;
            throw new Error("Invalid mode")
        }
        ,
        t.isValid = function(t) {
            return t && t.bit && t.ccBits
        }
        ,
        t.from = function(e, s) {
            if (t.isValid(e))
                return e;
            try {
                return function(e) {
                    if ("string" != typeof e)
                        throw new Error("Param is not a string");
                    switch (e.toLowerCase()) {
                    case "numeric":
                        return t.NUMERIC;
                    case "alphanumeric":
                        return t.ALPHANUMERIC;
                    case "kanji":
                        return t.KANJI;
                    case "byte":
                        return t.BYTE;
                    default:
                        throw new Error("Unknown mode: " + e)
                    }
                }(e)
            } catch (i) {
                return s
            }
        }
    }(ue)),
    ue
}
function be() {
    return fe || (fe = 1,
    function(t) {
        const e = Nt()
          , s = ee()
          , i = Yt()
          , n = ve()
          , o = me()
          , r = e.getBCHDigit(7973);
        function a(t, e) {
            return n.getCharCountIndicator(t, e) + 4
        }
        function l(t, e) {
            let s = 0;
            return t.forEach(function(t) {
                const i = a(t.mode, e);
                s += i + t.getBitsLength()
            }),
            s
        }
        t.from = function(t, e) {
            return o.isValid(t) ? parseInt(t, 10) : e
        }
        ,
        t.getCapacity = function(t, i, r) {
            if (!o.isValid(t))
                throw new Error("Invalid QR Code version");
            void 0 === r && (r = n.BYTE);
            const l = 8 * (e.getSymbolTotalCodewords(t) - s.getTotalCodewordsCount(t, i));
            if (r === n.MIXED)
                return l;
            const c = l - a(r, t);
            switch (r) {
            case n.NUMERIC:
                return Math.floor(c / 10 * 3);
            case n.ALPHANUMERIC:
                return Math.floor(c / 11 * 2);
            case n.KANJI:
                return Math.floor(c / 13);
            case n.BYTE:
            default:
                return Math.floor(c / 8)
            }
        }
        ,
        t.getBestVersionForData = function(e, s) {
            let o;
            const r = i.from(s, i.M);
            if (Array.isArray(e)) {
                if (e.length > 1)
                    return function(e, s) {
                        for (let i = 1; i <= 40; i++)
                            if (l(e, i) <= t.getCapacity(i, s, n.MIXED))
                                return i
                    }(e, r);
                if (0 === e.length)
                    return 1;
                o = e[0]
            } else
                o = e;
            return function(e, s, i) {
                for (let n = 1; n <= 40; n++)
                    if (s <= t.getCapacity(n, i, e))
                        return n
            }(o.mode, o.getLength(), r)
        }
        ,
        t.getEncodedBits = function(t) {
            if (!o.isValid(t) || t < 7)
                throw new Error("Invalid QR Code version");
            let s = t << 12;
            for (; e.getBCHDigit(s) - r >= 0; )
                s ^= 7973 << e.getBCHDigit(s) - r;
            return t << 12 | s
        }
    }(he)),
    he
}
var Ee, ke = {};
var ze, Se, xe, De, Ce, Te, Le, Be, Pe = {};
var Me, Ae, je, Ie = {
    exports: {}
};
function _e() {
    return Ae || (Ae = 1,
    function(t) {
        const e = ve()
          , s = function() {
            if (Se)
                return ze;
            Se = 1;
            const t = ve();
            function e(e) {
                this.mode = t.NUMERIC,
                this.data = e.toString()
            }
            return e.getBitsLength = function(t) {
                return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0)
            }
            ,
            e.prototype.getLength = function() {
                return this.data.length
            }
            ,
            e.prototype.getBitsLength = function() {
                return e.getBitsLength(this.data.length)
            }
            ,
            e.prototype.write = function(t) {
                let e, s, i;
                for (e = 0; e + 3 <= this.data.length; e += 3)
                    s = this.data.substr(e, 3),
                    i = parseInt(s, 10),
                    t.put(i, 10);
                const n = this.data.length - e;
                n > 0 && (s = this.data.substr(e),
                i = parseInt(s, 10),
                t.put(i, 3 * n + 1))
            }
            ,
            ze = e
        }()
          , i = function() {
            if (De)
                return xe;
            De = 1;
            const t = ve()
              , e = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"];
            function s(e) {
                this.mode = t.ALPHANUMERIC,
                this.data = e
            }
            return s.getBitsLength = function(t) {
                return 11 * Math.floor(t / 2) + t % 2 * 6
            }
            ,
            s.prototype.getLength = function() {
                return this.data.length
            }
            ,
            s.prototype.getBitsLength = function() {
                return s.getBitsLength(this.data.length)
            }
            ,
            s.prototype.write = function(t) {
                let s;
                for (s = 0; s + 2 <= this.data.length; s += 2) {
                    let i = 45 * e.indexOf(this.data[s]);
                    i += e.indexOf(this.data[s + 1]),
                    t.put(i, 11)
                }
                this.data.length % 2 && t.put(e.indexOf(this.data[s]), 6)
            }
            ,
            xe = s
        }()
          , n = function() {
            if (Te)
                return Ce;
            Te = 1;
            const t = ve();
            function e(e) {
                this.mode = t.BYTE,
                this.data = "string" == typeof e ? (new TextEncoder).encode(e) : new Uint8Array(e)
            }
            return e.getBitsLength = function(t) {
                return 8 * t
            }
            ,
            e.prototype.getLength = function() {
                return this.data.length
            }
            ,
            e.prototype.getBitsLength = function() {
                return e.getBitsLength(this.data.length)
            }
            ,
            e.prototype.write = function(t) {
                for (let e = 0, s = this.data.length; e < s; e++)
                    t.put(this.data[e], 8)
            }
            ,
            Ce = e
        }()
          , o = function() {
            if (Be)
                return Le;
            Be = 1;
            const t = ve()
              , e = Nt();
            function s(e) {
                this.mode = t.KANJI,
                this.data = e
            }
            return s.getBitsLength = function(t) {
                return 13 * t
            }
            ,
            s.prototype.getLength = function() {
                return this.data.length
            }
            ,
            s.prototype.getBitsLength = function() {
                return s.getBitsLength(this.data.length)
            }
            ,
            s.prototype.write = function(t) {
                let s;
                for (s = 0; s < this.data.length; s++) {
                    let i = e.toSJIS(this.data[s]);
                    if (i >= 33088 && i <= 40956)
                        i -= 33088;
                    else {
                        if (!(i >= 57408 && i <= 60351))
                            throw new Error("Invalid SJIS character: " + this.data[s] + "\nMake sure your charset is UTF-8");
                        i -= 49472
                    }
                    i = 192 * (i >>> 8 & 255) + (255 & i),
                    t.put(i, 13)
                }
            }
            ,
            Le = s
        }()
          , r = we()
          , a = Nt()
          , l = function() {
            return Me ? Ie.exports : (Me = 1,
            Ie.exports = t = {
                single_source_shortest_paths: function(e, s, i) {
                    var n = {}
                      , o = {};
                    o[s] = 0;
                    var r, a, l, c, h, u, d, m = t.PriorityQueue.make();
                    for (m.push(s, 0); !m.empty(); )
                        for (l in a = (r = m.pop()).value,
                        c = r.cost,
                        h = e[a] || {})
                            h.hasOwnProperty(l) && (u = c + h[l],
                            d = o[l],
                            (void 0 === o[l] || d > u) && (o[l] = u,
                            m.push(l, u),
                            n[l] = a));
                    if (void 0 !== i && void 0 === o[i]) {
                        var p = ["Could not find a path from ", s, " to ", i, "."].join("");
                        throw new Error(p)
                    }
                    return n
                },
                extract_shortest_path_from_predecessor_list: function(t, e) {
                    for (var s = [], i = e; i; )
                        s.push(i),
                        t[i],
                        i = t[i];
                    return s.reverse(),
                    s
                },
                find_path: function(e, s, i) {
                    var n = t.single_source_shortest_paths(e, s, i);
                    return t.extract_shortest_path_from_predecessor_list(n, i)
                },
                PriorityQueue: {
                    make: function(e) {
                        var s, i = t.PriorityQueue, n = {};
                        for (s in e = e || {},
                        i)
                            i.hasOwnProperty(s) && (n[s] = i[s]);
                        return n.queue = [],
                        n.sorter = e.sorter || i.default_sorter,
                        n
                    },
                    default_sorter: function(t, e) {
                        return t.cost - e.cost
                    },
                    push: function(t, e) {
                        var s = {
                            value: t,
                            cost: e
                        };
                        this.queue.push(s),
                        this.queue.sort(this.sorter)
                    },
                    pop: function() {
                        return this.queue.shift()
                    },
                    empty: function() {
                        return 0 === this.queue.length
                    }
                }
            });
            var t
        }();
        function c(t) {
            return unescape(encodeURIComponent(t)).length
        }
        function h(t, e, s) {
            const i = [];
            let n;
            for (; null !== (n = t.exec(s)); )
                i.push({
                    data: n[0],
                    index: n.index,
                    mode: e,
                    length: n[0].length
                });
            return i
        }
        function u(t) {
            const s = h(r.NUMERIC, e.NUMERIC, t)
              , i = h(r.ALPHANUMERIC, e.ALPHANUMERIC, t);
            let n, o;
            a.isKanjiModeEnabled() ? (n = h(r.BYTE, e.BYTE, t),
            o = h(r.KANJI, e.KANJI, t)) : (n = h(r.BYTE_KANJI, e.BYTE, t),
            o = []);
            return s.concat(i, n, o).sort(function(t, e) {
                return t.index - e.index
            }).map(function(t) {
                return {
                    data: t.data,
                    mode: t.mode,
                    length: t.length
                }
            })
        }
        function d(t, r) {
            switch (r) {
            case e.NUMERIC:
                return s.getBitsLength(t);
            case e.ALPHANUMERIC:
                return i.getBitsLength(t);
            case e.KANJI:
                return o.getBitsLength(t);
            case e.BYTE:
                return n.getBitsLength(t)
            }
        }
        function m(t, r) {
            let l;
            const c = e.getBestModeForData(t);
            if (l = e.from(r, c),
            l !== e.BYTE && l.bit < c.bit)
                throw new Error('"' + t + '" cannot be encoded with mode ' + e.toString(l) + ".\n Suggested mode is: " + e.toString(c));
            switch (l !== e.KANJI || a.isKanjiModeEnabled() || (l = e.BYTE),
            l) {
            case e.NUMERIC:
                return new s(t);
            case e.ALPHANUMERIC:
                return new i(t);
            case e.KANJI:
                return new o(t);
            case e.BYTE:
                return new n(t)
            }
        }
        t.fromArray = function(t) {
            return t.reduce(function(t, e) {
                return "string" == typeof e ? t.push(m(e, null)) : e.data && t.push(m(e.data, e.mode)),
                t
            }, [])
        }
        ,
        t.fromString = function(s, i) {
            const n = function(t) {
                const s = [];
                for (let i = 0; i < t.length; i++) {
                    const n = t[i];
                    switch (n.mode) {
                    case e.NUMERIC:
                        s.push([n, {
                            data: n.data,
                            mode: e.ALPHANUMERIC,
                            length: n.length
                        }, {
                            data: n.data,
                            mode: e.BYTE,
                            length: n.length
                        }]);
                        break;
                    case e.ALPHANUMERIC:
                        s.push([n, {
                            data: n.data,
                            mode: e.BYTE,
                            length: n.length
                        }]);
                        break;
                    case e.KANJI:
                        s.push([n, {
                            data: n.data,
                            mode: e.BYTE,
                            length: c(n.data)
                        }]);
                        break;
                    case e.BYTE:
                        s.push([{
                            data: n.data,
                            mode: e.BYTE,
                            length: c(n.data)
                        }])
                    }
                }
                return s
            }(u(s, a.isKanjiModeEnabled()))
              , o = function(t, s) {
                const i = {}
                  , n = {
                    start: {}
                };
                let o = ["start"];
                for (let r = 0; r < t.length; r++) {
                    const a = t[r]
                      , l = [];
                    for (let t = 0; t < a.length; t++) {
                        const c = a[t]
                          , h = "" + r + t;
                        l.push(h),
                        i[h] = {
                            node: c,
                            lastCount: 0
                        },
                        n[h] = {};
                        for (let t = 0; t < o.length; t++) {
                            const r = o[t];
                            i[r] && i[r].node.mode === c.mode ? (n[r][h] = d(i[r].lastCount + c.length, c.mode) - d(i[r].lastCount, c.mode),
                            i[r].lastCount += c.length) : (i[r] && (i[r].lastCount = c.length),
                            n[r][h] = d(c.length, c.mode) + 4 + e.getCharCountIndicator(c.mode, s))
                        }
                    }
                    o = l
                }
                for (let e = 0; e < o.length; e++)
                    n[o[e]].end = 0;
                return {
                    map: n,
                    table: i
                }
            }(n, i)
              , r = l.find_path(o.map, "start", "end")
              , h = [];
            for (let t = 1; t < r.length - 1; t++)
                h.push(o.table[r[t]].node);
            return t.fromArray(function(t) {
                return t.reduce(function(t, e) {
                    const s = t.length - 1 >= 0 ? t[t.length - 1] : null;
                    return s && s.mode === e.mode ? (t[t.length - 1].data += e.data,
                    t) : (t.push(e),
                    t)
                }, [])
            }(h))
        }
        ,
        t.rawSplit = function(e) {
            return t.fromArray(u(e, a.isKanjiModeEnabled()))
        }
    }(Pe)),
    Pe
}
function Ue() {
    if (je)
        return Ut;
    je = 1;
    const t = Nt()
      , e = Yt()
      , s = function() {
        if (Wt)
            return qt;
        function t() {
            this.buffer = [],
            this.length = 0
        }
        return Wt = 1,
        t.prototype = {
            get: function(t) {
                const e = Math.floor(t / 8);
                return 1 == (this.buffer[e] >>> 7 - t % 8 & 1)
            },
            put: function(t, e) {
                for (let s = 0; s < e; s++)
                    this.putBit(1 == (t >>> e - s - 1 & 1))
            },
            getLengthInBits: function() {
                return this.length
            },
            putBit: function(t) {
                const e = Math.floor(this.length / 8);
                this.buffer.length <= e && this.buffer.push(0),
                t && (this.buffer[e] |= 128 >>> this.length % 8),
                this.length++
            }
        },
        qt = t
    }()
      , i = function() {
        if (Ft)
            return Ht;
        function t(t) {
            if (!t || t < 1)
                throw new Error("BitMatrix size must be defined and greater than 0");
            this.size = t,
            this.data = new Uint8Array(t * t),
            this.reservedBit = new Uint8Array(t * t)
        }
        return Ft = 1,
        t.prototype.set = function(t, e, s, i) {
            const n = t * this.size + e;
            this.data[n] = s,
            i && (this.reservedBit[n] = !0)
        }
        ,
        t.prototype.get = function(t, e) {
            return this.data[t * this.size + e]
        }
        ,
        t.prototype.xor = function(t, e, s) {
            this.data[t * this.size + e] ^= s
        }
        ,
        t.prototype.isReserved = function(t, e) {
            return this.reservedBit[t * this.size + e]
        }
        ,
        Ht = t
    }()
      , n = (Vt || (Vt = 1,
    function(t) {
        const e = Nt().getSymbolSize;
        t.getRowColCoords = function(t) {
            if (1 === t)
                return [];
            const s = Math.floor(t / 7) + 2
              , i = e(t)
              , n = 145 === i ? 26 : 2 * Math.ceil((i - 13) / (2 * s - 2))
              , o = [i - 7];
            for (let e = 1; e < s - 1; e++)
                o[e] = o[e - 1] - n;
            return o.push(6),
            o.reverse()
        }
        ,
        t.getPositions = function(e) {
            const s = []
              , i = t.getRowColCoords(e)
              , n = i.length;
            for (let t = 0; t < n; t++)
                for (let e = 0; e < n; e++)
                    0 === t && 0 === e || 0 === t && e === n - 1 || t === n - 1 && 0 === e || s.push([i[t], i[e]]);
            return s
        }
    }($t)),
    $t)
      , o = function() {
        if (Kt)
            return Jt;
        Kt = 1;
        const t = Nt().getSymbolSize;
        return Jt.getPositions = function(e) {
            const s = t(e);
            return [[0, 0], [s - 7, 0], [0, s - 7]]
        }
        ,
        Jt
    }()
      , r = (Qt || (Qt = 1,
    function(t) {
        t.Patterns = {
            PATTERN000: 0,
            PATTERN001: 1,
            PATTERN010: 2,
            PATTERN011: 3,
            PATTERN100: 4,
            PATTERN101: 5,
            PATTERN110: 6,
            PATTERN111: 7
        };
        const e = 3
          , s = 3
          , i = 40
          , n = 10;
        function o(e, s, i) {
            switch (e) {
            case t.Patterns.PATTERN000:
                return (s + i) % 2 == 0;
            case t.Patterns.PATTERN001:
                return s % 2 == 0;
            case t.Patterns.PATTERN010:
                return i % 3 == 0;
            case t.Patterns.PATTERN011:
                return (s + i) % 3 == 0;
            case t.Patterns.PATTERN100:
                return (Math.floor(s / 2) + Math.floor(i / 3)) % 2 == 0;
            case t.Patterns.PATTERN101:
                return s * i % 2 + s * i % 3 == 0;
            case t.Patterns.PATTERN110:
                return (s * i % 2 + s * i % 3) % 2 == 0;
            case t.Patterns.PATTERN111:
                return (s * i % 3 + (s + i) % 2) % 2 == 0;
            default:
                throw new Error("bad maskPattern:" + e)
            }
        }
        t.isValid = function(t) {
            return null != t && "" !== t && !isNaN(t) && t >= 0 && t <= 7
        }
        ,
        t.from = function(e) {
            return t.isValid(e) ? parseInt(e, 10) : void 0
        }
        ,
        t.getPenaltyN1 = function(t) {
            const s = t.size;
            let i = 0
              , n = 0
              , o = 0
              , r = null
              , a = null;
            for (let l = 0; l < s; l++) {
                n = o = 0,
                r = a = null;
                for (let c = 0; c < s; c++) {
                    let s = t.get(l, c);
                    s === r ? n++ : (n >= 5 && (i += e + (n - 5)),
                    r = s,
                    n = 1),
                    s = t.get(c, l),
                    s === a ? o++ : (o >= 5 && (i += e + (o - 5)),
                    a = s,
                    o = 1)
                }
                n >= 5 && (i += e + (n - 5)),
                o >= 5 && (i += e + (o - 5))
            }
            return i
        }
        ,
        t.getPenaltyN2 = function(t) {
            const e = t.size;
            let i = 0;
            for (let s = 0; s < e - 1; s++)
                for (let n = 0; n < e - 1; n++) {
                    const e = t.get(s, n) + t.get(s, n + 1) + t.get(s + 1, n) + t.get(s + 1, n + 1);
                    4 !== e && 0 !== e || i++
                }
            return i * s
        }
        ,
        t.getPenaltyN3 = function(t) {
            const e = t.size;
            let s = 0
              , n = 0
              , o = 0;
            for (let i = 0; i < e; i++) {
                n = o = 0;
                for (let r = 0; r < e; r++)
                    n = n << 1 & 2047 | t.get(i, r),
                    r >= 10 && (1488 === n || 93 === n) && s++,
                    o = o << 1 & 2047 | t.get(r, i),
                    r >= 10 && (1488 === o || 93 === o) && s++
            }
            return s * i
        }
        ,
        t.getPenaltyN4 = function(t) {
            let e = 0;
            const s = t.data.length;
            for (let i = 0; i < s; i++)
                e += t.data[i];
            return Math.abs(Math.ceil(100 * e / s / 5) - 10) * n
        }
        ,
        t.applyMask = function(t, e) {
            const s = e.size;
            for (let i = 0; i < s; i++)
                for (let n = 0; n < s; n++)
                    e.isReserved(n, i) || e.xor(n, i, o(t, n, i))
        }
        ,
        t.getBestMask = function(e, s) {
            const i = Object.keys(t.Patterns).length;
            let n = 0
              , o = 1 / 0;
            for (let r = 0; r < i; r++) {
                s(r),
                t.applyMask(r, e);
                const i = t.getPenaltyN1(e) + t.getPenaltyN2(e) + t.getPenaltyN3(e) + t.getPenaltyN4(e);
                t.applyMask(r, e),
                i < o && (o = i,
                n = r)
            }
            return n
        }
    }(Zt)),
    Zt)
      , a = ee()
      , l = function() {
        if (oe)
            return ne;
        oe = 1;
        const t = le();
        function e(t) {
            this.genPoly = void 0,
            this.degree = t,
            this.degree && this.initialize(this.degree)
        }
        return e.prototype.initialize = function(e) {
            this.degree = e,
            this.genPoly = t.generateECPolynomial(this.degree)
        }
        ,
        e.prototype.encode = function(e) {
            if (!this.genPoly)
                throw new Error("Encoder not initialized");
            const s = new Uint8Array(e.length + this.degree);
            s.set(e);
            const i = t.mod(s, this.genPoly)
              , n = this.degree - i.length;
            if (n > 0) {
                const t = new Uint8Array(this.degree);
                return t.set(i, n),
                t
            }
            return i
        }
        ,
        ne = e
    }()
      , c = be()
      , h = function() {
        if (Ee)
            return ke;
        Ee = 1;
        const t = Nt()
          , e = t.getBCHDigit(1335);
        return ke.getEncodedBits = function(s, i) {
            const n = s.bit << 3 | i;
            let o = n << 10;
            for (; t.getBCHDigit(o) - e >= 0; )
                o ^= 1335 << t.getBCHDigit(o) - e;
            return 21522 ^ (n << 10 | o)
        }
        ,
        ke
    }()
      , u = ve()
      , d = _e();
    function m(t, e, s) {
        const i = t.size
          , n = h.getEncodedBits(e, s);
        let o, r;
        for (o = 0; o < 15; o++)
            r = 1 == (n >> o & 1),
            o < 6 ? t.set(o, 8, r, !0) : o < 8 ? t.set(o + 1, 8, r, !0) : t.set(i - 15 + o, 8, r, !0),
            o < 8 ? t.set(8, i - o - 1, r, !0) : o < 9 ? t.set(8, 15 - o - 1 + 1, r, !0) : t.set(8, 15 - o - 1, r, !0);
        t.set(i - 8, 8, 1, !0)
    }
    function p(e, i, n) {
        const o = new s;
        n.forEach(function(t) {
            o.put(t.mode.bit, 4),
            o.put(t.getLength(), u.getCharCountIndicator(t.mode, e)),
            t.write(o)
        });
        const r = 8 * (t.getSymbolTotalCodewords(e) - a.getTotalCodewordsCount(e, i));
        for (o.getLengthInBits() + 4 <= r && o.put(0, 4); o.getLengthInBits() % 8 != 0; )
            o.putBit(0);
        const c = (r - o.getLengthInBits()) / 8;
        for (let t = 0; t < c; t++)
            o.put(t % 2 ? 17 : 236, 8);
        return function(e, s, i) {
            const n = t.getSymbolTotalCodewords(s)
              , o = a.getTotalCodewordsCount(s, i)
              , r = n - o
              , c = a.getBlocksCount(s, i)
              , h = n % c
              , u = c - h
              , d = Math.floor(n / c)
              , m = Math.floor(r / c)
              , p = m + 1
              , g = d - m
              , f = new l(g);
            let y = 0;
            const w = new Array(c)
              , v = new Array(c);
            let b = 0;
            const E = new Uint8Array(e.buffer);
            for (let t = 0; t < c; t++) {
                const e = t < u ? m : p;
                w[t] = E.slice(y, y + e),
                v[t] = f.encode(w[t]),
                y += e,
                b = Math.max(b, e)
            }
            const k = new Uint8Array(n);
            let z, S, x = 0;
            for (z = 0; z < b; z++)
                for (S = 0; S < c; S++)
                    z < w[S].length && (k[x++] = w[S][z]);
            for (z = 0; z < g; z++)
                for (S = 0; S < c; S++)
                    k[x++] = v[S][z];
            return k
        }(o, e, i)
    }
    function g(e, s, a, l) {
        let h;
        if (Array.isArray(e))
            h = d.fromArray(e);
        else {
            if ("string" != typeof e)
                throw new Error("Invalid data");
            {
                let t = s;
                if (!t) {
                    const s = d.rawSplit(e);
                    t = c.getBestVersionForData(s, a)
                }
                h = d.fromString(e, t || 40)
            }
        }
        const u = c.getBestVersionForData(h, a);
        if (!u)
            throw new Error("The amount of data is too big to be stored in a QR Code");
        if (s) {
            if (s < u)
                throw new Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + u + ".\n")
        } else
            s = u;
        const g = p(s, a, h)
          , f = t.getSymbolSize(s)
          , y = new i(f);
        return function(t, e) {
            const s = t.size
              , i = o.getPositions(e);
            for (let n = 0; n < i.length; n++) {
                const e = i[n][0]
                  , o = i[n][1];
                for (let i = -1; i <= 7; i++)
                    if (!(e + i <= -1 || s <= e + i))
                        for (let n = -1; n <= 7; n++)
                            o + n <= -1 || s <= o + n || (i >= 0 && i <= 6 && (0 === n || 6 === n) || n >= 0 && n <= 6 && (0 === i || 6 === i) || i >= 2 && i <= 4 && n >= 2 && n <= 4 ? t.set(e + i, o + n, !0, !0) : t.set(e + i, o + n, !1, !0))
            }
        }(y, s),
        function(t) {
            const e = t.size;
            for (let s = 8; s < e - 8; s++) {
                const e = s % 2 == 0;
                t.set(s, 6, e, !0),
                t.set(6, s, e, !0)
            }
        }(y),
        function(t, e) {
            const s = n.getPositions(e);
            for (let i = 0; i < s.length; i++) {
                const e = s[i][0]
                  , n = s[i][1];
                for (let s = -2; s <= 2; s++)
                    for (let i = -2; i <= 2; i++)
                        -2 === s || 2 === s || -2 === i || 2 === i || 0 === s && 0 === i ? t.set(e + s, n + i, !0, !0) : t.set(e + s, n + i, !1, !0)
            }
        }(y, s),
        m(y, a, 0),
        s >= 7 && function(t, e) {
            const s = t.size
              , i = c.getEncodedBits(e);
            let n, o, r;
            for (let a = 0; a < 18; a++)
                n = Math.floor(a / 3),
                o = a % 3 + s - 8 - 3,
                r = 1 == (i >> a & 1),
                t.set(n, o, r, !0),
                t.set(o, n, r, !0)
        }(y, s),
        function(t, e) {
            const s = t.size;
            let i = -1
              , n = s - 1
              , o = 7
              , r = 0;
            for (let a = s - 1; a > 0; a -= 2)
                for (6 === a && a--; ; ) {
                    for (let s = 0; s < 2; s++)
                        if (!t.isReserved(n, a - s)) {
                            let i = !1;
                            r < e.length && (i = 1 == (e[r] >>> o & 1)),
                            t.set(n, a - s, i),
                            o--,
                            -1 === o && (r++,
                            o = 7)
                        }
                    if (n += i,
                    n < 0 || s <= n) {
                        n -= i,
                        i = -i;
                        break
                    }
                }
        }(y, g),
        isNaN(l) && (l = r.getBestMask(y, m.bind(null, y, a))),
        r.applyMask(l, y),
        m(y, a, l),
        {
            modules: y,
            version: s,
            errorCorrectionLevel: a,
            maskPattern: l,
            segments: h
        }
    }
    return Ut.create = function(s, i) {
        if (void 0 === s || "" === s)
            throw new Error("No input text");
        let n, o, a = e.M;
        return void 0 !== i && (a = e.from(i.errorCorrectionLevel, e.M),
        n = c.from(i.version),
        o = r.from(i.maskPattern),
        i.toSJISFunc && t.setToSJISFunction(i.toSJISFunc)),
        g(s, n, a, o)
    }
    ,
    Ut
}
var Re, Ne, Oe = {}, qe = {};
function We() {
    return Re || (Re = 1,
    function(t) {
        function e(t) {
            if ("number" == typeof t && (t = t.toString()),
            "string" != typeof t)
                throw new Error("Color should be defined as hex string");
            let e = t.slice().replace("#", "").split("");
            if (e.length < 3 || 5 === e.length || e.length > 8)
                throw new Error("Invalid hex color: " + t);
            3 !== e.length && 4 !== e.length || (e = Array.prototype.concat.apply([], e.map(function(t) {
                return [t, t]
            }))),
            6 === e.length && e.push("F", "F");
            const s = parseInt(e.join(""), 16);
            return {
                r: s >> 24 & 255,
                g: s >> 16 & 255,
                b: s >> 8 & 255,
                a: 255 & s,
                hex: "#" + e.slice(0, 6).join("")
            }
        }
        t.getOptions = function(t) {
            t || (t = {}),
            t.color || (t.color = {});
            const s = void 0 === t.margin || null === t.margin || t.margin < 0 ? 4 : t.margin
              , i = t.width && t.width >= 21 ? t.width : void 0
              , n = t.scale || 4;
            return {
                width: i,
                scale: i ? 4 : n,
                margin: s,
                color: {
                    dark: e(t.color.dark || "#000000ff"),
                    light: e(t.color.light || "#ffffffff")
                },
                type: t.type,
                rendererOpts: t.rendererOpts || {}
            }
        }
        ,
        t.getScale = function(t, e) {
            return e.width && e.width >= t + 2 * e.margin ? e.width / (t + 2 * e.margin) : e.scale
        }
        ,
        t.getImageWidth = function(e, s) {
            const i = t.getScale(e, s);
            return Math.floor((e + 2 * s.margin) * i)
        }
        ,
        t.qrToImageData = function(e, s, i) {
            const n = s.modules.size
              , o = s.modules.data
              , r = t.getScale(n, i)
              , a = Math.floor((n + 2 * i.margin) * r)
              , l = i.margin * r
              , c = [i.color.light, i.color.dark];
            for (let t = 0; t < a; t++)
                for (let s = 0; s < a; s++) {
                    let h = 4 * (t * a + s)
                      , u = i.color.light;
                    if (t >= l && s >= l && t < a - l && s < a - l) {
                        u = c[o[Math.floor((t - l) / r) * n + Math.floor((s - l) / r)] ? 1 : 0]
                    }
                    e[h++] = u.r,
                    e[h++] = u.g,
                    e[h++] = u.b,
                    e[h] = u.a
                }
        }
    }(qe)),
    qe
}
function He() {
    return Ne || (Ne = 1,
    function(t) {
        const e = We();
        t.render = function(t, s, i) {
            let n = i
              , o = s;
            void 0 !== n || s && s.getContext || (n = s,
            s = void 0),
            s || (o = function() {
                try {
                    return document.createElement("canvas")
                } catch (t) {
                    throw new Error("You need to specify a canvas element")
                }
            }()),
            n = e.getOptions(n);
            const r = e.getImageWidth(t.modules.size, n)
              , a = o.getContext("2d")
              , l = a.createImageData(r, r);
            return e.qrToImageData(l.data, t, n),
            function(t, e, s) {
                t.clearRect(0, 0, e.width, e.height),
                e.style || (e.style = {}),
                e.height = s,
                e.width = s,
                e.style.height = s + "px",
                e.style.width = s + "px"
            }(a, o, r),
            a.putImageData(l, 0, 0),
            o
        }
        ,
        t.renderToDataURL = function(e, s, i) {
            let n = i;
            void 0 !== n || s && s.getContext || (n = s,
            s = void 0),
            n || (n = {});
            const o = t.render(e, s, n)
              , r = n.type || "image/png"
              , a = n.rendererOpts || {};
            return o.toDataURL(r, a.quality)
        }
    }(Oe)),
    Oe
}
var Fe, Xe, Ye = {};
function Ve() {
    if (Fe)
        return Ye;
    Fe = 1;
    const t = We();
    function e(t, e) {
        const s = t.a / 255
          , i = e + '="' + t.hex + '"';
        return s < 1 ? i + " " + e + '-opacity="' + s.toFixed(2).slice(1) + '"' : i
    }
    function s(t, e, s) {
        let i = t + e;
        return void 0 !== s && (i += " " + s),
        i
    }
    return Ye.render = function(i, n, o) {
        const r = t.getOptions(n)
          , a = i.modules.size
          , l = i.modules.data
          , c = a + 2 * r.margin
          , h = r.color.light.a ? "<path " + e(r.color.light, "fill") + ' d="M0 0h' + c + "v" + c + 'H0z"/>' : ""
          , u = "<path " + e(r.color.dark, "stroke") + ' d="' + function(t, e, i) {
            let n = ""
              , o = 0
              , r = !1
              , a = 0;
            for (let l = 0; l < t.length; l++) {
                const c = Math.floor(l % e)
                  , h = Math.floor(l / e);
                c || r || (r = !0),
                t[l] ? (a++,
                l > 0 && c > 0 && t[l - 1] || (n += r ? s("M", c + i, .5 + h + i) : s("m", o, 0),
                o = 0,
                r = !1),
                c + 1 < e && t[l + 1] || (n += s("h", a),
                a = 0)) : o++
            }
            return n
        }(l, a, r.margin) + '"/>'
          , d = 'viewBox="0 0 ' + c + " " + c + '"'
          , m = '<svg xmlns="http://www.w3.org/2000/svg" ' + (r.width ? 'width="' + r.width + '" height="' + r.width + '" ' : "") + d + ' shape-rendering="crispEdges">' + h + u + "</svg>\n";
        return "function" == typeof o && o(null, m),
        m
    }
    ,
    Ye
}
var $e = function() {
    if (Xe)
        return It;
    Xe = 1;
    const t = jt ? At : (jt = 1,
    At = function() {
        return "function" == typeof Promise && Promise.prototype && Promise.prototype.then
    }
    )
      , e = Ue()
      , s = He()
      , i = Ve();
    function n(s, i, n, o, r) {
        const a = [].slice.call(arguments, 1)
          , l = a.length
          , c = "function" == typeof a[l - 1];
        if (!c && !t())
            throw new Error("Callback required as last argument");
        if (!c) {
            if (l < 1)
                throw new Error("Too few arguments provided");
            return 1 === l ? (n = i,
            i = o = void 0) : 2 !== l || i.getContext || (o = n,
            n = i,
            i = void 0),
            new Promise(function(t, r) {
                try {
                    const r = e.create(n, o);
                    t(s(r, i, o))
                } catch (a) {
                    r(a)
                }
            }
            )
        }
        if (l < 2)
            throw new Error("Too few arguments provided");
        2 === l ? (r = n,
        n = i,
        i = o = void 0) : 3 === l && (i.getContext && void 0 === r ? (r = o,
        o = void 0) : (r = o,
        o = n,
        n = i,
        i = void 0));
        try {
            const t = e.create(n, o);
            r(null, s(t, i, o))
        } catch (h) {
            r(h)
        }
    }
    return It.create = e.create,
    It.toCanvas = n.bind(null, s.render),
    It.toDataURL = n.bind(null, s.renderToDataURL),
    It.toString = n.bind(null, function(t, e, s) {
        return i.render(t, s)
    }),
    It
}();
class Ke extends m {
    sdk;
    user;
    xpromo;
    constructor(t, e, s, i) {
        super("xpromo"),
        this.sdk = e,
        this.user = i,
        this.xpromo = new Je(this.querySelector(".xpromo"),t,this.user,this.sdk,s)
    }
    dispose() {
        super.dispose(),
        this.xpromo.dispose()
    }
    show() {
        this.animate("fadeIn");
        const t = this.user.lastCompletedDate === y + this.user.debugDayOffset;
        this.xpromo.show(t, {
            delayMs: 0
        })
    }
}
class Je extends w {
    name;
    sdk;
    user;
    xpromo;
    xpromoSpecial;
    zdk;
    showCount = 0;
    constructor(t, e, s, i, n, o) {
        super(t),
        this.name = e,
        this.sdk = i,
        this.user = s,
        this.xpromo = e,
        this.xpromoSpecial = o,
        this.zdk = n;
        for (const r of this.buttonDomElements)
            r.addEventListener("click", this.#u);
        this.div.style.display = "none";
        for (const r of this.inertDomElements)
            r.addEventListener("touchstart", this.#d)
    }
    get buttonDomElements() {
        const t = [];
        for (const e of this.linksDomElements)
            for (const s of e.querySelectorAll("button"))
                t.push(s);
        return t
    }
    get hasAds() {
        return this.user.hasAds(this.xpromo)
    }
    get inertDomElements() {
        return [...this.div.querySelectorAll("div.links>div")]
    }
    get isDesktop() {
        return this.sdk.getPlatform() === R.DESKTOP
    }
    get linksDomElements() {
        return this.div.querySelectorAll("div.links")
    }
    dispose() {
        for (const t of this.buttonDomElements)
            t.removeEventListener("click", this.#u);
        for (const t of this.inertDomElements)
            t.removeEventListener("touchstart", this.#d)
    }
    #u = t => {
        if (!(t.target instanceof HTMLButtonElement))
            return;
        if ("special" === t.target.dataset.ad) {
            this.zdk.logCount({
                counter: "screen",
                kingdom: "more_games_dialog",
                phylum: "view",
                class: v
            });
            return void new Ke(this.xpromoSpecial ?? this.xpromo,this.sdk,this.zdk,this.user).show()
        }
        if (this.sdk.getPlatform() === R.DESKTOP)
            return;
        const e = t.target.dataset.ad
          , s = this.user.xPromo.variables[this.xpromo].find(t => "ad" === t.type && t.id === e);
        if (this.zdk.logCount({
            counter: "xPromo_click",
            kingdom: this.xpromo,
            phylum: v,
            class: this.user.xPromo.variant,
            genus: s?.url,
            value: 1
        }),
        s) {
            if (!s?.url)
                return;
            p("click"),
            this.sdk.openExternalLink(s.url)
        }
    }
    ;
    #d = t => {
        t.preventDefault()
    }
    ;
    show(t, e) {
        if (!this.user.hasAds(this.xpromo))
            return;
        this.showCount++;
        const s = this.showCount;
        this.div.style.display = "";
        const i = this.user.xPromo.variables[this.xpromo] ?? [];
        i.filter(t => "ad" === t.type && t.url).length;
        const n = [...this.linksDomElements];
        let o = e?.delayMs;
        void 0 === o && (o = 1e3);
        const r = e?.maxAds ?? 99;
        for (const c of n)
            for (const t of [...c.children])
                t instanceof HTMLElement && (t.style.visibility = "hidden");
        let a = 0
          , l = [];
        t: for (const c of i) {
            if (e?.maxAds && "ad" !== c.type)
                continue;
            const i = c;
            switch (c.type) {
            case "break":
                if (1 === r)
                    continue;
                for (; a < n.length; ) {
                    const e = t && void 0 !== i.textIfComplete ? i.textIfComplete : i.text;
                    let r = "break";
                    e && (r = i.line ? "breakText" : "text");
                    const c = n[a].querySelector(`[data-ad='${r}']`);
                    if (c instanceof HTMLElement) {
                        i.text && (c.querySelector("p").innerText = e),
                        b(c),
                        setTimeout( () => {
                            this.showCount === s && (E.call(c, "slideUpIn"),
                            c.style.visibility = "")
                        }
                        , o),
                        c.style.display = "",
                        l.push(c);
                        break
                    }
                    a++
                }
                break;
            case "ad":
                const e = i.id.endsWith("special") && r > 1
                  , c = 1 === r && !i.url && !i.id.endsWith("special");
                if (e || c)
                    continue;
                const h = i.id;
                for (; a < n.length; ) {
                    const t = n[a].querySelector(`[data-ad='${h}']`);
                    if (console.log(a, t),
                    t instanceof HTMLElement) {
                        if (i.gradient && (t.style.background = `var(${i.gradient})`),
                        i.incentiveImage) {
                            t.querySelector("img.info").src = i.incentiveImage
                        }
                        if (i.lines)
                            for (const [s,n] of t.querySelectorAll("span.line").entries())
                                n instanceof HTMLSpanElement && (n.innerText = i.lines[s] ?? "");
                        const e = t.querySelector("span.cta");
                        e && (i.cta && (e.innerText = i.cta),
                        e.style.display = i.cta ? "inherit" : "none"),
                        "special" !== h && (this.isDesktop && t instanceof HTMLButtonElement && (t.style.pointerEvents = "none"),
                        this.isDesktop && i.url && setTimeout(async () => {
                            if (this.showCount !== s)
                                return;
                            const e = await (n = i.url,
                            $e.toDataURL(n, {
                                margin: 0,
                                scale: 1,
                                type: "image/png",
                                errorCorrectionLevel: "low",
                                color: {
                                    dark: "#ffffffff",
                                    light: "#00000000"
                                }
                            }));
                            var n;
                            const o = t.querySelector("img");
                            o.id = "qr",
                            o.dataset.qr = "true",
                            o.src = e
                        }
                        )),
                        b(t),
                        setTimeout( () => {
                            this.showCount === s && (E.call(t, "slideUpIn"),
                            t.style.visibility = "")
                        }
                        , 100 * l.length + o),
                        t.style.display = "",
                        l.push(t);
                        break
                    }
                    a++
                }
                if ("special" === h)
                    break t;
                if (l.length > r)
                    break t
            }
        }
        for (const c of n)
            for (const t of [...c.children])
                t instanceof HTMLElement && !l.includes(t) && (t.style.display = "none")
    }
}
class Qe extends m {
    sdk;
    user;
    xpromo;
    zdk;
    constructor(t, e, s) {
        super("menuStats"),
        this.sdk = e,
        this.user = t,
        this.zdk = s,
        this.xpromo = new Je(this.querySelector(".xpromo"),"stats_screen",t,e,s),
        this.bestStreakDomElement.innerText = k(t.bestStreak),
        this.currentStreakDomElement.innerText = k(t.currentStreak),
        this.inviteButtonDomElement.addEventListener("click", this.#m);
        const i = e.getContext();
        this.inviteButtonDomElement.disabled = 1 == i.type || 3 == i.type
    }
    get bestStreakDomElement() {
        return this.querySelector("div>div.streaks>div>div>span.bestStreak")
    }
    get currentStreakDomElement() {
        return this.querySelector("div>div.streaks>div>div>span.currentStreak")
    }
    get inviteButtonDomElement() {
        return this.querySelector("div>div.social>button")
    }
    dispose() {
        super.dispose(),
        this.inviteButtonDomElement.removeEventListener("click", this.#m),
        this.xpromo.dispose()
    }
    #m = async () => {
        p("click");
        try {
            await this.sdk.openInviteDialog()
        } catch (t) {
            console.warn("Unable to invite", t)
        }
        this.zdk.logCount({
            counter: "invite_friend",
            kingdom: "stats_dialog",
            value: 1
        })
    }
    ;
    show() {
        this.animate("fadeIn");
        const t = this.user.lastCompletedDate === y + this.user.debugDayOffset;
        this.xpromo.show(t, {
            delayMs: 0
        })
    }
}
class Ze extends z {
    user;
    sdk;
    zdk;
    xpromo = "more_games_screen";
    constructor(t, e, s, i) {
        super(t),
        this.sdk = e,
        this.zdk = s,
        this.user = i,
        this.helpButtonDomElement?.addEventListener("click", this.#p),
        this.settingsButtonDomElement.addEventListener("click", this.#g),
        this.statsButtonDomElement?.addEventListener("click", this.#f),
        this.xPromoButtonDomElement?.addEventListener("click", this.#y)
    }
    get headerDomElement() {
        return this.querySelector("div.header")
    }
    get helpButtonDomElement() {
        return this.headerDomElement.querySelector(".gameHeaderButtons>button.help")
    }
    get settingsButtonDomElement() {
        return this.headerDomElement.querySelector(".gameHeaderButtons>button.settings")
    }
    get statsButtonDomElement() {
        return this.headerDomElement.querySelector(".gameHeaderButtons>button.stats")
    }
    get xPromoButtonDomElement() {
        return this.headerDomElement.querySelector(".gameHeaderButtons>button.crossPromo")
    }
    dispose() {
        this.helpButtonDomElement?.removeEventListener("click", this.#p),
        this.settingsButtonDomElement.removeEventListener("click", this.#g),
        this.statsButtonDomElement?.removeEventListener("click", this.#f),
        this.xPromoButtonDomElement?.removeEventListener("click", this.#y)
    }
    #p = () => {
        this.disabled || (p("back"),
        this.showHelp())
    }
    ;
    #g = () => {
        this.disabled || (p("back"),
        this.showSettings())
    }
    ;
    #f = () => {
        this.disabled || (p("back"),
        this.showStats())
    }
    ;
    #y = () => {
        this.disabled || (p("back"),
        this.showXPromo(this.xpromo))
    }
    ;
    showHelp() {
        this.modalShown();
        const t = new Lt;
        t.onhide.addListener( () => {
            this.modalHidden()
        }
        ),
        t.show(),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "ftue_dialog",
            phylum: "view",
            class: v,
            value: 1
        })
    }
    showSettings() {
        this.modalShown();
        const t = S.buildNumber
          , e = new Mt(this.user,t,this.sdk,this.zdk);
        e.onhide.addListener( () => {
            this.modalHidden()
        }
        ),
        e.show(),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "settings_dialog",
            phylum: "view",
            class: v,
            value: 1
        })
    }
    showStats() {
        this.modalShown();
        const t = new Qe(this.user,this.sdk,this.zdk);
        t.onhide.addListener( () => {
            this.modalHidden()
        }
        ),
        t.show(),
        this.updateXPromo(),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "stats_dialog",
            phylum: "view",
            class: v,
            value: 1
        })
    }
    showXPromo(t) {
        this.zdk.logCount({
            counter: "screen",
            kingdom: "more_games_dialog",
            phylum: "view",
            class: v,
            value: 1
        });
        const e = Object.values(this.user.xPromo.variables[t]);
        if (1 === e.length) {
            const t = e.filter(t => "ad" === t.type && t.url);
            return void (1 === t.length && this.sdk.openExternalLink(t[0].url))
        }
        this.modalShown();
        const s = new Ke(t,this.sdk,this.zdk,this.user);
        s.onhide.addListener( () => {
            this.modalHidden()
        }
        ),
        s.show()
    }
    updateXPromo() {
        this.xPromoButtonDomElement && (this.xPromoButtonDomElement.style.display = this.user.hasAds(this.xpromo) ? "" : "None")
    }
    modalShown() {
        this.unfocused = !0
    }
    modalHidden() {
        this.unfocused = !1
    }
}
class Ge extends m {
    constructor(t) {
        super("bonus");
        const e = t.wordsUntilNextBonus;
        e <= t.bonusRemaining ? this.bonusRemainingCountDomElement.innerText = e.toString() : this.bonusMoreDomElement.style.display = "none",
        yt({
            count: S.puzzleBonusesPerHint,
            domElement: this.bonusDomElement,
            found: t.bonusCount,
            foundDomElement: this.bonusFoundCountDomElement
        }),
        this.bonusWordsDomElement.innerHTML = "";
        const s = t.totalBonusWords - t.bonusRemaining;
        this.totalBonusCountDomElement.innerHTML = `${s}/${t.totalBonusWords}`;
        for (const i of t.solvedBonusWords) {
            const t = document.createElement("span");
            t.innerText = i,
            t.classList.add("headlineXSmall"),
            this.bonusWordsDomElement.appendChild(t)
        }
        this.div.addEventListener("click", this.#t)
    }
    get bonusDomElement() {
        return this.querySelector("div.bonus")
    }
    get bonusFoundCountDomElement() {
        return this.bonusDomElement.querySelector("span.count")
    }
    get bonusMoreDomElement() {
        return this.querySelector("p.message>span.more")
    }
    get bonusRemainingCountDomElement() {
        return this.bonusMoreDomElement.querySelector("span.count")
    }
    get bonusWordsDomElement() {
        return this.querySelector("div.found")
    }
    get totalBonusCountDomElement() {
        return this.querySelector(".totalBonusCount")
    }
    dispose() {
        super.dispose(),
        this.div.removeEventListener("click", this.#t)
    }
    #t = () => {
        this.closeButtonClick()
    }
    ;
    show() {
        this.animate("fadeIn")
    }
}
class ts extends m {
    sdk;
    user;
    xpromo;
    zdk;
    #w = !1;
    constructor(t, e, s) {
        super("leaderboard"),
        this.sdk = e,
        this.user = t,
        this.zdk = s,
        this.xpromo = new Je(this.querySelector(".xpromo"),"leaderboard_screen",t,e,s),
        this.todayDomElement.addEventListener("click", this.#v),
        this.yesterdayDomElement.addEventListener("click", this.#b)
    }
    get leadersTableDomElement() {
        return this.querySelector("table.leaders>tbody")
    }
    get todayDomElement() {
        return this.querySelector("div.tabs>div.today")
    }
    get yesterdayDomElement() {
        return this.querySelector("div.tabs>div.yesterday")
    }
    get youDomElement() {
        return this.querySelector("div.you")
    }
    get youLeaderTableDomElement() {
        return this.querySelector("div.you>table.leaders>tbody")
    }
    dispose() {
        super.dispose(),
        this.todayDomElement.removeEventListener("click", this.#v),
        this.yesterdayDomElement.removeEventListener("click", this.#b),
        this.xpromo.dispose()
    }
    #v = () => {
        this.disabled || (p("click"),
        this.dayClick(!1))
    }
    ;
    #b = () => {
        this.disabled || (p("click"),
        this.dayClick(!0))
    }
    ;
    async dayClick(t) {
        if (t !== this.#w) {
            this.disabled = !0,
            this.#w = t;
            try {
                await this.update()
            } catch (e) {
                this.#w = !t;
                const s = "Unable to load leaderboards";
                return console.warn(new Error(s,{
                    cause: e
                })),
                ut.show({
                    callback: () => {
                        this.disabled = !1
                    }
                    ,
                    cause: e,
                    continue: !0,
                    message: s,
                    zdk: this.zdk
                }),
                Promise.resolve()
            }
            this.disabled = !1
        }
    }
    destroy() {
        this.dispose()
    }
    show() {
        this.animate("fadeIn");
        const t = this.user.lastCompletedDate === y + this.user.debugDayOffset;
        this.xpromo.show(t, {
            delayMs: 0
        })
    }
    async update() {
        this.todayDomElement.classList.toggle("selected", !this.#w),
        this.yesterdayDomElement.classList.toggle("selected", this.#w);
        const t = this.#w ? 1 : 0
          , e = `puzzle---${y + this.user.debugDayOffset - t}a`
          , s = {
            competition_rank: !0,
            extra: !0
        }
          , i = (await this.zdk.getDataFromLeaderboard(e, {
            ...s,
            rank: 0,
            after: 100
        }))[e]
          , n = this.leadersTableDomElement;
        es(n),
        es(this.youLeaderTableDomElement);
        for (const a of i)
            N(n, a);
        let o;
        const r = await this.zdk.getScore(e, s);
        if (r) {
            const t = r[e];
            if (t) {
                o = t[this.zdk.account.getDetails().playerId.toString()][0]
            }
        }
        return o && N(this.youLeaderTableDomElement, o),
        this.youDomElement.style.display = o ? "unset" : "none",
        this.zdk.logCount({
            counter: "screen",
            kingdom: "leaderboard",
            phylum: "view",
            class: v,
            family: this.#w ? "yesterday_leaderboard" : "today_leaderboard",
            value: 1
        }),
        Promise.resolve()
    }
}
function es(t, e=0) {
    for (; t.children.length > e; )
        t.removeChild(t.children[e])
}
class ss extends t {
    alignForAds = !1;
    puzzle;
    objects = new Map;
    _canvasSize = new W(NaN,NaN);
    origin = new W(NaN,NaN);
    tileSize = NaN;
    _background;
    constructor(t, s) {
        super(t),
        this.puzzle = s;
        for (const [n,o] of this.puzzle.acrostic.entries())
            for (const [t,s] of o.entries()) {
                if (!s)
                    continue;
                const o = new e(this.scene);
                this.addTile(o, new W(t,n));
                const r = this.puzzle.getSolutionAt(t, n);
                if (r) {
                    const e = new i(this.scene,r);
                    this.addTile(e, new W(t,n))
                }
            }
        this._background = this.createBackground(),
        this.scene.add(this._background)
    }
    set canvasSize(t) {
        this._canvasSize = t;
        const {x: e, y: i} = this._canvasSize
          , n = document.querySelector("#completedRule").getBoundingClientRect().bottom;
        let o, r, a, l;
        e > i ? (o = 0,
        r = .3 * e,
        a = n,
        l = i) : (o = 0,
        r = e,
        a = n,
        l = i);
        const c = .5 * (o + r)
          , h = .5 * (a + l)
          , u = .9 * (l - a)
          , d = .9 * (r - o) / this.puzzle.width
          , m = u / this.puzzle.height
          , p = .7 * Math.min(d, m);
        this.tileSize = p;
        const g = c - .5 * ((this.puzzle.width - 1) * this.tileSize * s)
          , f = h - .5 * ((this.puzzle.height - 1) * this.tileSize * s);
        this.origin = new W(g,f);
        for (const [s,y] of this.objects.entries())
            this.setTileTransform(s, y);
        this._background.position.set(0, n, 1),
        this._background.scale.set(r, i, 1)
    }
    addTile(t, e) {
        this.setTileTransform(t, e),
        t.object.position.setZ(1.5),
        this.objects.set(t, new W(e.x,e.y))
    }
    dispose() {
        if (this.objects.size) {
            for (const t of this.objects.keys())
                t.dispose();
            this.objects.clear()
        }
    }
    draw(t) {}
    setTileTransform(t, e) {
        t.object.scale.setScalar(this.tileSize),
        t.object.position.setX(this.origin.x + this.tileSize * e.x * s),
        t.object.position.setY(this.origin.y + this.tileSize * e.y * s)
    }
    createBackground() {
        const t = new X({
            blending: Q,
            color: 16777215,
            opacity: .15
        });
        t.vertexColors = !0;
        const e = new et;
        e.setAttribute("position", new st([0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0],3));
        const s = new G(8810724).toArray()
          , i = new G(15328255).toArray();
        let n = new Float32Array(18);
        n.set(i, 0),
        n.set(s, 3),
        n.set(i, 6),
        n.set(i, 9),
        n.set(s, 12),
        n.set(s, 15),
        e.setAttribute("color", new it(n,3)),
        e.computeVertexNormals();
        const o = new V(e,t);
        return o.position.set(0, 0, 10),
        o
    }
}
const is = {
    alpha: !0,
    antialias: !0
}
  , ns = new rt;
ns.near = x - 1e3,
ns.far = x + 100,
ns.position.setZ(-x);
class os extends m {
    board;
    gl = new nt(is);
    scene = new ot;
    user;
    xpromo;
    zdk;
    constructor(t, e, s, i) {
        super("completed"),
        this.user = e,
        this.zdk = i,
        this.xpromo = new Je(this.querySelector(".xpromo"),"view_completed_puzzle",e,s,i),
        this.board = new ss(this.scene,t),
        this.modalDomElement.prepend(this.gl.domElement),
        this.bonusWordsDomElement.innerHTML = "";
        for (const o of t.solvedBonusWords) {
            const t = document.createElement("span");
            t.innerText = o,
            t.classList.add("headlineXSmall"),
            t.classList.add("solved"),
            this.bonusWordsDomElement.appendChild(t)
        }
        for (const o of t.unsolvedBonusWords) {
            const t = document.createElement("span");
            t.innerText = o,
            t.classList.add("headlineXSmall"),
            t.classList.add("unsolved"),
            this.bonusWordsDomElement.appendChild(t)
        }
        const n = t.totalBonusWords - t.bonusRemaining;
        this.totalBonusCountDomElement.innerHTML = `${n}/${t.totalBonusWords} Bonus Words Found`,
        this.gl.setAnimationLoop(this.onAnimate),
        window.addEventListener("resize", this.onResize)
    }
    get modalDomElement() {
        return this.div.querySelector(".modal")
    }
    get bonusWordsDomElement() {
        return this.querySelector("div.completedFound")
    }
    get totalBonusCountDomElement() {
        return this.querySelector("div.completedTotalBonusCount")
    }
    dispose() {
        super.dispose(),
        this.modalDomElement.removeChild(this.gl.domElement),
        this.board.dispose(),
        this.xpromo.dispose()
    }
    onAnimate = t => {
        this.board.draw(t),
        this.gl.render(this.scene, ns)
    }
    ;
    onResize = () => {
        const t = this.canvasSize
          , {x: e, y: s} = t;
        this.gl.setPixelRatio(window.devicePixelRatio),
        this.gl.setSize(e, s);
        const i = e / s
          , n = e / 2
          , o = s / 2;
        ns.aspect = i,
        ns.position.setX(n),
        ns.position.setY(o),
        ns.lookAt(new H(n,o,0)),
        ns.fov = 2 * tt.radToDeg(Math.atan(o / ns.position.z)),
        ns.updateProjectionMatrix(),
        this.board.canvasSize = t
    }
    ;
    get canvasSize() {
        const {clientWidth: t, clientHeight: e} = this.div;
        return {
            x: t,
            y: e
        }
    }
    show() {
        this.animate("fadeIn"),
        this.onResize();
        const t = this.user.lastCompletedDate === y + this.user.debugDayOffset;
        this.xpromo.show(t),
        this.zdk.logCount({
            counter: "view_completed_puzzle",
            kingdom: v,
            class: this.user.currentStreak.toString(),
            family: this.user.bestStreak.toString(),
            value: 1
        })
    }
}
class rs extends Ze {
    puzzle;
    completionTime;
    streak;
    #E;
    constructor(t, e, s, i) {
        super("win", t, e, s),
        //window.thingy = this,
        this.puzzle = i,
        this.streak = s.currentStreak,
        this.#E = new Je(this.querySelector(".xpromo"),"puzzle_completion_screen",this.user,this.sdk,this.zdk),
        this.bestStreakDomElement.innerText = k(s.bestStreak),
        this.currentStreakDomElement.innerText = k(s.currentStreak),
        this.completionTime = D(s.lastPuzzleDuration / 1e3),
        this.completionTimeDomElement.innerText = this.completionTime,
        this.dateDomElement.innerText = C(),
        this.completedDomElement.addEventListener("click", this.#k),
        this.inviteDomElement.addEventListener("click", this.#z),
        this.leaderboardButtonDomElement.addEventListener("click", this.#S),
        this.shareDomElement.addEventListener("click", this.#x);
        const n = this.sdk.getContext();
        this.inviteDomElement.disabled = 1 == n.type || 3 == n.type,
        t.setActivity("Solved today's puzzle", this.puzzle.startedAt, Date.now()),
        this.sendWrapup()
    }
    async sendWrapup() {
        await this.sdk.retrieveLeaderboard(),
        await this.sdk.sendWrapUpInteraction(this.completionTime, this.streak, this.puzzle.difficulty, C())
    }
    get bestStreakDomElement() {
        return this.querySelector("div>div.streaks>div>div>span.bestStreak")
    }
    get currentStreakDomElement() {
        return this.querySelector("div>div.streaks>div>div>span.currentStreak")
    }
    get dateDomElement() {
        return this.querySelector("span.date")
    }
    get completionTimeDomElement() {
        return this.querySelector("div>div.streaks>div>div>span.completionTime")
    }
    get completedDomElement() {
        return this.querySelector("div>div.social>button#viewCompleted")
    }
    get inviteDomElement() {
        return this.querySelector("div>div.social>button#invite")
    }
    get leaderboardButtonDomElement() {
        return this.querySelector("div>div.social>button.leaderboard")
    }
    get shareDomElement() {
        return this.querySelector("div>div.social>button#share")
    }
    get popDomElement() {
        return document.getElementById("winPop")
    }
    showPop() {
        this.popDomElement.style.display = "block"
    }
    dispose() {
        super.dispose(),
        this.completedDomElement.removeEventListener("click", this.#k),
        this.inviteDomElement.removeEventListener("click", this.#z),
        this.leaderboardButtonDomElement.removeEventListener("click", this.#S),
        this.shareDomElement.removeEventListener("click", this.#x),
        this.#E.dispose()
    }
    #k = () => {
        p("click");
        new os(this.puzzle,this.user,this.sdk,this.zdk).show()
    }
    ;
    #z = async () => {
        p("click");
        try {
            await this.sdk.openInviteDialog()
        } catch (t) {
            console.warn("Unable to invite", t)
        }
        this.zdk.logCount({
            counter: "invite_friend",
            kingdom: "puzzle_complete",
            value: 1
        })
    }
    ;
    #S = () => {
        this.disabled || (p("click"),
        this.leaderboardButtonClick())
    }
    ;
    #x = async () => {
        p("click");
        try {
            await this.sdk.shareLink(this.completionTime, this.streak, this.puzzle.date)
        } catch (t) {
            if ("Unsuccessful" === t || "Unable to send message" === t)
                return;
            console.warn("Unable to share puzzle", t)
        }
        this.zdk.logCount({
            counter: "share_results",
            kingdom: "puzzle_complete",
            value: 1
        })
    }
    ;
    async leaderboardButtonClick() {
        this.disabled = !0;
        const t = new ts(this.user,this.sdk,this.zdk);
        try {
            await t.update()
        } catch (s) {
            t.destroy();
            const e = "Unable to load leaderboards";
            return console.warn(new Error(e,{
                cause: s
            })),
            ut.show({
                callback: () => {
                    this.disabled = !1
                }
                ,
                cause: s,
                continue: !0,
                message: e,
                zdk: this.zdk
            }),
            Promise.resolve()
        }
        const e = () => {
            this.disabled = !1,
            t.onhide.removeListener(e)
        }
        ;
        t.onhide.addListener(e),
        t.show()
    }
    show() {
        this.animate("fadeIn"),
        this.showPop(),
        E.call(this.popDomElement, "fadeIn"),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "puzzle_complete",
            phylum: "view",
            class: v,
            value: 1
        }),
        this.#E.show(!0)
    }
}
class as {
    domElement;
    initialDelay;
    repeatDelay;
    timer = null;
    constructor(t, e, s) {
        this.domElement = t,
        this.initialDelay = e,
        this.repeatDelay = s
    }
    start() {
        this.timer || (this.timer = setTimeout(this.doWiggle, this.initialDelay))
    }
    reset() {
        this.timer && (clearTimeout(this.timer),
        this.timer = null,
        this.timer = setTimeout(this.doWiggle, this.initialDelay))
    }
    cancel() {
        this.timer && (clearTimeout(this.timer),
        this.timer = null)
    }
    doWiggle = () => {
        E.call(this.domElement, "wiggle", {
            keepClass: !1
        }),
        this.timer = setTimeout(this.doWiggle, this.repeatDelay)
    }
}
class ls extends t {
    objects = new Map;
    constructor(t) {
        super(t)
    }
    dispose() {
        for (const t of this.objects.values())
            t.dispose()
    }
    addHover(t) {
        const {uuid: e} = t.object;
        if (!this.objects.has(e)) {
            const {position: s, scale: i} = t.object
              , n = new cs(this.scene,e,s,i.x,this);
            this.objects.set(e, n)
        }
    }
    clearHover() {
        for (const t of this.objects.values())
            t.clear()
    }
    removeHover(t) {
        this.objects.delete(t)
    }
    draw(t) {
        for (const e of this.objects.values())
            e.draw(t)
    }
}
class cs extends T {
    tweens = new Array;
    hoverView;
    letterId;
    removing;
    targetScale;
    constructor(t, e, s, i, n) {
        const o = new V(new F(1,32),new X({
            blending: Q,
            color: 7626162,
            opacity: 0,
            side: Y
        }));
        o.position.set(s.x, s.y, 9),
        super(t, o),
        this.letterId = e,
        this.hoverView = n,
        this.removing = !1,
        this.targetScale = i;
        const r = new at;
        this.tweens.push(r);
        {
            const t = {
                scale: .65 * this.targetScale
            };
            new lt(t,r).to({
                scale: this.targetScale
            }, 250).easing(ct.Cubic.Out).onUpdate( () => {
                o.scale.setScalar(t.scale)
            }
            ).start()
        }
        {
            const t = {
                opacity: 0
            };
            new lt(t,r).to({
                opacity: 1
            }, 250).easing(ct.Cubic.Out).onUpdate( () => {
                o.material.opacity = t.opacity
            }
            ).start()
        }
    }
    clear() {
        if (this.removing)
            return;
        this.removing = !0,
        d(this.tweens);
        const t = new at;
        this.tweens.push(t);
        {
            const e = {
                scale: this.mesh.scale.x
            };
            new lt(e,t).to({
                scale: .65 * this.targetScale
            }, 100).easing(ct.Cubic.In).onUpdate( () => {
                this.mesh.scale.setScalar(e.scale)
            }
            ).onComplete( () => {
                this.dispose()
            }
            ).start()
        }
        {
            const e = this.mesh.material
              , s = {
                opacity: e.opacity
            };
            new lt(s,t).to({
                opacity: 0
            }, 100).easing(ct.Cubic.In).onUpdate( () => {
                e.opacity = s.opacity
            }
            ).start()
        }
    }
    dispose() {
        d(this.tweens),
        this.hoverView.removeHover(this.letterId),
        super.dispose()
    }
    draw(t) {
        l(this.tweens, t)
    }
}
const hs = 1e3;
class us extends T {
    tweens = new Array;
    material;
    constructor(t) {
        const e = new X({
            blending: Q,
            color: 16777215,
            opacity: 0
        });
        e.vertexColors = !0;
        const s = new et;
        s.setAttribute("position", new st([0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0],3));
        const i = new G(16776960).toArray()
          , n = new G(16755200).toArray();
        let o = new Float32Array(18);
        o.set(n, 0),
        o.set(i, 3),
        o.set(n, 6),
        o.set(n, 9),
        o.set(i, 12),
        o.set(i, 15),
        s.setAttribute("color", new it(o,3)),
        s.computeVertexNormals();
        const r = new V(s,e);
        r.position.set(0, 0, 10),
        super(t, r),
        this.material = e
    }
    set canvasSize(t) {
        this.mesh.scale.set(t.x, t.y, 1),
        this.mesh.position.set(0, 0, 10)
    }
    show() {
        const t = new at;
        this.tweens.push(t);
        {
            const e = {
                opacity: 0
            };
            new lt(e,t).delay(100).to({
                opacity: .6
            }, hs).easing(ct.Cubic.Out).onUpdate( () => {
                this.material.opacity = e.opacity
            }
            ).start()
        }
        {
            const e = {
                opacity: .6
            };
            new lt(e,t).delay(1600).to({
                opacity: 0
            }, hs).easing(ct.Cubic.Out).onUpdate( () => {
                this.material.opacity = e.opacity
            }
            ).start()
        }
    }
    dispose() {
        super.dispose(),
        d(this.tweens)
    }
    draw(t) {
        l(this.tweens, t)
    }
}
class ds extends t {
    tweens = new Array;
    constructor(t) {
        super(t)
    }
    dispose() {
        d(this.tweens)
    }
    draw(t) {
        l(this.tweens, t)
    }
    spawn(t, e, s) {
        const i = s
          , o = new at;
        this.tweens.push(o);
        const r = new F(.35 * e,16)
          , a = t.x
          , l = t.y;
        for (let c = 0; c < 8; c++) {
            const t = new X({
                color: i,
                opacity: 0,
                transparent: !0,
                side: Y
            })
              , s = new V(r,t);
            s.position.x = a,
            s.position.y = l,
            s.position.z = 0,
            this.scene.add(s);
            const h = Math.random() * Math.PI * 2
              , u = (.05 * Math.random() + .07) * Math.PI * 2
              , d = .75 * Math.random() + 2.5;
            new lt({
                amount: 0
            },o).delay(60 * c * n).to({
                amount: 1
            }, 750 * n).onUpdate(i => {
                const n = u * i.amount + h
                  , o = i.amount * e * d;
                s.position.x = Math.sin(n) * o + a,
                s.position.y = Math.cos(n) * o + l;
                const r = .5 - Math.abs(.5 - i.amount);
                s.scale.setScalar(r),
                t.setValues({
                    opacity: r
                })
            }
            ).onComplete( () => {
                this.scene.remove(s)
            }
            ).start()
        }
    }
}
const ms = new rt;
ms.near = x - 1e3,
ms.far = x + 100,
ms.position.setZ(-x),
ms.add(A);
const ps = {
    alpha: !0,
    antialias: !0
};
function gs(...t) {
    if (navigator.vibrate) {
        for (let e = 0; e < t.length; e += 2)
            t[e] *= .25;
        navigator.vibrate(t)
    }
}
class fs extends Ze {
    gl = new nt(ps);
    scene = new ot;
    puzzle;
    audio;
    board;
    line;
    wheel;
    word;
    hover;
    longest;
    particles;
    instructionsTimeout;
    clearLineTimeout;
    mouseOverPosition = void 0;
    hintWiggler;
    timerInterval;
    xpromoWiggler;
    constructor(t, e, s, i) {
        super("game", t, e, s),
        this.puzzle = i,
        this.audio = {
            incorrectWord: new L("incorrect_word",s),
            letterSelect: [new L("letter_select_01",s), new L("letter_select_02",s), new L("letter_select_03",s), new L("letter_select_04",s), new L("letter_select_05",s), new L("letter_select_06",s), new L("letter_select_07",s), new L("letter_select_08",s)],
            malletChord: [new L("mallet_chord_bb",s), new L("mallet_chord_c_01",s), new L("mallet_chord_d_01",s)],
            nudgeButton: new L("nudge_button",s),
            shuffleLong: [new L("shuffle_long_1",s), new L("shuffle_long_3",s)],
            tileLoad: [new L("tile_load_1",s), new L("tile_load_2",s), new L("tile_load_3",s), new L("tile_load_4",s), new L("tile_load_5",s), new L("tile_load_6",s), new L("tile_load_7",s)],
            youWonCelebrate: new L("you_won_celebrate",s),
            wordWheelMeld: [new L("word_wheel_meld_01",s), new L("word_wheel_meld_02",s), new L("word_wheel_meld_03",s), new L("word_wheel_meld_04",s), new L("word_wheel_meld_05",s), new L("word_wheel_meld_06",s), new L("word_wheel_meld_07",s)],
            hintAdded: new L("hint_added",s),
            anchorWord: new L("anchor_word",s)
        },
        this.board = new gt(this.scene,this.puzzle),
        this.line = new B(this.scene),
        this.wheel = new Ct(this.scene,this.puzzle),
        this.word = new Tt(this.scene),
        this.hover = new ls(this.scene),
        this.longest = new us(this.scene),
        this.particles = new ds(this.scene),
        this.styleBonusDisplay(),
        this.styleHintDisplay(),
        this.dateDomElement.innerText = C();
        const n = this.gl.domElement;
        this.div.prepend(n),
        this.instructionsTimeout = setTimeout( () => {
            E.call(this.instructionsDomElement, "slideInstructionsDownIn", {
                keepClass: !0
            }),
            this.instructionsTimeout = setTimeout( () => this.hideInstructions(), 3e3)
        }
        , 1e3),
        setTimeout( () => {
            this.timerInterval = setInterval(this.#D, 100),
            E.call([...this.timerDomElements][0], "timerFade")
        }
        , 5e3),
        window.addEventListener("mouseout", this.#C),
        window.addEventListener("resize", this.#T),
        this.gl.setAnimationLoop(this.#L),
        this.gl.domElement.addEventListener("mousedown", this.#B),
        this.gl.domElement.addEventListener("mousemove", this.#P),
        this.gl.domElement.addEventListener("mouseup", this.#M),
        this.gl.domElement.addEventListener("touchcancel", this.#A),
        this.gl.domElement.addEventListener("touchend", this.#A),
        this.gl.domElement.addEventListener("touchmove", this.#j, {
            passive: !0
        }),
        this.gl.domElement.addEventListener("touchstart", this.#d, {
            passive: !1
        }),
        this.div.addEventListener("mouseup", this.#M),
        this.div.addEventListener("touchcancel", this.#A),
        this.div.addEventListener("touchend", this.#A),
        this.bonusDomElement.addEventListener("click", this.#I),
        this.bonusDomElement.addEventListener("transitionend", this.#_),
        this.hintButtonDomElement.addEventListener("click", this.#U),
        this.shuffleDomElement.addEventListener("click", this.#R),
        dt?.onhide.addListener(this.#N),
        dt.solver = async t => {
            switch (t) {
            case "word":
                this.word.clearLetters(),
                this.line.clearVertices();
                break;
            case "solve":
                await this.word.waitForAnimation(),
                this.#M();
                break;
            default:
                for (const e of this.wheel.tiles)
                    if (-1 === this.line.objects.indexOf(e.object) && e.model.letter === t) {
                        this.word.pushLetter(e.model),
                        this.line.pushVertex(e.object);
                        break
                    }
            }
        }
        ,
        this.hintWiggler = new as(this.hintButtonDomElement,1e4,5e3),
        this.puzzle.hintsAvailable > 0 && this.hintWiggler.start(),
        this.xpromoWiggler = new as(this.xPromoButtonDomElement,3e4,1e4),
        0 == this.puzzle.hintsAvailable && this.xpromoWiggler.start(),
        "hard" == i.difficulty ? this.hardTagDomElement.style.display = "block" : this.hardTagDomElement.style.display = "none",
        this.sdk.setActivity("Solving puzzle", this.puzzle.startedAt)
    }
    get bonusCountDomElement() {
        return this.bonusDomElement.querySelector("span.bonusCount")
    }
    get bonusDomElement() {
        return this.controlsDomElement.querySelector("button.bonus")
    }
    get bonusFoundDomElement() {
        return this.querySelector("p.bonusNotification")
    }
    set inputDomElementPointerEvents(t) {
        this.headerDomElement.style.pointerEvents = this.controlsDomElement.style.pointerEvents = t ? "" : "none"
    }
    get plusHintDomElement() {
        return this.querySelector("p.plusHintNotification")
    }
    get bonusPreviouslyFoundDomElement() {
        return this.querySelector("p.bonusFoundNotification")
    }
    get correctDomElement() {
        return this.querySelector("p.correctNotification")
    }
    get longestDomElement() {
        return this.querySelector("p.longestNotification")
    }
    get canvasSize() {
        const {clientWidth: t, clientHeight: e} = this.div;
        return {
            x: t,
            y: e
        }
    }
    get completeBannerDomElement() {
        return this.querySelector("div.complete")
    }
    get controlsDomElement() {
        return this.querySelector("div.controls")
    }
    get dateDomElement() {
        return this.headerDomElement.querySelector("div.date")
    }
    get hintCountDomElement() {
        return this.hintButtonDomElement.querySelector("span.hintCount")
    }
    get hintButtonDomElement() {
        return this.controlsDomElement.querySelector("button.hint")
    }
    get hintImageDomElement() {
        return this.hintButtonDomElement.querySelector("img")
    }
    get instructionsDomElement() {
        return this.querySelector("p.instructionsText")
    }
    get shuffleDomElement() {
        return this.controlsDomElement.querySelector("button.shuffle")
    }
    get hardTagDomElement() {
        return this.querySelector(".hardTag")
    }
    get timerDomElements() {
        return this.div.querySelectorAll("p.timer")
    }
    get popDomElement() {
        return document.getElementById("gamePop")
    }
    showPop() {
        this.popDomElement.style.display = "block"
    }
    hidePop() {
        this.popDomElement.style.display = "revert-layer"
    }
    get vmin() {
        return Math.min(this.canvasSize.x, this.canvasSize.y)
    }
    dispose() {
        var t;
        super.dispose(),
        this.gl.setAnimationLoop(null),
        this.board.dispose(),
        this.line.dispose(),
        this.wheel.dispose(),
        this.word.dispose(),
        this.hover.dispose(),
        this.longest.dispose(),
        this.particles.dispose(),
        window.removeEventListener("mouseout", this.#C),
        window.removeEventListener("resize", this.#T),
        this.hintWiggler.cancel(),
        this.xpromoWiggler.cancel(),
        this.gl.domElement.removeEventListener("mousedown", this.#B),
        this.gl.domElement.removeEventListener("mousemove", this.#P),
        this.gl.domElement.removeEventListener("mouseup", this.#M),
        this.gl.domElement.removeEventListener("touchcancel", this.#A),
        this.gl.domElement.removeEventListener("touchend", this.#A),
        this.gl.domElement.removeEventListener("touchmove", this.#j),
        this.gl.domElement.removeEventListener("touchstart", this.#d),
        this.div.removeEventListener("mouseup", this.#M),
        this.div.removeEventListener("touchcancel", this.#A),
        this.div.removeEventListener("touchend", this.#A),
        this.bonusDomElement.removeEventListener("click", this.#I),
        this.hintButtonDomElement.removeEventListener("click", this.#U),
        this.shuffleDomElement.removeEventListener("click", this.#R),
        dt?.onhide.removeListener(this.#N),
        this.div.removeChild(this.gl.domElement),
        t = this.bonusDomElement,
        ft.delete(t),
        this.timerInterval && (clearInterval(this.timerInterval),
        this.timerInterval = void 0),
        this.clearLineTimeout && (clearTimeout(this.clearLineTimeout),
        this.clearLineTimeout = void 0)
    }
    draw(t) {
        this.board.draw(t),
        this.line.draw(t),
        this.wheel.draw(t),
        this.word.draw(t),
        this.hover.draw(t),
        this.longest.draw(t),
        this.particles.draw(t),
        this.gl.render(this.scene, ms)
    }
    checkSolution() {
        this.puzzle.isSolved && (this.disabled = !0,
        //this.user.lastPuzzleDuration = this.puzzle.solutionTime,
        //this.user.lastCompletedDate + 1 === y + this.user.debugDayOffset ? this.user.currentStreak++ : this.user.currentStreak = 1,
        this.user.currentStreak > this.user.bestStreak && (this.user.bestStreak = this.user.currentStreak),
        this.user.lastCompletedDate = y + this.user.debugDayOffset,
        this.user.totalCompletedDates++,
        this.zdk.logCount({
            counter: "puzzle_complete",
            kingdom: v,
            phylum: this.puzzle.letters.slice().map( ({letter: t}) => t).sort().join(":"),
            class: this.user.currentStreak.toString(),
            family: this.user.bestStreak.toString(),
            genus: this.puzzle.hintsUsed.toString(),
            value: this.user.totalCompletedDates
        }),
        setTimeout(async () => {
            const t = this.sdk.getUser()
              , e = JSON.stringify({
                dailyStreak: this.user.currentStreak,
                discordAvatar: t.avatar,
                discordUserId: t.id,
                discordUsername: t.username
            });
            try {
                const t = Math.floor(1e3 * Math.floor(this.user.lastPuzzleDuration / 1e3));
                await this.zdk.setScore(`puzzle---${this.puzzle.utcEpochDate}a`, t, {
                    extra: e
                })
            } catch (s) {
                console.error(new Error("Unable to set leaderboard score",{
                    cause: s
                }))
            }
        }
        ),
        this.sdk.setPlayerServerScore(this.user.lastPuzzleDuration, this.user.currentStreak),
        this.sdk.updateChannelStreak(this.puzzle.utcEpochDate),
        setTimeout(async () => {
            const t = new O(S.apiBaseUrl,this.zdk.appLoadId);
            try {
                await t.completeDailyPuzzle(this.user.debugDayOffset)
            } catch (e) {
                const t = "Unable to mark puzzle completed";
                console.warn(new Error(t,{
                    cause: e
                }))
            }
        }
        ),
        this.zdk.logCount({
            counter: "puzzle_completion_time",
            value: Math.ceil(this.user.lastPuzzleDuration / 1e3)
        }),
        dt.solver = void 0,
        this.hover.clearHover(),
        setTimeout(async () => {
            await this.word.waitForAnimation(),
            await this.board.waitForAnimation(),
            E.call(this.completeBannerDomElement, "slideUpIn"),
            E.call(this.controlsDomElement, "slideDownOut"),
            E.call(this.div, "gameBackground", {
                callback: () => {
                    this.div.style.backgroundPosition = "250vmin"
                }
            }),
            E.call(this.popDomElement, "fadeOut"),
            this.board.animateOut(),
            this.wheel.animateOut(),
            await P(600),
            this.audio.youWonCelebrate.play(),
            await P(1250),
            function() {
                const t = {
                    angle: 90,
                    spread: 90,
                    ticks: 160,
                    gravity: 6,
                    decay: .96,
                    startVelocity: 50,
                    shapes: [ht.shapeFromText({
                        text: "😊",
                        scalar: 3
                    })],
                    scalar: 3
                };
                function e() {
                    ht({
                        ...t,
                        particleCount: 30
                    }),
                    ht({
                        ...t,
                        particleCount: 5,
                        flat: !0
                    }),
                    ht({
                        ...t,
                        particleCount: 15,
                        scalar: 1.5,
                        shapes: ["circle"]
                    })
                }
                setTimeout(e, 0),
                setTimeout(e, 100),
                setTimeout(e, 700)
            }(),
            await P(1800),
            this.#O()
        }
        ))
    }
    hideInstructions() {
        this.instructionsTimeout && (clearTimeout(this.instructionsTimeout),
        this.instructionsTimeout = void 0),
        E.call(this.instructionsDomElement, "slideInstructionsUpOut")
    }
    hintClick() {
        const t = this.puzzle.hint();
        if (!t)
            return void E.call(this.hintImageDomElement, "shake");
        this.audio.nudgeButton.stop().play(),
        this.zdk.logCount({
            counter: "puzzle_action",
            kingdom: "hint_used",
            phylum: v,
            class: t.letter,
            genus: this.puzzle.hintsAvailable.toString(),
            value: 1
        }),
        this.styleHintDisplay();
        const e = new i(this.scene,{
            letter: t.letter
        });
        this.board.addTile(e, t),
        this.user.currentPuzzle = this.puzzle.progress,
        this.checkSolution()
    }
    intersectTiles(t, e) {
        let s = this.vmin * e * window.devicePixelRatio
          , i = null;
        for (const n of this.wheel.tiles) {
            const e = this.worldToScreen(n.object.position).distanceTo(t);
            e < s && (s = e,
            i = n)
        }
        return i
    }
    mouseDown(t) {
        this.inputDomElementPointerEvents = !1,
        this.hideInstructions();
        const e = this.screenPosition(t)
          , s = this.intersectTiles(e, .06);
        s && (gs(50),
        this.hintWiggler.reset(),
        this.word.pushLetter(s.model),
        this.mouseOverPosition = e,
        this.hover.clearHover(),
        this.audio.letterSelect[0].stop().play(),
        this.line.clearVertices(),
        this.line.pushVertex(s.object))
    }
    mouseMove(t) {
        if (!this.line.objects.length || 0 === t.buttons) {
            this.mouseOverPosition = void 0;
            const e = this.screenPosition(t)
              , s = this.intersectTiles(e, .04);
            if (s) {
                const t = s;
                this.hover.addHover(t)
            } else
                this.hover.clearHover();
            return
        }
        this.line.updateVertex(t);
        const e = this.screenPosition(t)
          , s = this.intersectTiles(e, .04);
        if (this.mouseOverPosition) {
            const t = .1 * this.vmin * window.devicePixelRatio;
            e.distanceTo(this.mouseOverPosition) > t && (this.mouseOverPosition = void 0)
        }
        if (!s)
            return;
        if (this.mouseOverPosition)
            return;
        if (this.mouseOverPosition = e,
        -1 === this.line.objects.indexOf(s.object))
            M(this.audio.letterSelect, this.word.letters.length).stop().play(),
            this.word.pushLetter(s.model),
            this.line.pushVertex(s.object),
            gs(25);
        else {
            if (!(this.word.letters.length > 1))
                return;
            for (M(this.audio.letterSelect, this.word.letters.length).stop().play(); this.line.objects.length && this.line.objects[this.line.objects.length - 1] !== s.object; )
                this.word.popLetter(),
                this.line.popVertex(),
                this.line.updateVertex(t);
            gs(25)
        }
        const i = this.word.letters.map(t => t.letter).join("");
        this.puzzle.solvedBonusWords.includes(i) || [...this.puzzle.solvedAcrosticWords.keys()].includes(i) ? setTimeout(async () => {
            await this.wheel.waitForAnimation(),
            this.wheel.animateWordDuplicate()
        }
        ) : this.puzzle.unsolvedAcrosticWords.includes(i) ? setTimeout(async () => {
            await this.wheel.waitForAnimation(),
            this.wheel.animateWordSolution(!1)
        }
        ) : this.puzzle.unsolvedBonusWords.includes(i) && setTimeout(async () => {
            await this.wheel.waitForAnimation(),
            this.wheel.animateWordBonus()
        }
        )
    }
    mouseUp() {
        if (this.inputDomElementPointerEvents = !0,
        this.mouseOverPosition = void 0,
        !this.word.letters.length) {
            this.clearLineTimeout && (clearTimeout(this.clearLineTimeout),
            this.clearLineTimeout = void 0);
            const t = this.clearLineTimeout = setTimeout(async () => {
                await this.line.waitForAnimation(),
                t === this.clearLineTimeout && (this.line.clearVertices(),
                this.clearLineTimeout = void 0)
            }
            );
            return
        }
        const t = this.word.letters.map(t => t.letter).join("")
          , e = this.puzzle.solve(this.word.letters.map(t => t.letter))
          , s = this.puzzle.solvedWords.includes(t);
        if (this.zdk.logCount({
            counter: "puzzle_action",
            kingdom: "word_attempted",
            phylum: v,
            class: t,
            genus: s ? "already_found" : `${this.puzzle.solvedWords.length}:${this.puzzle.totalWords}`,
            value: e?.type ? 1 : 0
        }),
        "bonus" === e?.type) {
            E.call(this.bonusFoundDomElement, "bonusFound"),
            this.line.animateWordBonus(),
            this.wheel.animateWordBonus(),
            this.word.stopMovement(),
            this.xpromoWiggler.reset(),
            this.audio.malletChord[this.puzzle.bonusRemaining % this.audio.malletChord.length].stop().play(),
            gs(150, 75, 75);
            const t = this.word.letters.map( ({letter: t}) => t).join("");
            this.zdk.logCount({
                counter: "puzzle_action",
                kingdom: "bonus_word",
                phylum: v,
                class: t,
                genus: `${this.puzzle.bonusCount}:${S.puzzleBonusesPerHint}`,
                value: 1
            }),
            e.hintAdded && this.zdk.logCount({
                counter: "puzzle_action",
                kingdom: "hint_earned",
                phylum: v,
                genus: this.puzzle.hintsAvailable.toString(),
                value: 1
            }),
            this.user.currentPuzzle = this.puzzle.progress;
            const s = this.bonusDomElement.getBoundingClientRect()
              , i = new W((s.left + s.right) / 2,(s.top + s.bottom) / 2)
              , n = this.wheel.getCenterPosition();
            let o = 0;
            for (const e of this.word.takeLetters())
                this.board.addBonusTile(e, i, n, o, this.#q),
                o += 50
        } else if ("word" === e?.type) {
            const t = this.word.length() == this.puzzle.longestSize;
            this.wheel.animateWordSolution(t),
            this.line.animateWordSolution(t),
            this.xpromoWiggler.reset(),
            t ? (this.setLongestText(this.word.length()),
            E.call(this.longestDomElement, "correctFound"),
            this.longest.show(),
            this.audio.anchorWord.stop().play()) : (this.setCorrectText(),
            E.call(this.correctDomElement, "correctFound"),
            M(this.audio.wordWheelMeld, this.word.letters.length - 1).stop().play());
            let {x: s, y: i} = e;
            const n = this.word.letters.length
              , o = this.word.takeLetters();
            setTimeout(async () => {
                await this.word.waitForAnimation();
                for (const n of o)
                    this.board.addTile(n, new W(s,i), t),
                    e.horizontal ? s++ : i++;
                const r = [100, 150];
                for (let t = 0; t < n; t++) {
                    const e = (t + 1) / n
                      , s = tt.lerp(50, 25, e)
                      , i = tt.lerp(100, 50, e);
                    r.push(s, i)
                }
                gs(...r)
            }
            ),
            this.user.currentPuzzle = this.puzzle.progress,
            this.checkSolution()
        } else {
            if (s) {
                this.line.animateWordDuplicate(),
                this.wheel.animateWordDuplicate(),
                this.word.animateWordDuplicate();
                const e = this.puzzle.solvedAcrosticWords.get(t);
                e ? (this.board.highlightWord(e),
                M(this.audio.tileLoad, t.length).stop().play()) : (E.call(this.bonusPreviouslyFoundDomElement, "bonusPreviouslyFound"),
                this.audio.tileLoad[0].stop().play())
            } else
                this.line.animateWordIncorrect(),
                this.wheel.animateWordIncorrect(),
                this.word.clearLetters(),
                this.audio.incorrectWord.stop().play();
            gs(75, 75, 150, 75, 75)
        }
    }
    #L = t => {
        this.draw(t)
    }
    ;
    #q = () => {
        this.styleBonusDisplay(),
        this.styleHintDisplay(),
        this.spawnParticles(this.bonusDomElement)
    }
    ;
    #O = () => {
        this.animate("fadeOut", {
            callback: this.#W
        });
        new rs(this.sdk,this.zdk,this.user,this.puzzle).show()
    }
    ;
    #I = () => {
        this.disabled || (p("back"),
        this.hintWiggler.reset(),
        this.showBonus())
    }
    ;
    #_ = t => {
        "--rotation-angle" == t.propertyName && this.puzzle.bonusCount == S.puzzleBonusesPerHint && (E.call(this.bonusDomElement, "heartBeat"),
        setTimeout( () => {
            this.puzzle.resetBonusCount(),
            this.styleBonusDisplay(),
            this.styleHintDisplay(),
            1 == this.puzzle.hintsAvailable && (this.hintWiggler.start(),
            this.xpromoWiggler.cancel()),
            E.call(this.hintCountDomElement, "hintPop"),
            E.call(this.hintButtonDomElement, "hintFlash"),
            E.call(this.plusHintDomElement, "bonusFound"),
            this.spawnParticles(this.hintButtonDomElement),
            this.audio.hintAdded.stop().play()
        }
        , 500))
    }
    ;
    #N = () => {
        this.styleHintDisplay()
    }
    ;
    #W = () => {
        this.hidePop()
    }
    ;
    #U = () => {
        this.disabled || this.hintButtonDomElement.disabled || (p("back"),
        this.hintClick(),
        this.puzzle.hintsAvailable > 0 ? this.hintWiggler.reset() : this.hintWiggler.cancel(),
        0 == this.puzzle.hintsAvailable ? this.xpromoWiggler.start() : this.xpromoWiggler.cancel())
    }
    ;
    #B = t => {
        this.disabled || this.mouseDown(t)
    }
    ;
    #P = t => {
        this.disabled || this.mouseMove(t)
    }
    ;
    #C = () => {
        this.#M()
    }
    ;
    #M = () => {
        this.disabled || this.mouseUp()
    }
    ;
    #T = () => {
        this.resize()
    }
    ;
    #R = () => {
        this.disabled || (p("back"),
        this.hintWiggler.reset(),
        r(this.audio.shuffleLong).stop().play(),
        this.puzzle.shuffle(),
        this.wheel.shuffle(),
        this.zdk.logCount({
            counter: "puzzle_action",
            kingdom: "shuffle",
            phylum: v,
            value: 1
        }))
    }
    ;
    #A = () => {
        this.#M()
    }
    ;
    #j = t => {
        const e = t.touches[0];
        if (!e)
            return;
        const {clientX: s, clientY: i} = e;
        this.#P(new MouseEvent("mousemove",{
            clientX: s,
            clientY: i,
            buttons: 1
        }))
    }
    ;
    #d = t => {
        const e = t.touches[0];
        if (!e)
            return;
        const {clientX: s, clientY: i} = e;
        this.#B(new MouseEvent("mousedown",{
            clientX: s,
            clientY: i
        })),
        t.preventDefault()
    }
    ;
    #D = () => {
        const t = Math.floor(this.puzzle.unsolvedTime / 1e3)
          , e = q(t);
        [...this.timerDomElements][0].innerText = e
    }
    ;
    resize() {
        const t = this.canvasSize
          , {x: e, y: s} = t;
        this.gl.setPixelRatio(window.devicePixelRatio),
        this.gl.setSize(e, s);
        const i = e / s
          , n = e / 2
          , o = s / 2;
        ms.aspect = i,
        ms.position.setX(n),
        ms.position.setY(o),
        ms.lookAt(new H(n,o,0)),
        ms.fov = 2 * tt.radToDeg(Math.atan(o / ms.position.z)),
        ms.updateProjectionMatrix(),
        this.wheel.canvasSize = t,
        this.board.setCanvasSize(t, this.wheel.getCenterPosition(), this.wheel.getBoundingBox()),
        this.word.canvasSize = t,
        this.longest.canvasSize = t,
        this.line.scale = this.vmin * this.wheel.scale
    }
    screenPosition(t) {
        return new W(t.x,t.y).multiplyScalar(window.devicePixelRatio)
    }
    show() {
        this.animate("fadeIn"),
        this.showPop(),
        E.call(this.popDomElement, "fadeIn"),
        this.resize();
        for (const [t,e] of this.puzzle.acrostic.entries())
            for (const [s,n] of e.entries()) {
                if (!n)
                    continue;
                if (!this.puzzle.isSolvedAt(s, t))
                    continue;
                const e = this.puzzle.getSolutionAt(s, t);
                if (e) {
                    const n = new i(this.scene,e);
                    this.board.addTile(n, new W(s,t))
                }
            }
        this.zdk.logCount({
            counter: "puzzle_start",
            kingdom: v,
            phylum: this.puzzle.letters.map( ({letter: t}) => t).sort().join(":"),
            genus: this.puzzle.wordsRemaining.toString()
        })
    }
    showBonus() {
        this.unfocused = !0;
        const t = new Ge(this.puzzle);
        t.onhide.addListener( () => {
            this.unfocused = !1
        }
        ),
        t.show(),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "bonus_word_dialog",
            phylum: "view",
            class: v,
            value: 1
        })
    }
    styleBonusDisplay() {
        yt({
            count: S.puzzleBonusesPerHint,
            domElement: this.bonusDomElement,
            found: this.puzzle.bonusCount,
            foundDomElement: this.bonusCountDomElement
        })
    }
    styleHintDisplay() {
        this.puzzle.hintsAvailable ? ("none" === this.hintCountDomElement.style.display && E.call(this.hintCountDomElement, "fadeIn"),
        this.hintCountDomElement.innerText = this.puzzle.hintsAvailable.toString()) : "none" !== this.hintCountDomElement.style.display && E.call(this.hintCountDomElement, "fadeOut"),
        this.hintButtonDomElement.disabled = !this.puzzle.hintsAvailable
    }
    worldToScreen(t) {
        const {width: e, height: s} = this.gl.domElement
          , i = t.clone().project(ms);
        return new W((i.x + 1) * e * .5,-(i.y - 1) * s * .5)
    }
    modalShown() {
        super.modalShown(),
        this.hintWiggler.cancel(),
        this.xpromoWiggler.cancel()
    }
    modalHidden() {
        super.modalHidden(),
        this.puzzle.hintsAvailable && this.hintWiggler.start()
    }
    setLongestText(t) {
        let e = "WOW!";
        switch (t) {
        case 3:
            e = "NEAT!";
            break;
        case 4:
            e = "COOL!";
            break;
        case 5:
            e = "SUPERB!";
            break;
        case 6:
            e = "EXCELLENT!";
            break;
        case 7:
            e = "AMAZING!";
            break;
        case 8:
            e = "WONDERFUL!"
        }
        this.longestDomElement.innerHTML = e
    }
    setCorrectText() {
        this.correctDomElement.innerHTML = r(["NICE!", "GREAT!", "WELL DONE!"])
    }
    spawnParticles(t) {
        const e = t.getBoundingClientRect()
          , s = new W((e.left + e.right) / 2,(e.top + e.bottom) / 2)
          , i = .2 * e.width * window.devicePixelRatio;
        this.particles.spawn(s, i, 3644908)
    }
}
class ys extends Ze {
    xpromo2;
    constructor(t, e, s) {
        super("menu", t, e, s),
        window.thingy = this,
        window.otherThingy = "e",
        this.buildDomElement.innerText = `Player ID ${e.account.getDetails().playerId} | ${S.buildNumber}`,
        this.dateDomElement.innerText = C(),
        this.xpromo = "loading_screen";
        const i = U(this.user.debugEvent);
        i ? this.eventDomElement.innerText = i.caption : this.eventDomElement.style.display = "none",
        this.leaderboardButtonDomElement.addEventListener("click", this.#S),
        this.playButtonDomElement.addEventListener("click", this.#H),
        this.xpromo2 = new Je(this.querySelector("div.xpromo"),"loading_screen",this.user,this.sdk,this.zdk,this.xpromo)
    }
    get buildDomElement() {
        return this.querySelector("p.build")
    }
    get dateDomElement() {
        return this.querySelector("span.date")
    }
    get eventDomElement() {
        return this.querySelector("span.event")
    }
    get leaderboardButtonDomElement() {
        return this.querySelector("button.leaderboard")
    }
    get playButtonDomElement() {
        return this.querySelector("button.play")
    }
    get popDomElement() {
        return document.getElementById("menuPop")
    }
    showPop() {
        this.popDomElement.style.display = "block"
    }
    hidePop() {
        this.popDomElement.style.display = "revert-layer"
    }
    dispose() {
        super.dispose(),
        this.leaderboardButtonDomElement.removeEventListener("click", this.#S),
        this.playButtonDomElement.removeEventListener("click", this.#H),
        this.xpromo2.dispose()
    }
    #F = () => {}
    ;
    #W = () => {
        this.hidePop(),
        this.dispose()
    }
    ;
    #S = () => {
        this.disabled || (p("click"),
        this.leaderboardButtonClick())
    }
    ;
    async leaderboardButtonClick() {
        this.disabled = !0;
        const t = new ts(this.user,this.sdk,this.zdk);
        try {
            await t.update()
        } catch (s) {
            t.destroy();
            const e = "Unable to load leaderboards";
            return console.warn(new Error(e,{
                cause: s
            })),
            ut.show({
                callback: () => {
                    this.disabled = !1
                }
                ,
                cause: s,
                continue: !0,
                message: e,
                zdk: this.zdk
            }),
            Promise.resolve()
        }
        const e = () => {
            this.disabled = !1,
            t.onhide.removeListener(e)
        }
        ;
        t.onhide.addListener(e),
        t.show()
    }
    #H = () => {
        this.disabled || (p("click"),
        this.zdk.logCount({
            counter: "screen",
            kingdom: this.user.currentPuzzle ? "puzzle_continue" : "puzzle_start",
            phylum: "view",
            class: v,
            value: 1
        }),
        this.playButtonClick())
    }
    ;
    async playButtonClick() {
        let t;
        this.disabled = !0;
        const e = await this.getDifficulty();
        try {
            t = await async function(t, e, s) {
                const i = new O(S.apiBaseUrl,t)
                  , n = await I( () => i.getDailyPuzzle(s, e.debugDayOffset))
                  , o = C()
                  , r = new _(n,e,s,o);
                return dt.puzzle = r,
                r
            }(this.zdk.appLoadId, this.user, e)
        } catch (i) {
            const t = "Unable to load puzzle";
            return console.error(new Error(t,{
                cause: i
            })),
            ut.show({
                cause: i,
                message: t,
                zdk: this.zdk
            }),
            Promise.resolve()
        }
        let s;
        //if (this.zdk.logCount({
        //    counter: "puzzle_info",
          //  phylum: v,
            //class: t.wordsRemaining.toString(),
        //    family: e,
          //  genus: t.bonusRemaining.toString(),
            //value: 1
        //}),
        //this.user.lastCompletedDate !== y + this.user.debugDayOffset) {
        if (true){
            if ((await this.zdk.getExperimentData("ftue")).variables.enabled && !this.user.completedFTUE) {
                this.user.completedFTUE = !0;
                (new Lt).show()
            }
            s = new fs(this.sdk,this.zdk,this.user,t);
            window.otherThingy = s;
            console.log("help");
        } else
            console.log("not helping");
            s = new rs(this.sdk,this.zdk,this.user,t);
        s.show(),
        this.animate("fadeOut", {
            callback: this.#W
        }),
        E.call(this.popDomElement, "fadeOut")
    }
    async show() {
        this.animate("fadeIn", {
            callback: this.#F
        }),
        E.call(this.leaderboardButtonDomElement, "slideUpIn"),
        E.call(this.playButtonDomElement, "slideUpIn");
        const t = U(this.user.debugEvent);
        if (t) {
            const e = t.topColor
              , s = t.bottomColor;
            document.body.style.background = `rgba(0, 0, 0, 0) linear-gradient(${e}, ${s}) repeat fixed 0% 0% / auto padding-box border-box`
        }
        if (this.showPop(),
        E.call(this.popDomElement, "fadeIn"),
        this.updateXPromo(),
        this.zdk.logCount({
            counter: "screen",
            kingdom: "loading",
            phylum: "view",
            class: v
        }),
        this.user.lastCompletedDate !== y + this.user.debugDayOffset) {
            console.log("unsolved");
            const t = await this.getDifficulty();
            this.sdk.sendFollowUp(t, C())
        } else {
            const t = D(this.user.lastPuzzleDuration / 1e3);
            console.log(`already solved - ${t}`),
            await this.sdk.setPlayerServerScore(this.user.lastPuzzleDuration, this.user.currentStreak),
            await this.sdk.updateChannelStreak(y + this.user.debugDayOffset);
            const e = await this.getDifficulty();
            await this.sdk.retrieveLeaderboard(),
            await this.sdk.sendWrapUpInteraction(t, this.user.currentStreak, e, C())
        }
    }
    updateXPromo() {
        super.updateXPromo();
        const t = this.user.lastCompletedDate === y + this.user.debugDayOffset;
        this.xpromo2.show(t, {
            maxAds: 1
        })
    }
    async getDifficulty() {
        let t;
        switch ((await this.zdk.getExperimentData("difficulty")).variables.ramp[j.getDay()]) {
        case 4:
            t = "tutorial";
            break;
        case 6:
            t = "medium";
            break;
        case 7:
            t = "hard";
            break;
        default:
            t = "easy"
        }
        return t
    }
}
export {ys as MenuControl};
