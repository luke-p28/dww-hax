import {E as e, a as t, b as a, c as s, d as r, O as n, e as o, r as i, f as c, g as l, h as p, i as u, j as d, k as m, s as y, l as g, m as w, Z as f, n as h, o as S, p as v, D as C, q as O, t as T, u as b, v as A, w as I, x, y as L, z as _, A as E, B as U, C as N, F as D, G as k} from "./ZyngaOptimize-B12jz9lR.js";
import {E as $} from "./game-Dsh5aqkV.js";
import "./main-C6hRU6A3.js";
import "./three-BOTPcgey.js";
import "./tween-C9YEcV0Y.js";
const P = n;
var z = {};
function j(e, t, a, s, n) {
    var o = {};
    let i = "";
    if (n)
        if ("get" !== a.toLowerCase())
            o.body = n;
        else {
            let e = [];
            for (let t in n) {
                var c = n[t];
                c = Array.isArray(c) ? c.map(encodeURI).join(",") : encodeURI(c),
                e.push(t + "=" + c)
            }
            i = e.length > 0 ? "?" + e.join("&") : ""
        }
    return o.useToken = t.token,
    r(a, s + i, o)
}
function B(e) {
    return P(z, e.body.data),
    e
}
const J = ["debug_menu", "difficulty", "ftue", "xpromo"];
class R {
    account;
    experimentData = new Map;
    experimentListeners = new Map;
    _showTermsOfService = !1;
    constructor(e) {
        this.account = e;
        window.t = t;
        window.deets = s.ACCOUNT_DETAILS;
    }
    addExperimentListener(e, t, a=!1) {
        let s = this.experimentListeners.get(e);
        if (s || (s = new Array,
        this.experimentListeners.set(e, s)),
        -1 === s.indexOf(t)) {
            const r = a ? e => {
                if (a) {
                    const e = s.indexOf(r);
                    -1 !== e && s.splice(e, 1)
                }
                t(e)
            }
            : t;
            s.push(r);
            const n = this.experimentData.get(e);
            n && t(n)
        }
    }
    async getExperimentData(e) {
        const t = this.experimentData.get(e);
        return t || new Promise(t => {
            this.addExperimentListener(e, t, !0)
        }
        )
    }
    complianceStatus = void 0;
    get showTermsOfService() {
        return this._showTermsOfService
    }
    get privacyPolicyUrl() {
        return "https://www.take2games.com/privacy/en-US/"
    }
    get termsOfServiceUrl() {
        return "https://www.take2games.com/legal/en-US/"
    }
    get supportUrl() {
        return "https://zyngasupport.helpshift.com/hc/en/143-daily-word-wheel/"
    }
    acceptTermsOfService() {
        i(),
        this._showTermsOfService = !1
    }
    resetTermsOfService(e="normal") {
        this._showTermsOfService = !0,
        "normal" === e ? c() : l()
    }
    async retrieveComplianceData() {
        const e = await p();
        return {
            pin: e,
            url: u(e)
        }
    }
    async getDataFromLeaderboard(e, t) {
        return d(e, t)
    }
    async getScore(e, t) {
        return m(e, t)
    }
    async setScore(e, t, a) {
        return y(e, t, a)
    }
    get appLoadId() {
        return g()
    }
    async logCount(e, t) {
        return w(e, t)
    }
    async getCloudStorage(r) {
        const n = await (i = r,
        Promise.all([e.last(a.APP_ID), t.last(s.ACCOUNT_DETAILS)]).then(function(e) {
            var t = e[0]
              , a = e[1];
            let s = a.playerId;
            return j(0, a, "GET", `${o}/storage/v1/app/${t}/blob/${i}/user/${s}`, {}).then(B).then(e => e.body.data[i][s].data)
        }));
        var i;
        return {
            blob: JSON.parse(n.blob),
            cas: n.cas
        }
    }
    async getLocalStorage(e) {
        const t = await f.getItem(e);
        return JSON.parse(t.data[e])
    }
    async removeLocalStorage(e) {
        const t = await f.removeItem(e);
        if (t.error)
            throw t.error
    }
    async setCloudStorage(r, n, i) {
        const c = await function(r, n, i) {
            return Promise.all([e.last(a.APP_ID), t.last(s.ACCOUNT_DETAILS)]).then(function(e) {
                const t = e[0]
                  , a = e[1]
                  , s = a.playerId;
                return j(0, a, "PUT", `${o}/storage/v1/app/${t}/blob/${r}/user/${s}`, {
                    payload: {
                        cas: n,
                        value: JSON.stringify(i)
                    }
                }).then(B).then(e => e.body.data[r][s].data)
            })
        }(r, n, i);
        return {
            blob: i,
            cas: c.cas
        }
    }
    async setLocalStorage(e, t) {
        const a = await f.setItem(e, JSON.stringify(t));
        if (a.error)
            throw a.error
    }
    async validateCountry() {
        try {
            const e = await fetch("https://api.zynga.com/location/ip", {
                headers: {}
            });
            if (!e.ok)
                throw new Error(`Response status: ${e.status}`);
            const t = await e.json();
            console.log(`validateCountry: ${t.countryCode}`);
            const a = t.countryCode.toString().toLowerCase();
            if ("ir" == a || "sy" == a || "kp" == a || "cu" == a)
                return !1
        } catch (e) {
            e instanceof Error ? console.warn(`validateCountry - Unable to validate country: ${e.message}`) : console.warn("validateCountry - Unable to validate country - unknown error")
        }
        return !0
    }
}
class F extends R {
    constructor(e) {
        super(e);
        for (const t of J)
            N.all(t, this.#e, !1);
        D(J, {})
    }
    #e = e => {
        this.experimentData.set(e.experiment, e)
    }
}
async function G() {
    k($.zyngaBaseUrl),
    h($.zyngaBaseUrl, $.zyngaAppId),
    S($.zyngaAppId),
    v(),
    C.init(),
    C.commonSplunkIdentifier = $.buildNumber;
    const e = await new Promise(e => {
        O.last(T.CLIENT_ID, e)
    }
    );
    console.log(`CLIENT ID: ${e}`),
    b("LOCALE", !0),
    A(100),
    await I(),
    x($.zyngaOptimizeEnvironment);
    const a = await new Promise( (e, a) => {
        t.on(s.ACCOUNT_SN_ACCOUNT_FAIL, a),
        t.on(s.ACCOUNT_SN_ACCOUNT, t => {
            const a = new F(t);
            e(a)
        }
        )
    }
    );
    L.fire(_.INSTANT_GAME_STARTED);
    const r = await E({}, async () => {
        a.resetTermsOfService()
    }
    );
    if (r.gdprBlocked)
        a.complianceStatus = "blocked";
    else
        switch (r.gdprStatus) {
        case "delete":
        case "deleted":
            a.complianceStatus = "deleted";
            break;
        case "pending_delete":
        case "pending_deletion":
            a.complianceStatus = "pending-delete";
            break;
        case "suspend":
        case "suspended":
            a.complianceStatus = "suspended"
        }
    return await U(),
    a
}
export {R as ZyngaSDK, G as initZynga};
