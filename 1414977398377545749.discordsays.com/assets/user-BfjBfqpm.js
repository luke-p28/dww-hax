import {U as t, q as e} from "./game-Dsh5aqkV.js";
import "./three-BOTPcgey.js";
import "./tween-C9YEcV0Y.js";
const a = "bestStreak"
  , s = "completedFTUE"
  , r = "currentPuzzle"
  , o = "currentStreak"
  , i = "debugAnimatedBackground"
  , l = "debugDayOffset"
  , n = "debugVignette"
  , c = "debugEvent"
  , d = "lastCompletedDate"
  , u = "music"
  , h = "sound"
  , g = "totalCompletedDates"
  , p = "lastPuzzleDuration"
  , y = "xpromo"
  , w = "data";
function m(t) {
    return Array.isArray(t) ? !!t.every(t => function(t) {
        return !("ad" !== t?.type || (t.id && "string" != typeof t.id ? (console.warn("xpromo ad has invalid id", t.id),
        1) : t.cta && "string" != typeof t.cta ? (console.warn("xpromo ad has invalid cta", t.cta),
        1) : t.url && "string" != typeof t.url ? (console.warn("xpromo ad has invalid url", t.url),
        1) : t.lines && (Array.isArray(t.lines) ? !t.lines.every(t => "string" == typeof t) && (console.warn("xpromo ad has invalid line", t.lines),
        1) : (console.warn("xpromo ad has invalid lines", t.lines),
        1))))
    }(t) || function(t) {
        return !("break" !== t?.type || (t.line && "boolean" != typeof t.line ? (console.warn("xpromo break has invalid line", t.line),
        1) : t.text && "string" != typeof t.text ? (console.warn("xpromo break has invalid text", t.text),
        1) : t.textIfComplete && "string" != typeof t.textIfComplete && (console.warn("xpromo break has invalid textIfComplete", t.textIfComplete),
        1)))
    }(t)) || (console.warn("xpromo ad is not formatted properly", t),
    !1) : (console.warn("xpromo ad is not an array", t),
    !1)
}
function D(t) {
    return t ? "object" != typeof t ? (console.warn("xpromo data is not an object", t),
    !1) : !!Object.values(t).every(m) || (console.warn("xpromo data is not an xpromo ad", t),
    !1) : (console.warn("xpromo data is empty", t),
    !1)
}
class f {
    localData;
    cloudData;
    writes = [];
    zdk;
    cas;
    lastWrite = "";
    version = 0;
    constructor(t, e, a, s) {
        this.cas = e,
        this.cloudData = a || {},
        this.localData = s || {},
        this.zdk = t
    }
    get bestStreak() {
        return this.readKey(this.cloudData, a, 0)
    }
    set bestStreak(t) {
        this.cloudData[a] = t,
        this.writeCloud()
    }
    get completedFTUE() {
        return this.readKey(this.cloudData, s, !1)
    }
    set completedFTUE(t) {
        this.cloudData[s] = t,
        this.writeCloud()
    }
    get currentPuzzle() {
        const e = this.readKey(this.cloudData, r, {
            date: t + this.debugDayOffset,
            progress: void 0
        });
        if (e && e.date === t + this.debugDayOffset && e.progress && "number" == typeof e.progress.hintsAvailable && "number" == typeof e.progress.hintsUsed && "number" == typeof e.progress.timeElapsed && Array.isArray(e.progress.hints) && e.progress.hints.every(t => "number" == typeof t?.x && "number" == typeof t?.y) && Array.isArray(e.progress.words) && e.progress.words.every(t => "string" == typeof t))
            return e.progress
    }
    set currentPuzzle(e) {
        const a = t + this.debugDayOffset;
        this.cloudData[r] = {
            date: a,
            progress: e
        },
        this.writeCloud()
    }
    get currentStreak() {
        return this.readKey(this.cloudData, o, 0)
    }
    set currentStreak(t) {
        this.cloudData[o] = t,
        this.writeCloud()
    }
    get debugAnimatedBackground() {
        return this.readKey(this.localData, i, !1)
    }
    set debugAnimatedBackground(t) {
        this.localData[i] = t,
        this.writeLocal()
    }
    get debugDayOffset() {
        return this.readKey(this.localData, l, 0)
    }
    set debugDayOffset(t) {
        this.localData[l] = t,
        this.writeLocal()
    }
    get debugVignette() {
        return this.readKey(this.localData, n, !1)
    }
    set debugVignette(t) {
        this.localData[n] = t,
        this.writeLocal()
    }
    get debugEvent() {
        return this.readKey(this.localData, c, -1)
    }
    set debugEvent(t) {
        this.localData[c] = t,
        this.writeLocal()
    }
    get lastCompletedDate() {
        return this.readKey(this.cloudData, d, 0)
    }
    set lastCompletedDate(t) {
        this.cloudData[d] = t,
        this.writeCloud()
    }
    get lastPuzzleDuration() {
        return this.readKey(this.cloudData, p, 0)
    }
    set lastPuzzleDuration(t) {
        this.cloudData[p] = t,
        this.writeCloud()
    }
    get music() {
        return this.readKey(this.localData, u, !0)
    }
    set music(t) {
        this.localData[u] = t,
        this.writeLocal()
    }
    get sound() {
        return this.readKey(this.localData, h, !0)
    }
    set sound(t) {
        this.localData[h] = t,
        this.writeLocal()
    }
    get totalCompletedDates() {
        return this.readKey(this.cloudData, g, 0)
    }
    set totalCompletedDates(t) {
        this.cloudData[g] = t,
        this.writeCloud()
    }
    get xPromo() {
        return this.readKey(this.localData, y, {
            variables: {},
            variant: ""
        })
    }
    set xPromo(t) {
        this.localData[y] = t,
        this.writeLocal()
    }
    adCount(t) {
        const e = this.xPromo;
        if (!e)
            return 0;
        const a = e.variables[t];
        return a ? Object.keys(a).length : 0
    }
    hasAds(t) {
        return this.adCount(t) > 0
    }
    static async init(t) {
        let e, a, s, r = !1, o = !1;
        try {
            s = await t.getLocalStorage(w)
        } catch (l) {
            console.warn("unable to get local storage", l),
            s = {},
            o = !0
        }
        try {
            const {blob: s, cas: r} = await t.getCloudStorage(w);
            e = s,
            a = r
        } catch (l) {
            console.warn("unable to get cloud storage", l),
            e = {},
            a = "",
            r = !0
        }
        const i = new f(t,a,e,s);
        return r && i.writeCloud(),
        o && i.writeLocal(),
        i
    }
    readKey(t, e, a) {
        if (Object.hasOwn(t, e)) {
            const s = t[e];
            if (typeof s == typeof a)
                return s
        }
        return a
    }
    writeCloud() {
        this.writes.push((async () => {
            try {
                await this.waitForWrites()
            } catch (s) {
                console.warn("unable to set cloud storage", s)
            }
            const t = JSON.stringify(this.cloudData);
            if (t === this.lastWrite)
                return;
            this.lastWrite = t;
            const a = ++this.version;
            if (await e(250),
            a === this.version)
                try {
                    const {cas: t} = await this.zdk.setCloudStorage(w, this.cas, this.cloudData);
                    this.cas = t
                } catch (s) {
                    console.warn("unable to set cloud storage", s)
                }
        }
        )())
    }
    async waitForWrites() {
        await Promise.all(this.writes),
        this.writes.splice(0)
    }
    writeLocal() {
        this.writes.push((async () => {
            try {
                await this.waitForWrites(),
                await this.zdk.setLocalStorage(w, this.localData)
            } catch (t) {
                console.warn("unable to set local storage", t)
            }
        }
        )())
    }
}
export {f as UserBlob, D as isXPromoMap};
window.f = f;
window.test = "test";
var TEST = "tesst";
document.querySelectorAll("p").forEach(elem => {
    elem.innerHTML = 67;
});