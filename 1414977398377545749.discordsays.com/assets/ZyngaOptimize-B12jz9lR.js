import {b as e} from "./main-C6hRU6A3.js";
function t(e, ...t) {
    if ("function" == typeof Object.assign)
        return Object.assign.apply(this, arguments);
    if (null == e)
        throw new TypeError("Cannot convert undefined or null to object");
    for (var n = Object(e), r = 1; r < arguments.length; r++) {
        var s = arguments[r];
        if (null != s)
            for (var a in s)
                Object.prototype.hasOwnProperty.call(s, a) && (n[a] = s[a])
    }
    return n
}
function n(e, t) {
    if ("function" == typeof Array.prototype.find) {
        let t = Array.prototype.slice.call(arguments, 1);
        return Array.prototype.find.apply(e, t)
    }
    if (null == e)
        throw new TypeError('"target" is null or not defined');
    var n = Object(e)
      , r = n.length >>> 0;
    if ("function" != typeof t)
        throw new TypeError("predicate must be a function");
    for (var s = arguments[2], a = 0; a < r; ) {
        var o = n[a];
        if (t.call(s, o, a, n))
            return o;
        a++
    }
}
class r {
    constructor() {
        this.handlers = {},
        this.lastArgs = {},
        this.on = (e, t, n, r) => {
            var s = this.getEventHandlers(e)
              , a = this.getHandlerPosition(t, s);
            if ("function" != typeof t)
                throw new TypeError("not a function");
            -1 === a && s.push({
                fn: t,
                isolate: !1 !== n,
                once: !0 === r
            })
        }
        ,
        this.off = (e, t) => {
            var n = this.getEventHandlers(e)
              , r = this.getHandlerPosition(t, n);
            -1 !== r && n.splice(r, 1)
        }
        ,
        this.fire = (e, ...t) => {
            var n, r, s, a = this.getEventHandlers(e), o = a.length, i = [];
            for (this.lastArgs[e] = t,
            s = 0; s < o; s++)
                r = (n = a[s]).fn,
                (!0 === n.isolate ? this.isolate(r) : r).apply(r, t),
                !0 === n.once && i.push(r);
            for (o = i.length,
            s = 0; s < o; s++)
                this.off(e, i[s])
        }
        ,
        this.once = (e, t, n) => {
            if ("function" != typeof t)
                return n = t,
                new Promise(t => {
                    this.once(e, function(...e) {
                        var n = e.length > 1 ? Array.prototype.slice.call(e) : e[0];
                        t(n)
                    }, n)
                }
                );
            this.on(e, t, n, !0)
        }
        ,
        this.last = (e, t, n) => {
            var r = this.lastArgs[e];
            if ("function" != typeof t)
                return n = t,
                new Promise(t => {
                    this.last(e, function(...e) {
                        var n = e.length > 1 ? Array.prototype.slice.call(e) : e[0];
                        t(n)
                    }, n)
                }
                );
            void 0 !== r ? (!0 === n ? this.isolate(t) : t).apply(void 0, r) : this.once(e, t, n)
        }
        ,
        this.getLastFiredValue = e => {
            var t = this.lastArgs[e];
            return t ? t[0] : t
        }
        ,
        this.clearLastFiredValue = e => {
            delete this.lastArgs[e]
        }
        ,
        this.all = (e, t, n) => {
            var r = this.lastArgs[e];
            "function" == typeof t && (void 0 !== r && (!0 === n ? this.isolate(t) : t).apply(void 0, r),
            this.on(e, t, n))
        }
    }
    isolate(e) {
        return function() {
            var t = Array.prototype.slice.call(arguments);
            setTimeout(function() {
                e.apply(e, t)
            }, 0)
        }
    }
    getEventHandlers(e) {
        return this.handlers[e] = this.handlers[e] || []
    }
    getHandlerPosition(e, t) {
        var n, r = t.length;
        for (n = 0; n < r; n++)
            if (t[n].fn === e)
                return n;
        return -1
    }
}
const s = t
  , a = n
  , o = {
    authSocialNetworkID: 24,
    clientVersion: "unset"
};
const i = new r
  , c = {
    APP_ID: "Zynga.AppId",
    CLIENT_VERSION: "Zynga.ClientVersion",
    CONFIG: "Zynga.Config",
    URL_BASE: "Zynga.URLBase"
};
function l(e) {
    let t = i.getLastFiredValue(c.CONFIG) || {};
    t.appId = e,
    function(e) {
        let t, r = e && e.apps || {}, a = Object.keys(r);
        a.join("");
        let l = window.location.href;
        var d = n(a, e => null !== l.match(new RegExp(`.*[^0-9]${e}[^0-9].*`,"g")));
        let u = {};
        d && (u = r[d]),
        t = s({}, o, e, u),
        delete t.apps,
        i.fire(c.CONFIG, t)
    }(t)
}
var d;
var u = "/atg-turns:stable/v1";
const h = ["leaderboard", "userdata", "storage", "compliance"];
function p(e) {
    return e && a(h, t => 0 === e.indexOf(t)) ? e : e ? `${u}/${e}` : u
}
i.on(c.CONFIG, e => {
    var t, n;
    e.clientVersion && (t = e.clientVersion,
    d = t,
    i.fire(c.CLIENT_VERSION, t)),
    n = e.apiURLBase || u,
    u = n,
    i.fire(c.URL_BASE, n),
    e.appId && i.fire(c.APP_ID, e.appId)
}
);
var y = (e => (e.DEFAULT = "20004322",
e.HAPPY = "20004321",
e.BORED = "10226843",
e.LAUGHINGCRY = "20004320",
e.CRY = "20004319",
e.SHOCK = "20004318",
e.SAD = "10232166",
e.THINKING = "20004317",
e.SURPRISE = "20004323",
e.YAWN = "20004324",
e.CHEEKY = "20004325",
e.RELAX = "20004326",
e.CONFUSED = "20004327",
e.DEER = "20004329",
e.CAT = "20004331",
e.DOG = "20004332",
e.HALO = "20004333",
e.RAINBOW = "20004336",
e.MONEYEYES = "20004337",
e.WINK = "10212039",
e.GRIN = "10212371",
e.ANGRY = "10212034",
e.WAVE = "10211812",
e.KISS = "10212029",
e.HEARTEYES = "10227009",
e.SUNGLASSES = "10223291",
e.EVIL = "10221921",
e.PEEK = "10208529",
e.SLEEP = "10212036",
e.SHH = "10219373",
e.ROLL = "10212047",
e.SWEAT = "10218905",
e.CROWN = "10219581",
e.HEARTBREAK = "10227483",
e.STAYTUNED = "10214712",
e.SHRUG = "9422789",
e.EMBARRASSED = "10228567",
e))(y || {})
  , I = (e => (e.ADS_FREQUENT_LOAD = "ADS_FREQUENT_LOAD",
e.ADS_NO_FILL = "ADS_NO_FILL",
e.ADS_NOT_LOADED = "ADS_NOT_LOADED",
e.ADS_TOO_MANY_INSTANCES = "ADS_TOO_MANY_INSTANCES",
e.ANALYTICS_POST_EXCEPTION = "ANALYTICS_POST_EXCEPTION",
e.CLIENT_REQUIRES_UPDATE = "CLIENT_REQUIRES_UPDATE",
e.CLIENT_UNSUPPORTED_OPERATION = "CLIENT_UNSUPPORTED_OPERATION",
e.INVALID_OPERATION = "INVALID_OPERATION",
e.INVALID_PARAM = "INVALID_PARAM",
e.LEADERBOARD_NOT_FOUND = "LEADERBOARD_NOT_FOUND ",
e.LEADERBOARD_WRONG_CONTEXT = "LEADERBOARD_WRONG_CONTEXT",
e.NETWORK_FAILURE = "NETWORK_FAILURE",
e.PENDING_REQUEST = "PENDING_REQUEST",
e.SAME_CONTEXT = "SAME_CONTEXT",
e.UNKNOWN = "UNKNOWN",
e.USER_INPUT = "USER_INPUT",
e))(I || {});
y.DEFAULT;
I.CLIENT_UNSUPPORTED_OPERATION;
window.sc;
const g = () => "6.2";
var A = (e => (e.DEFAULT = "20004322",
e.HAPPY = "20004321",
e.BORED = "10226843",
e.LAUGHINGCRY = "20004320",
e.CRY = "20004319",
e.SHOCK = "20004318",
e.SAD = "10232166",
e.THINKING = "20004317",
e.SURPRISE = "20004323",
e.YAWN = "20004324",
e.CHEEKY = "20004325",
e.RELAX = "20004326",
e.CONFUSED = "20004327",
e.DEER = "20004329",
e.CAT = "20004331",
e.DOG = "20004332",
e.HALO = "20004333",
e.RAINBOW = "20004336",
e.MONEYEYES = "20004337",
e.WINK = "10212039",
e.GRIN = "10212371",
e.ANGRY = "10212034",
e.WAVE = "10211812",
e.KISS = "10212029",
e.HEARTEYES = "10227009",
e.SUNGLASSES = "10223291",
e.EVIL = "10221921",
e.PEEK = "10208529",
e.SLEEP = "10212036",
e.SHH = "10219373",
e.ROLL = "10212047",
e.SWEAT = "10218905",
e.CROWN = "10219581",
e.HEARTBREAK = "10227483",
e.STAYTUNED = "10214712",
e.SHRUG = "9422789",
e.EMBARRASSED = "10228567",
e))(A || {})
  , _ = (e => (e.ADS_FREQUENT_LOAD = "ADS_FREQUENT_LOAD",
e.ADS_NO_FILL = "ADS_NO_FILL",
e.ADS_NOT_LOADED = "ADS_NOT_LOADED",
e.ADS_TOO_MANY_INSTANCES = "ADS_TOO_MANY_INSTANCES",
e.ANALYTICS_POST_EXCEPTION = "ANALYTICS_POST_EXCEPTION",
e.CLIENT_REQUIRES_UPDATE = "CLIENT_REQUIRES_UPDATE",
e.CLIENT_UNSUPPORTED_OPERATION = "CLIENT_UNSUPPORTED_OPERATION",
e.INVALID_OPERATION = "INVALID_OPERATION",
e.INVALID_PARAM = "INVALID_PARAM",
e.LEADERBOARD_NOT_FOUND = "LEADERBOARD_NOT_FOUND ",
e.LEADERBOARD_WRONG_CONTEXT = "LEADERBOARD_WRONG_CONTEXT",
e.NETWORK_FAILURE = "NETWORK_FAILURE",
e.PENDING_REQUEST = "PENDING_REQUEST",
e.SAME_CONTEXT = "SAME_CONTEXT",
e.UNKNOWN = "UNKNOWN",
e.USER_INPUT = "USER_INPUT",
e))(_ || {})
  , f = (e => (e.IOS = "MOBILE_IOS",
e.ANDROID = "MOBILE_ANDROID",
e.DESKTOP_MAC = "DESKTOP_MAC",
e.DESKTOP_WINDOWS = "DESKTOP_WINDOWS",
e))(f || {});
A.DEFAULT;
const T = {
    code: _.CLIENT_UNSUPPORTED_OPERATION,
    message: "Matt, you need to implement this"
};
let m = window.discordSDK
  , S = !1
  , N = null
  , E = null;
const P = new Map;
let v = {
    initStepDurationMS: 0,
    playStrangersStepDurationMS: 0,
    totalDurationMS: 0
};
const D = {
    initializeAsync: async () => (v.initStepDurationMS = 0,
    v.playStrangersStepDurationMS = 0,
    v.totalDurationMS = 0,
    new Promise(async (e, t) => {
        const n = O();
        try {
            await n.initializeAsync(),
            S = !0,
            e()
        } catch (r) {
            t(r)
        }
    }
    )),
    fetchToken: async () => new Promise(async (e, t) => {
        const n = O();
        try {
            await n.fetchToken(),
            N = O().getUserAvatarSrc() || null,
            e()
        } catch (r) {
            t(r)
        }
    }
    ),
    getInitTimings: () => v,
    startGameAsync: () => {
        if (S)
            return Promise.resolve();
        const e = {
            code: _.CLIENT_UNSUPPORTED_OPERATION,
            message: "You must wait for initializeAsync to resolve before calling startGameAsync()"
        };
        return Promise.reject(e)
    }
    ,
    getSupportedAPIs: () => ["onPause", "initializeAsync", "startGameAsync", "getSDKVersion", "setLoadingProgress", "getLocale", "player.getID", "player.getName", "player.getPhoto", "player.getConnectedPlayersAsync"],
    getSDKVersion: () => "3.4.1",
    setLoadingProgress: e => {}
    ,
    getLocale: () => O().getUserLocale(),
    getToken: () => O().getToken(),
    getUserId: () => O().getUser().id,
    getPlatform: () => {
        if (!O())
            return f.DESKTOP_WINDOWS;
        const e = O().getPlatform()
          , t = navigator.userAgent.toLowerCase();
        if ("desktop" == e) {
            if (t.includes("win"))
                return f.DESKTOP_WINDOWS;
            if (t.includes("mac"))
                return f.DESKTOP_MAC
        }
        return "mobile" == e ? t.includes("android") ? f.ANDROID : (t.includes("iphone") || t.includes("ipad"),
        f.IOS) : f.DESKTOP_WINDOWS
    }
    ,
    onPause: e => {
        m.app.on("didLoseFocus", e)
    }
    ,
    quit: () => Promise.reject(T),
    shareAsync: e => Promise.reject(T),
    updateAsync: e => Promise.reject(T),
    switchGameAsync: (e, t) => Promise.reject(T),
    canCreateShortcutAsync: () => Promise.resolve(!1),
    createShortcutAsync: () => Promise.reject({
        code: _.INVALID_OPERATION,
        message: "createShortcutAsync not supported"
    }),
    checkCanPlayerMatchAsync: () => Promise.resolve(!1),
    matchPlayerAsync: (e, t) => Promise.reject(T),
    getEntryPointData: () => null,
    getEntryPointAsync: () => Promise.resolve(null),
    getInterstitialAdAsync: e => Promise.reject(T),
    getRewardedVideoAsync: e => Promise.reject(T),
    setSessionData: e => {}
    ,
    getLeaderboardAsync: e => Promise.reject(T),
    logEvent: (e, t, n) => null,
    getPlayerAvatarId: () => O().getUserAvatarSrc() || null,
    playWithFriends: (e, t) => m.playWithFriends(e, function(e) {
        e.error,
        t(e)
    }),
    submitLeaderboardScore: (e, t, n) => Promise.reject(T),
    presentLeaderboard: (e, t) => Promise.reject(T),
    shareMediaToSnapchat: (e, t, n) => m.shareMediaToSnapchat(e, function(e) {
        t(e)
    }, n),
    setCensoredName: e => {
        E = e
    }
    ,
    purchaseIAP: e => O().purchaseIAP(e),
    getEvent: () => O().getEvent(),
    getParticipantInfo: e => O().getParticipant(e),
    payments: {
        onReady: e => {}
        ,
        getCatalogAsync: () => Promise.reject(T),
        purchaseAsync: e => Promise.reject(T),
        getPurchasesAsync: () => Promise.reject(T),
        consumePurchaseAsync: e => Promise.reject(T)
    },
    player: {
        getID: () => {
            const e = O().getUser();
            return e && e.id || null
        }
        ,
        getName: () => {
            const e = O().getUserNickname();
            return E || e || null
        }
        ,
        getPhoto: () => N,
        getSignedPlayerInfoAsync: e => Promise.reject(T),
        canSubscribeBotAsync: () => Promise.resolve(!1),
        subscribeBotAsync: () => Promise.reject(),
        getDataAsync: e => Promise.reject(T),
        setDataAsync: e => Promise.reject(T),
        flushDataAsync: () => Promise.reject(T),
        getStatsAsync: e => Promise.reject(T),
        setStatsAsync: e => Promise.reject(T),
        incrementStatsAsync: e => Promise.reject(T),
        getConnectedPlayersAsync: () => Promise.resolve([])
    },
    context: {
        getID: () => {
            const e = O().getContext();
            return e && e.id || null
        }
        ,
        getName: () => {
            const e = O().getContext();
            return e && e.name || ""
        }
        ,
        getType: () => {
            const e = O().getContext();
            return e && null != e.type ? e.type : null
        }
        ,
        getTypeName: () => {
            const t = O().getContext();
            return t && null != t.type ? e(t.type) : "UNHANDLED"
        }
        ,
        getGuildID: () => {
            const e = O().getContext();
            return e && e.guild_id || ""
        }
        ,
        isSizeBetween: (e, t) => ({
            answer: !1
        }),
        getPlayersAsync: () => Promise.reject(T),
        chooseAsync: e => Promise.reject(T),
        createAsync: e => Promise.reject(T),
        switchAsync: e => Promise.reject(T)
    },
    setGameSpecificData: function(e, t) {
        P.set(e, t)
    },
    getGameSpecificData: function(e) {
        return P.get(e)
    }
};
function O() {
    return m = m || window.discordSDK,
    m
}
window.DiscordInstant = D;
var C = (e => (e.FB_INSTANT = "FBInstant",
e.WF_INSTANT = "WFInstant",
e.SC_INSTANT = "SCInstant",
e.DC_INSTANT = "DiscordInstant",
e.NONE = "None",
e))(C || {});
const b = window.FBInstant
  , w = window.WFInstant
  , R = window.SCInstant
  , U = window.DiscordInstant;
let L = b || w || U
  , k = "None";
if (b ? k = "FBInstant" : w ? k = "WFInstant" : U ? (k = "DiscordInstant",
console.log("Found DiscordInstant V:" + D.getSDKVersion())) : R && (k = "SCInstant",
console.log("Found SCInstant V:" + g())),
"None" === k)
    throw Error("No instant SDKs were found.  Either FBInstant or iMsgInstant SDK is required.");
if ([b, w, R, U].filter(e => void 0 !== e).length > 1)
    throw Error("Too many instant SDKs were found.  Only one instant SDK (FBInstant, WFInstnat or SCInstant) may be laoded at a time.");
var F, M = "Instant.Initialized", x = "Game.StartGame", j = "Instant.StartGame", B = "Instant.SubscribeBotAsync", G = "Instant.TOSAccept", z = "Instant.ReplayGame", H = "Instant.ContextIdChange", W = "Game.ChooseContext";
const V = "Instant.PaymentsReady"
  , K = "Instant.EntryPoint";
var $ = function() {}
  , Y = {}
  , Z = {};
const J = k;
var X = new r
  , q = {
    INSTANT_INITIALIZED: M,
    GAME_GAME_START: x,
    INSTANT_GAME_STARTED: j,
    INSTANT_FB_TOS_ACCEPT: G,
    INSTANT_GAME_REPLAY: z,
    INSTANT_CONTEXT_ID_CHANGE: H,
    GAME_AD_STATUS: "Game.AdStatus",
    INSTANT_ENTRY_POINT: K
}
  , Q = function(e, t) {
    (Y[e] = Y[e] || []).push(t)
}
  , ee = function(e, t) {
    (Z[e] = Z[e] || []).push(t)
};
function te(e, t) {
    var n = e.split(".")
      , r = n.shift();
    return 0 === n.length ? t[r] : te(n.join("."), t[r])
}
function ne(e) {
    !0 !== X.getLastFiredValue(G) && (console.trace ? console.trace(`FBInstant.${e}() called before FBInstant.startGameAsync()`) : console.error(`FBInstant.${e}() called before FBInstant.startGameAsync()`, (new Error).stack))
}
function re(e, t, n, r, s, a) {
    var o = te(e, L);
    if (o)
        return r = r || $,
        s = s || $,
        a = a || $,
        function(...i) {
            var c, l, d = Y[e] || [], u = d.length, h = Z[e] || [], p = h.length;
            for (t && ne(e),
            c = 0; c < u; c++)
                i = d[c].apply(void 0, i);
            if (r.apply(void 0, i),
            !1 === n) {
                for (l = o.apply(L, i),
                c = 0; c < p; c++)
                    l = h[c].apply(void 0, [l]);
                return l
            }
            return new Promise(function(t, n) {
                o.apply(L, i).then(function() {
                    var n, r = {
                        inputArguments: i,
                        resolveRejectValue: arguments[0]
                    }, a = Z[e] || [], o = a.length;
                    for (n = 0; n < o; n++)
                        r.resolveRejectValue = a[n].call(void 0, r.resolveRejectValue);
                    s !== $ && s.call(void 0, r),
                    t.call(void 0, r.resolveRejectValue)
                }, e => {
                    a({
                        inputArguments: i,
                        resolveRejectValue: e
                    }),
                    n(e)
                }
                )
            }
            )
        }
}
function se(e) {
    return function() {
        var t = Array.prototype.slice.call(arguments);
        "object" == typeof t[0] && t[0].hasOwnProperty("resolveRejectValue") && (t[0] = t[0].resolveRejectValue),
        t.unshift(e),
        X.fire.apply(void 0, t)
    }
}
var ae = re("initializeAsync", !1, !0, se("Game.Initialize"), function(e) {
    if (!L.getSDKVersion)
        throw new Error("FBInstant.getSDKVersion does not exists.  Is this v1.x?  We don't support that any more.");
    X.fire(M, e.resolveRejectValue)
});
re("startGameAsync", !1, !0, se(x), se(j));
let oe = []
  , ie = []
  , ce = !1
  , le = null;
function de() {
    if (!ce)
        if (oe.length > 0) {
            const e = oe
              , n = e.map(e => e.setObject);
            n.unshift({});
            const r = t.apply(void 0, n);
            oe = [],
            ce = !0,
            L.player.setDataAsync(r).then( () => {
                e.forEach(e => {
                    e.resolver()
                }
                ),
                ce = !1,
                le = "set",
                de()
            }
            , t => {
                e.forEach(e => {
                    e.rejector(t)
                }
                ),
                ce = !1,
                de()
            }
            )
        } else if (ie.length > 0) {
            const e = ie;
            ie = [],
            "flush" === le ? e.forEach(e => {
                e.resolver()
            }
            ) : (ce = !0,
            L.player.flushDataAsync().then( () => {
                e.forEach(e => {
                    e.resolver()
                }
                ),
                ce = !1,
                le = "flush",
                de()
            }
            , t => {
                e.forEach(e => {
                    e.rejector(t)
                }
                ),
                ce = !1,
                de()
            }
            ))
        }
}
var ue, he, pe, ye;
(he = ue || (ue = {})).getDataAsync = re("player.getDataAsync", !0, !0),
he.setDataAsync = function(e) {
    return ne("player.setDataAsync"),
    new Promise( (t, n) => {
        oe.push({
            setObject: e,
            resolver: t,
            rejector: n
        }),
        setTimeout(de, 0)
    }
    )
}
,
he.flushDataAsync = function() {
    return ne("player.flushDataAsync"),
    new Promise( (e, t) => {
        ie.push({
            resolver: e,
            rejector: t
        }),
        setTimeout(de, 0)
    }
    )
}
,
he.getID = re("player.getID", !1, !1),
he.getName = re("player.getName", !0, !1),
he.getPhoto = re("player.getPhoto", !0, !1),
he.getConnectedPlayersAsync = re("player.getConnectedPlayersAsync", !0, !0),
he.getSignedPlayerInfoAsync = re("player.getSignedPlayerInfoAsync", !0, !0),
he.canSubscribeBotAsync = re("player.canSubscribeBotAsync", !0, !0, se("Game.CanSubscribeBotAsync"), se("Instant.CanSubscribeBotAsync")),
he.subscribeBotAsync = re("player.subscribeBotAsync", !0, !0, se("Game.SubscribeBotAsync"), () => X.fire(B, !0), e => X.fire(B, !1, e.resolveRejectValue)),
he.getStatsAsync = re("player.getStatsAsync", !0, !0),
he.setStatsAsync = re("player.setStatsAsync", !0, !0),
he.incrementStatsAsync = re("player.incrementStatsAsync", !0, !0),
(ye = pe || (pe = {})).getCatalogAsync = re("payments.getCatalogAsync", !0, !0),
ye.purchaseAsync = re("payments.purchaseAsync", !0, !0),
ye.getPurchasesAsync = re("payments.getPurchasesAsync", !0, !0),
ye.consumePurchaseAsync = re("payments.consumePurchaseAsync", !0, !0),
ye.onready = function(e) {
    X.last(V, e)
}
,
L.payments.onReady(function() {
    X.fire(V, !0)
}),
re("checkCanPlayerMatchAsync", !0, !0, se("Game.MatchCanMatch"), e => {
    X.fire("Instant.MatchCanMatch", e.resolveRejectValue)
}
),
re("matchPlayerAsync", !0, !0, se("Game.MatchPlayer"), e => {
    X.fire("Instant.MatchPlayer", e.inputArguments),
    Ne()
}
);
var Ie = re("setLoadingProgress", !1, !1, se("Game.LoadProgress"));
re("abort", !1, !1),
re("getSupportedAPIs", !1, !1),
re("getSDKVersion", !1, !1);
var ge, Ae, _e = re("getPlatform", !1, !1), fe = re("getLocale", !0, !1);
(Ae = ge || (ge = {})).getID = re("context.getID", !0, !1),
Ae.getType = re("context.getType", !0, !1),
Ae.chooseAsync = re("context.chooseAsync", !0, !0, se(W), Ne),
Ae.switchAsync = re("context.switchAsync", !0, !0, se("Game.SwitchContext"), Ne),
Ae.createAsync = re("context.createAsync", !0, !0, se("Game.CreateContext"), Ne),
Ae.getPlayersAsync = re("context.getPlayersAsync", !0, !0),
Ae.isSizeBetween = re("context.isSizeBetween", !0, !1),
re("logEvent", !0, !1),
re("updateAsync", !0, !0, se(W), Ne),
re("shareAsync", !0, !0);
var Te = re("getEntryPointData", !0, !1)
  , me = re("getEntryPointAsync", !0, !0);
re("onPause", !1, !1),
re("quit", !1, !1);
var Se = re("setSessionData", !0, !1);
function Ne() {
    var e = L.context.getID();
    e && e !== F && (F = e,
    X.fire(H, F))
}
re("switchGameAsync", !0, !0),
re("canCreateShortcutAsync", !0, !0),
re("createShortcutAsync", !0, !0),
re("getLeaderboardAsync", !0, !0);
var Ee = !1;
X.last(j, () => {
    Ee || (console.warn("ZyngaCompliance module not configured. Please call ZyngaCompliance.init() to setup compliant ToS and GDPR flows."),
    X.fire(q.INSTANT_FB_TOS_ACCEPT, !0))
}
),
X.on(j, Ne),
X.on(z, Ne),
X.last(j, () => {
    me().then(e => {
        X.fire(K, e)
    }
    )
}
),
"WFInstant" === J && i.last(c.APP_ID, window.WFInstant.setInternalAppId);
var Pe = {}
  , ve = function(e, t) {
    t(!1)
};
const De = {};
var Oe = function() {};
const Ce = function(e, t) {
    "string" == typeof e && (De[e] = t,
    null === t && delete De[e])
};
var be = "https://api.zynga.com";
function we(e) {
    be = e
}
function Re(e, t, n) {
    return new Promise(function(r, s) {
        var a, o, i, c = be.toLowerCase(), l = new XMLHttpRequest, d = Pe[void 0] || !1, u = null;
        if ("function" == typeof (n = "object" == typeof n ? n : {}).beforeSend && (u = n.beforeSend),
        n.useToken && (d = n.useToken),
        i = n.body,
        o = function(e) {
            var t, n = {};
            for (t in e)
                e.hasOwnProperty(t) && (n[t.split("-").map(function(e) {
                    return e && e.length ? e[0].toUpperCase() + e.slice(1) : e
                }).join("-")] = e[t]);
            return n
        }(n.headers || {}),
        0 === t.toLowerCase().indexOf("http") || 0 === t.indexOf("//") || !0 === n.noAPI ? c = t : c += ("/" + t).replace(/\/\/+/g, "/"),
        !o.Authorization && d && !0 !== n.noAuth && (o.Authorization = "token " + d),
        l.open(e, c),
        "object" == typeof i && ("undefined" == typeof ArrayBuffer || ArrayBuffer && !ArrayBuffer.isView(i)))
            try {
                i = JSON.stringify(i),
                o.hasOwnProperty("Content-Type") || (o["Content-Type"] = "application/json")
            } catch (h) {
                return void s(new Error("Failed to JSON.stringigy() body"))
            }
        for (a in o)
            o.hasOwnProperty(a) && l.setRequestHeader(a, o[a]);
        for (a in De)
            De.hasOwnProperty(a) && l.setRequestHeader(a, De[a]);
        u && u(l),
        l.addEventListener("load", function() {
            let a;
            var o = l.getResponseHeader("Content-Type")
              , u = (l.getResponseHeader("Error-Category") || "").toString().toLowerCase()
              , p = n.attempts || 0;
            if (!l || 403 !== l.status || "string" != typeof u || "" === u || !d || 0 !== p || "pbr.auth.signatureinvalid" !== u && "pbr.auth.malformedauth" !== u && "pbr.auth.Expired" !== u) {
                if (l && 403 === l.status && "pbr.compliance.zid.deleted" === u)
                    return Oe(),
                    void console.warn(`Account deleted. Hanging call to :  ${c}`);
                if (o && 0 === o.toLowerCase().indexOf("application/json")) {
                    try {
                        a = JSON.parse(l.responseText)
                    } catch (h) {
                        return void s(new Error("Failed to JSON.parse() response body"))
                    }
                    r({
                        body: a,
                        xhr: l
                    })
                } else
                    r({
                        body: l.responseText,
                        xhr: l
                    })
            } else
                ve(d, function(a) {
                    a ? (n.useToken = a,
                    n.attempts = p + 1,
                    Pe[void 0] === d && (Pe[void 0] = a),
                    Re(e, t, n).then(r, s)) : r({
                        body: i,
                        xhr: l
                    })
                })
        }),
        l.addEventListener("error", s),
        l.addEventListener("abort", s),
        l.send(i)
    }
    )
}
const Ue = {
    getItem: function(e) {
        return new Promise(function(t, n) {
            t({
                data: {
                    [e]: window.localStorage.getItem(e)
                }
            })
        }
        )
    },
    setItem: function(e, t) {
        return new Promise(function(n, r) {
            window.localStorage.setItem(e, t),
            n({})
        }
        )
    },
    removeItem: function(e) {
        return new Promise(function(t, n) {
            window.localStorage.removeItem(e),
            t({})
        }
        )
    }
}
  , Le = t
  , ke = "__ZYNGA_ANON_INFO_"
  , Fe = "__ZYNGA_FBIG_INFO_"
  , Me = "__ZYNGA_FBIG_INFO_6_";
var xe, je = window, Be = je.localStorage || {
    getItem: function() {
        return null
    },
    setItem: function() {}
}, Ge = {};
function ze(e) {
    return i.last(c.APP_ID).then(t => Promise.resolve(e + t))
}
function He(e, t) {
    return e + Math.round(Math.random() * (t - e))
}
function We(e, t) {
    return String.fromCharCode(He(e, t))
}
function Ve(e, t, n) {
    for (var r = new Array(e); e >= 0; )
        r[--e] = We(t, n);
    return r.join("")
}
function Ke(e) {
    return JSON.parse(JSON.stringify(e))
}
function $e(e="1") {
    return Promise.all([i.last(c.APP_ID), X.last(q.INSTANT_FB_TOS_ACCEPT)]).then(t => {
        const n = t[0]
          , r = JSON.stringify({
            a: n
        });
        return ue.getSignedPlayerInfoAsync(r).then(t => {
            const n = `sn42v${e}.${t.getSignature()}`
              , [r,s] = t.getSignature().split(".")
              , a = JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/")));
            const o = {
                token: n,
                userId: a.player_id,
                expires: a.issued_at + 604800
            };
            return Promise.resolve(o)
        }
        )
    }
    )
}
je.leon = $e;
class Ye {
    constructor() {
        this.noCreate = !1,
        this.forceRefresh = !1,
        this.fireEvents = !0,
        this.accountDetails = {
            socialNetwork: null,
            token: "",
            userId: "",
            zid: 0,
            playerId: 0,
            expires: 0
        }
    }
    fromCache(e) {
        return Promise.resolve()
    }
    renew() {
        return Promise.resolve()
    }
    migrate() {
        return Promise.resolve()
    }
    broadcast() {
        return !1 !== this.fireEvents && nt.fire(rt.ACCOUNT_DETAILS, Ke(this.accountDetails)),
        Promise.resolve()
    }
    writeCache() {
        return Promise.resolve()
    }
    getDetails() {
        return Le({}, this.accountDetails)
    }
}
class Ze extends Ye {
    constructor() {
        super(),
        this.accountDetails.socialNetwork = 24
    }
    fromCache(e) {
        return Math.floor((new Date).getTime() / 1e3),
        X.last(q.INSTANT_INITIALIZED).then( () => ze(ke)).then(e => {
            const t = e
              , n = e + "_" + ue.getID();
            return Promise.all([Ue.getItem(n), Ue.getItem(t)]).then(function(e) {
                let r = !e[0].error && e[0].data[n]
                  , s = !e[1].error && e[1].data[t];
                const a = r || s;
                var o = null;
                if (a)
                    try {
                        o = JSON.parse(a)
                    } catch (i) {
                        o = null
                    }
                return Promise.resolve(o)
            })
        }
        ).then(e => e ? Promise.resolve(e) : Promise.resolve(null)).then(e => {
            let t = this.accountDetails;
            return t && e && (t.expires = e.expires || t.expires,
            t.password = e.password || t.password,
            t.token = e.token || t.token,
            t.userId = e.userId || t.userId,
            t.zid = e.zid || t.zid,
            t.playerId = e.playerId && parseInt(e.playerId.toString(), 10) || t.playerId),
            Promise.resolve()
        }
        )
    }
    renew() {
        let e;
        if (this.accountDetails.userId) {
            let t = Math.floor((new Date).getTime() / 1e3);
            e = this.accountDetails.expires - t < 30 || !0 === this.forceRefresh ? i.last(c.APP_ID).then(e => Re("POST", "auth/issueToken", {
                body: {
                    userId: this.accountDetails.userId,
                    password: this.accountDetails.password,
                    appId: e
                },
                noAuth: !0
            })).then(e => {
                var t = e.body
                  , n = e.xhr;
                if ("object" == typeof t && 200 === n.status) {
                    let e = this.accountDetails;
                    return e.expires = t.expires,
                    e.zid = parseInt(t.zid, 10),
                    e.token = t.token,
                    !1 !== this.fireEvents && nt.fire(rt.ACCOUNT_LOGIN, Ke(e)),
                    Promise.resolve()
                }
                var r = n.getResponseHeader("Error-Category")
                  , s = n.getResponseHeader("Error-Message")
                  , a = "unknown";
                return 500 === n.status && r && "auth.generalerror" === r.toString().toLowerCase() && s && "invalid userid or password" === s.toString().toLowerCase() && (a = "badlogin"),
                Promise.reject({
                    errorType: a,
                    xhr: n,
                    body: t
                })
            }
            ) : Promise.resolve()
        } else {
            let t = function() {
                var e = Ve(He(20, 40), 35, 126)
                  , t = Ve(1, 38, 126);
                return e.replace(/%/g, t)
            }();
            e = !0 === this.noCreate ? Promise.resolve() : i.last(c.APP_ID).then(e => Re("POST", "auth/registerDevice", {
                body: {
                    password: t,
                    appId: e
                },
                noAuth: !0
            })).then(e => {
                const n = e.body
                  , r = e.xhr;
                if ("object" != typeof n || 200 !== r.status)
                    return Promise.reject({
                        error: "Account create failed",
                        xhr: r,
                        body: n
                    });
                {
                    let e = this.accountDetails;
                    e.expires = n.expires,
                    e.password = t,
                    e.playerId = parseInt(n.playerId.toString(), 10),
                    e.token = n.token,
                    e.userId = n.userId,
                    e.zid = n.zid,
                    this.fireEvents && nt.fire(rt.ACCOUNT_CREATE, Ke(e))
                }
                return Promise.resolve()
            }
            )
        }
        return e || Promise.reject("Unknown account error")
    }
    migrate() {
        return Promise.resolve()
    }
    broadcast() {
        return super.broadcast()
    }
    writeCache() {
        return ze(ke).then(e => {
            const t = this.accountDetails;
            return Ue.setItem(e + "_" + ue.getID(), JSON.stringify(t)),
            nt.fire(rt.ACCOUNT_PERSISTED, {
                success: !0,
                account_data: Ke(t),
                error: null
            }),
            Promise.resolve("")
        }
        ).then( () => Promise.resolve())
    }
    getDetails() {
        return Ke(this.accountDetails)
    }
}
class Je extends Ye {
    constructor(e) {
        super(),
        this.accountDetails.socialNetwork = 42
    }
    fromCache(e) {
        let t;
        return Math.floor((new Date).getTime() / 1e3),
        X.last(q.INSTANT_INITIALIZED).then( () => ze(Fe)).then(e => {
            const n = e + "_" + ue.getID()
              , r = Be.getItem(n);
            t = e;
            var s = null;
            if (r)
                try {
                    s = JSON.parse(r)
                } catch (a) {
                    s = null
                }
            return Promise.resolve(s)
        }
        ).then(e => e ? Promise.resolve(e) : X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => ue.getDataAsync([t]).then(e => "object" == typeof e && e[t] ? Promise.resolve(e[t]) : Promise.resolve(null)))).then(e => {
            let t = this.accountDetails;
            return t && e && "object" == typeof e && (t.expires = e.expires || t.expires,
            t.password = e.password || t.password,
            t.token = e.token || t.token,
            t.userId = e.userId || t.userId,
            t.zid = e.zid || t.zid,
            t.playerId = e.playerId && parseInt(e.playerId.toString(), 10) || t.playerId),
            Promise.resolve()
        }
        )
    }
    renew() {
        let e = Math.floor((new Date).getTime() / 1e3)
          , t = this.accountDetails;
        return t.expires - e < 30 || !0 === this.forceRefresh ? $e("1").then(e => {
            t.expires = e.expires,
            t.userId = e.userId,
            t.token = e.token
        }
        ) : Promise.resolve()
    }
    migrate() {
        let e, t = this.accountDetails, n = Promise.resolve();
        if (t.zid <= 0 || t.playerId <= 0) {
            const r = new Ze;
            r.noCreate = !0,
            r.fireEvents = !1;
            let s = r.fromCache().then(r.renew.bind(r)).then( () => r.getDetails())
              , a = Re("POST", "/playerid/get", {
                useToken: t.token
            }).then(e => {
                let t, n = {
                    playerId: null,
                    zid: null,
                    appId: null
                }, r = e.xhr, s = e.body;
                if (200 === r.status && s && s.list && s.list.length > 0) {
                    let e = s.list[0];
                    n.zid = parseInt(e.networkId.zid.toString(), 10),
                    t = i.last(c.APP_ID).then(t => {
                        let r = t.toString()
                          , s = (e.playerIds[r] || {})[n.zid.toString()];
                        return n.playerId = s && s.playerId && parseInt(s.playerId.toString(), 10) || null,
                        n.appId = t,
                        Promise.resolve(n)
                    }
                    )
                } else
                    t = Promise.reject({
                        message: "PlayerId fetch failed",
                        xhr: r,
                        results: s
                    });
                return t
            }
            );
            n = Promise.all([s, a]).then(t => {
                const n = t[0]
                  , r = t[1];
                let s = r.zid;
                if (s > 0 && (this.accountDetails.zid = s),
                !(r.playerId && r.playerId.toString().length > 0)) {
                    let t = (n && n.playerId || "").toString()
                      , s = (n && n.token || "").toString()
                      , a = Promise.resolve();
                    if (e = "install",
                    this.accountDetails.playerId = parseInt(r.zid.toString(), 10),
                    t.length > 0 && s.length > 0) {
                        e = "migration";
                        let t = {
                            token: {
                                appId: r.appId.toString(),
                                snId: "24",
                                userId: n.zid.toString(),
                                session: s
                            }
                        };
                        a = Re("POST", "identities/associate", {
                            useToken: this.accountDetails.token,
                            body: t
                        }).then(e => {
                            let t = e.xhr
                              , r = e.body;
                            return 200 === t.status && r && r.mappings && "24" === r.mappings[n.zid.toString()] ? (this.accountDetails.playerId = parseInt(n.playerId.toString(), 10),
                            Promise.resolve()) : Promise.reject({
                                message: "SN24 identity association filed",
                                xhr: t,
                                results: r
                            })
                        }
                        )
                    }
                    return a.then( () => Re("POST", "playerid/assign", {
                        useToken: this.accountDetails.token,
                        body: {
                            playerId: this.accountDetails.playerId
                        }
                    }).then(t => {
                        let r = t.xhr
                          , s = t.body;
                        if (200 === r.status) {
                            if ("install" === e)
                                nt.fire(rt.ACCOUNT_CREATE, Ke(this.accountDetails));
                            else if ("migration" === e) {
                                var a = {
                                    from: Ke(n),
                                    to: Ke(this.accountDetails)
                                };
                                nt.fire(rt.ACCOUNT_MIGRATED, a)
                            }
                            return Promise.resolve()
                        }
                        return Promise.reject({
                            message: "SN42 palyerID assign failed",
                            xhr: r,
                            results: s
                        })
                    }
                    ))
                }
                return this.accountDetails.playerId = parseInt(r.playerId.toString(), 10),
                e = "recovery",
                Promise.resolve()
            }
            )
        }
        return n
    }
    broadcast() {
        return super.broadcast()
    }
    writeCache() {
        return ze(Fe).then(e => {
            const t = {}
              , n = this.accountDetails;
            return t[e] = n,
            Be.setItem(e + "_" + ue.getID(), JSON.stringify(n)),
            X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => ue.setDataAsync(t).then(ue.flushDataAsync).then(function() {
                nt.fire(rt.ACCOUNT_PERSISTED, {
                    success: !0,
                    account_data: Ke(n),
                    error: null
                })
            }).catch(function(e) {
                nt.fire(rt.ACCOUNT_PERSISTED, {
                    success: !1,
                    account_data: Ke(n),
                    error: e
                })
            }))
        }
        ).then( () => Promise.resolve())
    }
    getDetails() {
        return Ke(this.accountDetails)
    }
}
class Xe extends Ye {
    constructor(e) {
        super();
        const t = window.WFInstant.getWFPlayer();
        this.accountDetails = this.userToAccountDetails(t)
    }
    fromCache(e) {
        return Promise.resolve(null)
    }
    renew() {
        return window.WFInstant.bridge.sendMessage("UserRequest").then(e => {
            this.accountDetails = this.userToAccountDetails(e)
        }
        )
    }
    migrate() {
        return Promise.resolve()
    }
    broadcast() {
        return super.broadcast()
    }
    writeCache() {
        return Promise.resolve()
    }
    getDetails() {
        return Ke(this.accountDetails)
    }
    userToAccountDetails(e) {
        const t = atob(e.tokens.wf)
          , [,,n,r,s,a] = t.split("|");
        return {
            token: e.tokens.wf,
            zid: parseInt(n, 10),
            userId: e.gwfId.toString(),
            expires: parseInt(a, 10),
            playerId: parseInt(n, 10),
            socialNetwork: 22
        }
    }
}
class qe extends Ye {
    constructor(e) {
        super(),
        this.accountDetails = {
            expires: null,
            playerId: null,
            zid: null,
            token: null,
            userId: sc.app.user.id,
            socialNetwork: st.SNAP_INSTANT_GAMES
        }
    }
    fromCache(e) {
        return Promise.resolve(null)
    }
    renew() {
        return new Promise( (e, t) => {
            sc.fetchAuthToken(n => {
                if (n.error)
                    t(n.error);
                else {
                    const s = n.token
                      , a = (s && s.split(".") || [])[1];
                    let o;
                    try {
                        o = JSON.parse(atob(a))
                    } catch (r) {
                        return void t("Unable to parse token")
                    }
                    o ? (this.accountDetails.userId = o.sub,
                    this.accountDetails.token = n.token,
                    this.accountDetails.expires = o.exp,
                    this.accountDetails.playerId && this.accountDetails.zid ? e() : Re("GET", "playerid/get", {
                        useToken: n.token
                    }).then(r => {
                        if (200 !== r.xhr.status)
                            return void t("Failed to fetch player ID form playerid/get: " + r.xhr.status + " " + r.xhr.statusText + ", " + r.xhr.getAllResponseHeaders());
                        const s = (r.body && r.body && r.body.list || [])[0] || null
                          , a = s.networkId || null;
                        this.accountDetails.zid = a.zid || null,
                        this.accountDetails.playerId = this.accountDetails.zid;
                        const o = s.playerIds || {};
                        let d, u = 0;
                        for (let e in o) {
                            u = parseInt(e, 10),
                            d = o[u] && o[u][this.accountDetails.playerId] || null;
                            break
                        }
                        if (!u || isNaN(u))
                            return void t("Unknown app ID");
                        const h = i.getLastFiredValue(c.APP_ID);
                        if (h) {
                            if (h !== u)
                                return void t("Configured app ID and token APP ID do not match! configApp: " + h + ", appId: " + u)
                        } else
                            l(u);
                        null === (d && d.playerId || null) ? Re("POST", "/playerid/assign", {
                            useToken: n.token,
                            body: {
                                appId: u,
                                playerId: this.accountDetails.playerId.toString()
                            }
                        }).then(t => {
                            (t && t.body && t.body.list && t.body.list.playerId || null).toString() === this.accountDetails.playerId.toString() && nt.fire(rt.ACCOUNT_CREATE, Ke(this.accountDetails)),
                            e()
                        }
                        , t => {
                            console.error(t),
                            e()
                        }
                        ) : e()
                    }
                    )) : t("Bad or empty token returned")
                }
            }
            )
        }
        )
    }
    migrate() {
        return Promise.resolve()
    }
    broadcast() {
        return super.broadcast()
    }
    writeCache() {
        return Promise.resolve()
    }
    getDetails() {
        return Ke(this.accountDetails)
    }
}
class Qe extends Ye {
    constructor(e) {
        super(),
        this.accountDetails = {
            expires: null,
            playerId: null,
            zid: null,
            token: null,
            userId: null,
            socialNetwork: st.DISCORD_INSTANT
        }
    }
    fromCache(e) {
        return Promise.resolve(null)
    }
    renew() {
        return new Promise(async (e, t) => {
            await i.last(c.APP_ID);
            try {
                await D.fetchToken()
            } catch (s) {
                t(s)
            }
            const n = D.getToken()
              , r = D.getUserId();
            this.accountDetails.token = n,
            this.accountDetails.userId = r;
            try {
                const e = await Re("GET", "session", {
                    noAuth: !0,
                    headers: {
                        Authorization: n
                    }
                });
                console.log(`Session Response: ${e.body}`);
                const r = e.body;
                console.log(`Session Response: pid ${r.playerId}  zid ${r.zid}`),
                r.playerId || r.zid || t("Session: invalid player ids"),
                this.accountDetails.playerId = r.playerId,
                this.accountDetails.zid = r.zid
            } catch (s) {
                console.log(`Session error ${s}`),
                t(s)
            }
            e()
        }
        )
    }
    migrate() {
        return Promise.resolve()
    }
    broadcast() {
        return super.broadcast()
    }
    writeCache() {
        return Promise.resolve()
    }
    getDetails() {
        return Ke(this.accountDetails)
    }
}
function et(e) {
    Promise.all([X.last(q.INSTANT_INITIALIZED), i.last(c.CONFIG), i.last(c.APP_ID)]).then(e => {
        const t = e[2].toString()
          , n = e[1];
        let r;
        switch (J === C.DC_INSTANT && (n.authSocialNetworkID = 69),
        console.log(`NETWORK ID: ${n.authSocialNetworkID}`),
        n.authSocialNetworkID) {
        case st.ZYNGA_ANONYMOUS:
            r = new Ze;
            break;
        case st.FACEBOOK_INSTANT_GAMES:
            r = new Je;
            break;
        case st.WITH_FRIENDS_INSTANT_GAMES:
            r = new Xe;
            break;
        case st.SNAP_INSTANT_GAMES:
            Ce("Network-Id", st.SNAP_INSTANT_GAMES.toString()),
            r = new qe;
            break;
        case st.DISCORD_INSTANT:
            Ce("App-Id", t),
            Ce("Network-Id", st.DISCORD_INSTANT.toString()),
            r = new Qe;
            break;
        default:
            throw new Error('No "authSocialNetwork" specified in zynga config')
        }
        Promise.resolve().then(r.fromCache.bind(r)).then(r.renew.bind(r)).then(r.migrate.bind(r)).then(r.broadcast.bind(r)).then(r.writeCache.bind(r)).then( () => {
            nt.fire(rt.ACCOUNT_SN_ACCOUNT, r)
        }
        ).catch(e => {
            nt.fire(rt.ACCOUNT_SN_ACCOUNT_FAIL, e)
        }
        )
    }
    )
}
function tt(e, t, n) {
    return Promise.all([i.last(c.APP_ID), nt.last(rt.ACCOUNT_DETAILS), i.last(c.URL_BASE)]).then(function(r) {
        r[0];
        var s = r[1]
          , a = {};
        if (p().indexOf("localhost") > 0) {
            var o = a.headers = a.headers || {};
            o["Player-Id"] = s.playerId,
            o.Zid = s.zid
        }
        let i = "";
        if (n)
            if ("get" !== e.toLowerCase())
                a.body = n;
            else {
                let e = [];
                for (let t in n) {
                    var c = n[t];
                    c = Array.isArray(c) ? c.map(encodeURI).join(",") : encodeURI(c),
                    e.push(t + "=" + c)
                }
                i = e.length > 0 ? "?" + e.join("&") : ""
            }
        return a.useToken = s.token,
        Re(e, p(t) + i, a)
    })
}
"function" == typeof (xe = function(e, t) {
    var n = Ge[e];
    if (n)
        t(n);
    else {
        if (void 0 === n) {
            var r = nt.getLastFiredValue(rt.ACCOUNT_SN_ACCOUNT);
            if (!r)
                return void t(!1);
            Ge[e] = !1,
            nt.clearLastFiredValue(rt.ACCOUNT_DETAILS),
            r.noCreate = !0,
            r.renew().then(r.broadcast.bind(r)).then(r.writeCache.bind(r)).then( () => {
                r.noCreate = !1
            }
            )
        }
        nt.once(rt.ACCOUNT_DETAILS, function(n) {
            var r = n && n.token;
            if (r && r !== e && !Ge.hasOwnProperty[r]) {
                for (var s in Ge)
                    Ge.hasOwnProperty(s) && void 0 !== Ge[s] && (Ge[s] = r);
                t(r)
            } else
                t(!1)
        }, !0)
    }
}
) && (ve = xe),
function(e) {
    Oe = e
}(function() {
    !0 !== nt.getLastFiredValue(rt.ACCOUNT_DELETED) && (nt.fire(rt.ACCOUNT_DELETED, !0),
    Promise.all([ze(ke), ze(Fe), ze(Me)]).then(e => {
        const t = {};
        e.forEach(e => t[e] = null),
        X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
            ue.setDataAsync(t).then(ue.flushDataAsync),
            je.localStorage.clear()
        }
        )
    }
    ))
});
var nt = new r
  , rt = {
    ACCOUNT_CREATE: "Account.Create",
    ACCOUNT_LOGIN: "Account.Login",
    ACCOUNT_DETAILS: "Account.Details",
    ACCOUNT_PERSISTED: "Account.Persisted",
    ACCOUNT_MIGRATED: "Account.Migrated",
    ACCOUNT_SN_ACCOUNT: "Account.SN.Account",
    ACCOUNT_SN_ACCOUNT_FAIL: "Account.SN.AccountFail",
    ACCOUNT_DELETED: "Account.Deleted"
}
  , st = {
    ZYNGA_ANONYMOUS: 24,
    FACEBOOK_INSTANT_GAMES: 42,
    WITH_FRIENDS_INSTANT_GAMES: 22,
    SNAP_INSTANT_GAMES: 49,
    DISCORD_INSTANT: 69
};
const at = t;
var ot = null
  , it = !1
  , ct = !1
  , lt = {}
  , dt = {}
  , ut = (new Date).getTimezoneOffset()
  , ht = !1
  , pt = "__c"
  , yt = "__d"
  , It = 0
  , gt = null
  , At = ["instance_state", "instance_summary_data", "instance_summary_data_cas", "instance_data", "instance_data_cas", "players.playertoinstance_state"]
  , _t = ["instance_state", "playertoinstance_state", "instance_summary_data"];
const ft = ["instance_id", "instance_sig", "instance_state", "instance_data_cas", "instance_data", "instance_summary_data_cas", "instance_summary_data", "instance_created_at", "instance_last_move_played_at", "display_name", "display_picture_url", "zynga_player_id", "fbig_player_id"];
function Tt(e) {
    return void 0 === e
}
Promise.all([nt.last(rt.ACCOUNT_DETAILS), X.last(q.INSTANT_FB_TOS_ACCEPT)]).then(e => {
    const t = e[0];
    It = t.playerId,
    gt = t.token,
    ht = fe && fe() || !1,
    Se(void 0)
}
),
X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
    ht = fe && fe() || !1
}
);
function mt(e, t, n) {
    return {
        code: e || Ct.MATCH_UNKNOWN,
        message: t || "Unknown",
        details: n || {}
    }
}
function St() {
    var e, t, n = {}, r = [];
    for (t in n[yt] = dt,
    n[pt] = {
        b: [],
        p: It
    },
    "string" == typeof gt && gt.length > 0 && (n[pt].s = gt),
    !1 !== ht && (n[pt].l = ht),
    ut >= -1440 && ut <= 1440 && (n[pt].tz = ut),
    lt)
        (e = lt[t]).start && e.end && r.push(e);
    for (r = r.sort(function(e, t) {
        return e.end.getTime() - t.end.getTime()
    }),
    t = 0; t < r.length; t++)
        e = r[t],
        n[pt].b.push({
            i: e.instanceId,
            d: e.botData
        });
    for (; JSON.stringify(n).length > 1e3; )
        if (n[pt].s)
            delete n[pt].s;
        else {
            if (!(n[pt].b.length > 0))
                break;
            n[pt].b.shift()
        }
    return n
}
function Nt(e, t, n, r) {
    return new Promise(function(s, a) {
        var o, l, d = [];
        for (o in r = r || {},
        n = n || {})
            l = n[o],
            l = Array.isArray(l) ? l.map(encodeURI).join(",") : encodeURI(l),
            d.push(o + "=" + l);
        d = d.length > 0 ? "?" + d.join("&") : "";
        let u = i.last(c.APP_ID)
          , h = nt.last(rt.ACCOUNT_DETAILS);
        Promise.all([u, h]).then(function(n) {
            n[0];
            var o = n[1];
            if (p("match").indexOf("localhost") > 0) {
                var i = r.headers = r.headers || {};
                i["Player-Id"] = o.playerId,
                i.Zid = o.zid
            }
            r.useToken = o.token,
            Re(e, p("match") + t + d, r).then(s, a)
        })
    }
    )
}
X.on(q.INSTANT_CONTEXT_ID_CHANGE, function() {
    lt = {},
    it = !1,
    ct = !1,
    dt = {},
    Promise.all([nt.last(rt.ACCOUNT_DETAILS), X.last(q.INSTANT_FB_TOS_ACCEPT)]).then( () => {
        Se(void 0)
    }
    )
}, !1),
ee("getEntryPointData", function(e) {
    return e && "object" == typeof e && e.hasOwnProperty(pt) && e.hasOwnProperty(yt) ? (ot || (ot = e[pt]),
    e[yt]) : e
}),
Q("setSessionData", function(e) {
    return Tt(e) || (dt = e),
    [St()]
});
var Et = ["instance_state", "instance_summary_data", "instance_data", "players"];
function Pt(e, t, n) {
    var r, s, a, o = {};
    return e = e || {},
    new Promise(function(i, c) {
        X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
            var l = {}
              , d = ge.getID();
            if (Tt(e.players) || "object" == typeof e.players && !Array.isArray(e.players))
                if (!n || Tt(e.instance_summary_data) && Tt(e.instance_state) || !Tt(e.instance_summary_data_cas))
                    if (n && !Tt(e.instance_data) && Tt(e.instance_data_cas))
                        c(mt(Ct.MATCH_INPUT_ERROR, "instance_data_cas is required when updating instance_data"));
                    else {
                        for (r = 0; r < Et.length; r++)
                            Tt(a = e[s = Et[r]]) || (l[s] = a);
                        Tt(e.instance_summary_data_cas) || (o.instance_summary_data_cas = e.instance_summary_data_cas),
                        Tt(e.instance_data_cas) || (o.instance_data_cas = e.instance_data_cas),
                        o.fbig_player_id = t.fbig_player_id || ue.getID(),
                        Tt(t.context_id) || ("boolean" != typeof t.context_id ? o.context_id = t.context_id : t.context_id ? o.context_id = d : delete o.context_id),
                        t.zynga_player_id && (o.zynga_player_id = It,
                        It || c(mt(Ct.MATCH_INPUT_ERROR, "zynga_player_id asked to be sent, but is not available yet."))),
                        i({
                            body: l,
                            queryOptions: o
                        })
                    }
                else
                    c(mt(Ct.MATCH_INPUT_ERROR, "instance_summary_data_cas is required when updating instance_summary_data or instance_status"));
            else
                c(mt(Ct.MATCH_INPUT_ERROR, "'players' must be of type 'undefined' or 'object'"))
        }
        )
    }
    )
}
var vt = Nt;
var Dt = function() {
    return it
}
  , Ot = function() {
    return ct
};
const Ct = {
    MATCH_INPUT_ERROR: "MATCH_INPUT_ERROR",
    MATCH_SERVER_NOT_FOUND: "MATCH_NOT_FOUND",
    MATCH_SERVER_CAS: "MATCH_SERVER_CAS",
    MATCH_SERVER_UNKNOWN: "MATCH_SERVER_UNKNOWN",
    MATCH_UNKNOWN: "MATCH_UNKNOWN"
}
  , bt = Object.freeze(Object.defineProperty({
    __proto__: null,
    ERRORS: Ct,
    MATCH_STATE: {
        STARTED: "started",
        IN_PROGRESS: "in_progress",
        COMPLETED: "completed",
        EXPIRED: "expired",
        CAN_JOIN: "can_join"
    },
    PLAYER_STATE: {
        CAN_PLAY: "can_play",
        WAITING: "waiting",
        UNKNOWN: "unknown"
    },
    createMatchAsync: function(e, t) {
        return t = t || {},
        new Promise( (n, r) => {
            Pt(e, t, !1).then(function(e) {
                var t = e.body
                  , s = e.queryOptions;
                Tt(t.instance_state) && (t.instance_state = "started"),
                Nt("POST", "/instance", s, {
                    body: t
                }).then(function(e) {
                    var t = e.xhr.status;
                    t >= 200 && t < 300 || 304 === t ? n(e) : r(mt(Ct.MATCH_SERVER_UNKNOWN, "Server Error.", e))
                }, r)
            }, r)
        }
        )
    },
    customMatchCall: vt,
    devMode: !1,
    endTurnAsync: function(e) {
        return new Promise(function(t, n) {
            X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
                var r;
                !1 === it ? n(new Error("No match started")) : (r = lt[it]) && (r.end = new Date,
                r.instanceId = it,
                e && (r.botData = e),
                ct = it,
                it = !1,
                Se(void 0),
                t())
            }
            )
        }
        )
    },
    getCurrentMatchId: Dt,
    getEntryInstanceIdAsync: function() {
        return new Promise(function(e, t) {
            var n = window.setTimeout(function() {
                t(new Error("Timeout (5000ms) waiting for FBInstant to initialize before calling FBInstant.context.getEntryPointData()"))
            }, 5e3);
            X.last(q.INSTANT_FB_TOS_ACCEPT, function() {
                var t = !1;
                window.clearTimeout(n),
                Te(),
                !1 !== ot && "object" == typeof ot && ot.i && (t = ot.i),
                e(t)
            })
        }
        )
    },
    getMatchDataAsync: function(e, t) {
        return (t = t || {}).fields || (t.fields = At),
        "all" === t.fields && delete t.fields,
        new Promise(function(n, r) {
            Nt("GET", "/instance/" + e + "/", t).then(function(t) {
                var s = t.xhr.status;
                s >= 200 && s < 300 || 304 === s ? n(t) : r(404 === s ? mt(Ct.MATCH_SERVER_NOT_FOUND, "Match with instance_id '" + e + "' not found.", t) : 409 === s ? mt(Ct.MATCH_SERVER_CAS, "CAS Mismatch.  Fetch again and re-apply changes", t) : mt(Ct.MATCH_SERVER_UNKNOWN, "Server Error.", t))
            }, r)
        }
        )
    },
    getMatchesAsync: function(e) {
        let t = {};
        if (Tt(e.fields) ? t.fields = _t : "all" !== e.fields && (t.fields = e.fields),
        e.context_id && ("boolean" == typeof e.context_id ? Promise.reject(mt(Ct.MATCH_INPUT_ERROR, 'obsolete usage. please use "use_context_id". or specify the context_id you want as a string.')) : t.context_id = e.context_id),
        e.use_context_id) {
            var n = ge.getID();
            n ? t.context_id = n : Promise.reject(mt(Ct.MATCH_INPUT_ERROR, 'context_id asked to be send, but it is not available. Are you in "SOLO" mode? '))
        }
        return e.use_zynga_player_id && (t.zynga_player_id = It,
        It || Promise.reject(mt(Ct.MATCH_INPUT_ERROR, "zynga_player_id asked to be sent, but is not available yet."))),
        e.instance_state_in && (t.instance_state_in = e.instance_state_in),
        t.zynga_player_id || t.context_id || Promise.reject(mt(Ct.MATCH_INPUT_ERROR, "zynga_player_id or context_id must be set. Do you want us to get you all the matches? For everyone?")),
        new Promise(function(e, n) {
            Nt("GET", "/instances/", t).then(function(t) {
                var r = t.xhr.status;
                r >= 200 && r < 300 || 304 === r ? e(t) : n(404 === r ? mt(Ct.MATCH_SERVER_NOT_FOUND, "No matches found.", t) : mt(Ct.MATCH_SERVER_UNKNOWN, "Server Error.", t))
            }, n)
        }
        )
    },
    getPreviousMatchId: Ot,
    getRoundsDataAsync: function(e) {
        return X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
            let t = {};
            t.fields = e.fields || ft;
            let n = ge.getID();
            return n && (t.context_id = n),
            t.zynga_player_id = It,
            e.instance_state_in && (t.instance_state_in = e.instance_state_in),
            e.last_query_time && (t.changed_since = e.last_query_time),
            Tt(e.search_context_history) || (t.search_context_history = e.search_context_history),
            Nt("GET", "/rounds", t).then(function(e) {
                var t = e.xhr.status;
                return t >= 200 && t < 300 || 304 === t ? Promise.resolve(function(e) {
                    let t = {};
                    for (var n of e.instancestoplayers) {
                        let r = e.members[n.zynga_player_id]
                          , s = n.zynga_player_id
                          , a = e.instances[n.instance_id];
                        if (a) {
                            a.members = a.members || {};
                            let e = a.members[s];
                            a.members[s] = at({}, e, n, r),
                            t[a.instance_id] = a
                        }
                    }
                    for (let r in e.contexts)
                        for (let n of e.contexts[r]) {
                            let e = t[n];
                            (e.context_ids = e.context_ids || []).push(r),
                            e.context_id = r
                        }
                    return {
                        ...e,
                        instances: t
                    }
                }(e.body)) : Promise.reject(mt(Ct.MATCH_SERVER_UNKNOWN, "Server Error.", e))
            })
        }
        )
    },
    matchCall: Nt,
    sendMatchAction: function(e, t, n) {
        return Nt("PATCH", "/instance/" + e, n, {
            body: t
        })
    },
    startTurnAsync: function(e) {
        return new Promise(function(t, n) {
            !1 !== it ? n(new Error("Already have a started match.  End existing match first")) : (it = e,
            lt[e] = {
                instanceId: e,
                start: new Date
            },
            t())
        }
        )
    },
    updateMatchDataAsync: function(e, t, n) {
        return n = n || {},
        new Promise(function(r, s) {
            Pt(t, n, !0).then(function(t) {
                var n = t.body
                  , a = t.queryOptions;
                Nt("PUT", "/instance/" + e, a, {
                    body: n
                }).then(function(t) {
                    var n = t.xhr.status;
                    n >= 200 && n < 300 || 304 === n ? r(t) : s(404 === n ? mt(Ct.MATCH_SERVER_NOT_FOUND, "Match with instance_id '" + e + "' not found.", t) : 409 === n ? mt(Ct.MATCH_SERVER_CAS, "CAS Mismatch.  Fetch again and re-apply changes", t) : mt(Ct.MATCH_SERVER_UNKNOWN, "Server Error.", t))
                }, s)
            }, s)
        }
        )
    }
}, Symbol.toStringTag, {
    value: "Module"
}));
class wt {
    deepClone(e) {
        return "object" == typeof e ? JSON.parse(JSON.stringify(e)) : e
    }
    constructor() {
        this.handlers = [],
        this.lastValue = null,
        this.count = 0
    }
    every(e) {
        this.handlers.push(e)
    }
    none(e) {
        const t = this.handlers.indexOf(e, 0);
        t > -1 && this.handlers.splice(t, 1)
    }
    async next() {
        return new Promise(e => {
            const t = n => {
                e(n),
                this.none(t)
            }
            ;
            this.every(t)
        }
        )
    }
    async last() {
        return this.count > 0 ? Promise.resolve(this.deepClone(this.lastValue)) : this.next()
    }
    lastSync() {
        return this.lastValue
    }
    emit(e) {
        this.lastValue = this.deepClone(e),
        this.handlers.forEach(t => {
            setTimeout( () => {
                t(this.deepClone(e))
            }
            , 0)
        }
        ),
        this.count++
    }
    get emitCount() {
        return this.count
    }
}
var Rt = (e => (e[e.USER = 0] = "USER",
e[e.APP = 1] = "APP",
e[e.ANONYMOUS = 2] = "ANONYMOUS",
e))(Rt || {});
function Ut(e, t, n) {
    const r = new Headers(e);
    for (const s in t)
        r.set(s, t[s]);
    return r
}
class Lt {
    constructor(e) {
        this.events = {
            itemsSet: new wt,
            itemsGet: new wt,
            itemsDelete: new wt
        },
        this.storageKeyPrefix = "",
        e && (this.storageKeyPrefix = e)
    }
}
class kt extends Lt {
    constructor() {
        super(""),
        this.memoryStore = {}
    }
    async getItems(e) {
        const t = {};
        return e.forEach(e => {
            Object.prototype.hasOwnProperty.call(this.memoryStore, e) && (t[e] = JSON.parse(JSON.stringify(this.memoryStore[e])))
        }
        ),
        this.events.itemsGet.emit(t),
        Promise.resolve(t)
    }
    async setItems(e) {
        for (const t in e)
            this.memoryStore[t] = JSON.parse(JSON.stringify(e[t]));
        this.events.itemsSet.emit(e)
    }
    async deleteItems(e) {
        e.forEach(e => {
            delete this.memoryStore[e]
        }
        ),
        this.events.itemsDelete.emit(e)
    }
}
function Ft(e, t, n) {
    let r = []
      , s = Math.max(e.length, t.length)
      , a = 0
      , o = 0;
    for (; o < s || a; ) {
        const s = a + (o < e.length ? e[o] : 0) + (o < t.length ? t[o] : 0);
        r.push(s % n),
        a = Math.floor(s / n),
        o++
    }
    return r
}
function Mt(e, t, n) {
    if (e < 0)
        return null;
    if (0 == e)
        return [];
    let r = []
      , s = t;
    for (; 1 & e && (r = Ft(r, s, n)),
    0 != (e >>= 1); )
        s = Ft(s, s, n);
    return r
}
function xt(e, t, n) {
    let r = function(e, t) {
        let n = e.split("")
          , r = [];
        for (let s = n.length - 1; s >= 0; s--) {
            const e = parseInt(n[s], t);
            if (isNaN(e))
                return null;
            r.push(e)
        }
        return r
    }(e, t);
    if (null === r)
        return null;
    let s = []
      , a = [1];
    for (var o = 0; o < r.length; o++)
        r[o] && (s = Ft(s, Mt(r[o], a, n), n)),
        a = Mt(t, a, n);
    let i = "";
    for (o = s.length - 1; o >= 0; o--)
        i += s[o].toString(n);
    return "" === i && (i = "0"),
    i
}
const jt = [];
for (let Fr = 0; Fr < 256; ++Fr)
    jt.push((Fr + 256).toString(16).slice(1));
let Bt;
const Gt = new Uint8Array(16);
const zt = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
};
function Ht(e, t, n) {
    if (zt.randomUUID && !e)
        return zt.randomUUID();
    const r = (e = e || {}).random ?? e.rng?.() ?? function() {
        if (!Bt) {
            if ("undefined" == typeof crypto || !crypto.getRandomValues)
                throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
            Bt = crypto.getRandomValues.bind(crypto)
        }
        return Bt(Gt)
    }();
    if (r.length < 16)
        throw new Error("Random bytes length must be >= 16");
    return r[6] = 15 & r[6] | 64,
    r[8] = 63 & r[8] | 128,
    function(e, t=0) {
        return (jt[e[t + 0]] + jt[e[t + 1]] + jt[e[t + 2]] + jt[e[t + 3]] + "-" + jt[e[t + 4]] + jt[e[t + 5]] + "-" + jt[e[t + 6]] + jt[e[t + 7]] + "-" + jt[e[t + 8]] + jt[e[t + 9]] + "-" + jt[e[t + 10]] + jt[e[t + 11]] + jt[e[t + 12]] + jt[e[t + 13]] + jt[e[t + 14]] + jt[e[t + 15]]).toLowerCase()
    }(r)
}
var Wt = (e => (e[e.FbiFbappIOS = 429] = "FbiFbappIOS",
e[e.FbiMessengerIOS = 430] = "FbiMessengerIOS",
e[e.FbiFbappAndroid = 431] = "FbiFbappAndroid",
e[e.FbiMessengerAndroid = 432] = "FbiMessengerAndroid",
e[e.FbiUnknownWeb = 433] = "FbiUnknownWeb",
e[e.FbiUnknownIOS = 434] = "FbiUnknownIOS",
e[e.FbiUnknownAndroid = 435] = "FbiUnknownAndroid",
e[e.SnapChatGamesIOS = 450] = "SnapChatGamesIOS",
e[e.SnapChatGamesAndroid = 451] = "SnapChatGamesAndroid",
e[e.FbrMessengerAndroid = 475] = "FbrMessengerAndroid",
e[e.FbrMessengerIOS = 476] = "FbrMessengerIOS",
e[e.FbrUnknownAndroid = 477] = "FbrUnknownAndroid",
e[e.FbrUnknownIOS = 478] = "FbrUnknownIOS",
e[e.FbrFbappAndroid = 479] = "FbrFbappAndroid",
e[e.FbrFbappIOS = 480] = "FbrFbappIOS",
e[e.FbrFbappWeb = 481] = "FbrFbappWeb",
e[e.GoogleNestHub = 483] = "GoogleNestHub",
e[e.DiscordMobileIOS = 516] = "DiscordMobileIOS",
e[e.DiscordMobileAndroid = 517] = "DiscordMobileAndroid",
e[e.DiscordDesktopMac = 518] = "DiscordDesktopMac",
e[e.DiscordDesktopWindows = 519] = "DiscordDesktopWindows",
e[e.InternalWebTest = 494] = "InternalWebTest",
e))(Wt || {});
class Vt {
    constructor(e, t, n, r) {
        this.retryAttempts = 1,
        this.batchTrackers = new Map,
        this.batchSize = n,
        this.currentAppLoadId = e,
        this.batchStatePersistance = t,
        this.persistanceKey = r || "TrackBatches"
    }
    set retries(e) {
        this.retryAttempts = e
    }
    persistBatches() {
        const e = {};
        e[this.persistanceKey] = Object.keys(this.batchTrackers).map(e => this.batchTrackers[e].batch),
        this.batchStatePersistance.setItems(e)
    }
    async loadOutstandingBatches() {
        const e = await this.batchStatePersistance.getItems([this.persistanceKey]);
        if (e[this.persistanceKey]) {
            e[this.persistanceKey].forEach(e => {
                this.batchTrackers.set(e.batchUuid, {
                    batch: e,
                    state: 1,
                    callbacks: e.records.map( () => null),
                    errorCount: 0
                })
            }
            )
        }
    }
    setAppLoadId(e) {
        this.currentAppLoadId = e,
        this.batchTrackers.forEach( (t, n) => {
            t.batch.appLoadId = e
        }
        )
    }
    getBatchesToSend() {
        const e = [];
        return this.batchTrackers.forEach(t => {
            23 & t.state && (e.push(t.batch),
            t.state = 8)
        }
        ),
        e
    }
    setBatchState(e, t) {
        const n = this.batchTrackers.get(e);
        n && (n.state = t)
    }
    async addBatchItem(e) {
        const t = Object.keys(this.batchTrackers).find(e => 4 === this.batchTrackers[e].state)
          , n = t ? this.batchTrackers[t] : {
            batch: {
                batchUuid: Ht(),
                records: [],
                appLoadId: this.currentAppLoadId
            },
            callbacks: [],
            state: 4,
            errorCount: 0
        };
        return this.batchTrackers.set(n.batch.batchUuid, n),
        new Promise( (t, r) => {
            n.batch.records.push(e),
            n.callbacks.push({
                resolve: t,
                reject: r
            }),
            n.batch.records.length >= this.batchSize && (n.state = 2),
            clearTimeout(this.persistBatchesTimeout),
            setTimeout(this.persistBatches.bind(this), 0)
        }
        )
    }
    batchCleanup(e, t) {
        e.map(e => {
            const n = this.batchTrackers.get(e);
            if (n) {
                const e = [];
                n.batch.records.forEach( (t, r) => {
                    const s = t.index ? t.index : r;
                    n.callbacks[s] && (e[s] = n.callbacks[s].resolve)
                }
                );
                const r = (t?.batchResults || []).find(e => e.batchUuid === n.batch.batchUuid)
                  , s = [];
                r && (r.records.forEach(t => {
                    const r = n.callbacks[t.index]
                      , a = r && r.reject;
                    a && (e[t.index] = () => {
                        a(t)
                    }
                    );
                    const o = n.batch.records[t.index];
                    o.index = t.index,
                    s.push(o)
                }
                ),
                n.errorCount++),
                e.forEach(e => {
                    try {
                        e && e()
                    } catch (t) {}
                }
                ),
                s.length > 0 && n.errorCount <= this.retryAttempts ? (n.callbacks = [],
                n.batch.records = s,
                n.state = 16) : delete this.batchTrackers[n.batch.batchUuid]
            }
        }
        ),
        this.persistBatches()
    }
}
class Kt {
    constructor(e, t) {
        if (this.serviceBase = "track",
        this.events = {
            batchSent: new wt,
            appLoadIdChange: new wt,
            coldStart: new wt,
            warmStart: new wt
        },
        "object" != typeof t || !t.clientId)
            throw "You must provide an 'options' object with at least a `clientId` property";
        const n = "number" == typeof t.maxBatchSize ? t.maxBatchSize : 100;
        this.clientId = t.clientId,
        this.batchStorage = new kt,
        this.batchInterval = Object.prototype.hasOwnProperty.call(t, "batchInterval") ? t.batchInterval : 5e3,
        this.servicesClient = e,
        this.currentAppLoadId = t.appLoadId,
        this.autoLogging = t.autoTracking || {},
        this.appLoadIdPersistance = t.appLoadIdPersistance || new kt,
        this.appLoadIdPersistanceKey = t.appLoadIdPersistanceKey || "lastAppLoadId",
        this.events.appLoadIdChange.next().then(e => {
            e[0] !== e[1] && this.events.coldStart.emit(e)
        }
        ),
        this.appLoadIdPersistance.getItems([this.appLoadIdPersistanceKey]).then(e => {
            this.lastAppLoadId = e && e[this.appLoadIdPersistanceKey] || null,
            this.currentAppLoadId = this.currentAppLoadId || Kt.genNewAppLoadId(),
            this.events.appLoadIdChange.emit([this.lastAppLoadId, this.currentAppLoadId]),
            this.batchManager = new Vt(this.currentAppLoadId,this.batchStorage,n,t.batchPersistanceKey),
            this.batchManager.loadOutstandingBatches()
        }
        ),
        this.sendBatchesTimeout = setTimeout(this.sendBatches.bind(this), this.batchInterval),
        !1 !== this.autoLogging.coldStart && this.events.coldStart.last().then(e => {
            this.logCount({
                counter: "cold_app_load_counter",
                value: e[0] || e[1]
            })
        }
        ),
        !1 !== this.autoLogging.warmStart && this.events.warmStart.last().then(e => {
            this.logCount({
                counter: "warm_app_load_counter",
                value: e[0]
            })
        }
        )
    }
    static genNewAppLoadId() {
        const e = Ht().split("-").join("").substr(16)
          , t = (127 & parseInt(e.substr(0, 2), 16)).toString(16) + e.substr(2);
        var n;
        return "0x" === (n = `0x${t}`).substring(0, 2) && (n = n.substring(2)),
        xt(n = n.toLowerCase(), 16, 10)
    }
    async sendBatches() {
        const e = await nt.last(rt.ACCOUNT_DETAILS)
          , t = {
            batches: this.batchManager.getBatchesToSend(),
            clientId: this.clientId,
            playerId: e.playerId,
            appLoadId: this.currentAppLoadId
        };
        if (this.sendBatchesTimeout = setTimeout(this.sendBatches.bind(this), this.batchInterval),
        t.batches.length > 0) {
            const e = await this.servicesClient.serviceRequest(`${this.serviceBase}/events`, {
                method: "POST",
                authType: Rt.USER,
                body: JSON.stringify(t),
                headers: {
                    "content-type": "application/json"
                }
            })
              , n = await e.json();
            this.batchManager.batchCleanup(t.batches.map(e => e.batchUuid), n)
        }
    }
    setClientID(e) {
        this.clientId = e
    }
    async logCustomEvent(e, t) {
        return await this.events.appLoadIdChange.last(),
        t && t.logImmediatly && (clearTimeout(this.sendBatchesTimeout),
        this.sendBatchesTimeout = setTimeout(this.sendBatches.bind(this), 0)),
        this.batchManager.addBatchItem(e)
    }
    async logCount(e, t) {
        return e.ztrackEvent = "count",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
    async logInstall(e, t) {
        return e.ztrackEvent = "install",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
    async logVisit(e, t) {
        return e.ztrackEvent = "visit",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
    async logLanguage(e, t) {
        return e.ztrackEvent = "language",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
    async logAssociate(e, t) {
        return e.ztrackEvent = "associate",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
    async logDemographic(e, t) {
        return e.ztrackEvent = "demographic",
        e.clientDeviceTs = e.clientDeviceTs || Math.floor((new Date).getTime() / 1e3),
        this.logCustomEvent(e, t)
    }
}
var $t, Yt = window, Zt = (new Date).getTime(), Jt = Math.round(Zt / 1e3), Xt = Yt.navigator && Yt.navigator.userAgent, qt = "todo", Qt = "todo", en = "todo", tn = "todo";
const nn = {}
  , rn = () => {}
  , sn = {
    resolver: rn,
    rejecter: rn
};
let an = [];
Xt.match(/FBAN\/MessengerForiOS|FB_IAB\/MESSENGER/) || Xt.match(/FBAN\/FBIOS|FB_IAB\/FB4A/);
let on = !1;
var cn = {}
  , ln = "install"
  , dn = "visit"
  , un = "locale"
  , hn = "demographics"
  , pn = "loadPerformance"
  , yn = "countSession"
  , In = "resolution"
  , gn = "fbPlatform"
  , An = "snPlayerIdAssoc"
  , _n = 0;
let fn = {
    p: "senderZyngaPlayerId",
    g: "senderGameId",
    s: "source",
    c: "creative",
    ct: "creativeType",
    ci: "creativeId",
    i: "instanceId",
    cp: "carouselPosition",
    t: "timestamp"
};
var Tn = {};
for (var mn in fn)
    Tn[fn[mn]] = mn;
var Sn = "https://api.zynga.com";
function Nn(e, t) {
    Sn = e,
    En.setBaseURL(Sn, t)
}
const En = new class {
    constructor(e, t) {
        if (this.baseURL = "https://api.zynga.com",
        this.events = {
            networkPerformance: new wt,
            authUser: new wt
        },
        e) {
            for (; "/" === e[e.length - 1]; )
                e = e.substr(0, e.length - 1);
            this.baseURL = e
        }
        t && (this.appId = t)
    }
    static async responseJSONBody(e) {
        return await e.json()
    }
    setBaseURL(e, t) {
        for (; "/" === e[e.length - 1]; )
            e = e.substr(0, e.length - 1);
        this.baseURL = e,
        this.appId = t
    }
    setNetworkUser(e) {
        this.events.authUser.emit(e)
    }
    async serviceRequest(e, t) {
        let n = null;
        if (2 !== t?.authType) {
            const e = await nt.last(rt.ACCOUNT_DETAILS);
            n = {
                playerId: e.playerId.toString(),
                zid: e.zid.toString(),
                networkId: e.socialNetwork,
                authentication: {
                    token: e.token
                },
                appId: this.appId
            }
        }
        const r = this.events.networkPerformance;
        if (t || (t = {}),
        void 0 === t.baseURL && (t.baseURL = this.baseURL),
        void 0 === t.authType && (t.authType = 0),
        "string" == typeof e) {
            for (; "/" === e[0]; )
                e = e.substr(1);
            e = `${t.baseURL}/${e}`
        }
        switch (t.authType) {
        case 2:
            break;
        case 1:
            t.headers = Ut(t.headers, {
                "app-id": n?.appId + "",
                zid: n?.zid + "",
                "player-id": n?.playerId + "",
                "network-id": n?.networkId + "",
                "network-uid": n?.networkPlayerId + ""
            });
            break;
        default:
            t.headers = Ut(t.headers, {
                "app-id": n?.appId + "",
                "network-id": n?.networkId + "",
                authorization: `token ${n?.authentication.token}`
            })
        }
        const s = (new Date).getTime();
        return fetch(e, t).then(e => (r.emit({
            start: s,
            end: (new Date).getTime(),
            res: e,
            error: null
        }),
        e), e => {
            throw r.emit({
                start: s,
                end: (new Date).getTime(),
                res: null,
                error: e
            }),
            e
        }
        )
    }
}
  , Pn = {
    clientId: Wt.InternalWebTest,
    batchInterval: 2e3
}
  , vn = new Kt(En,Pn);
function Dn(...e) {
    let t = e.map(e => ("object" == typeof e && (e = JSON.stringify(e, void 0, 2)),
    e.toString())).join(" ");
    Mn.fire(xn.DEBUG, {
        time: new Date,
        data: t
    })
}
function On(e) {
    return JSON.parse(JSON.stringify(e))
}
function Cn(e) {
    for (var t, n, r = e.toString().split(""), s = [], a = []; r.length; )
        for (n = 1 * r.shift(),
        t = 0; n || t < s.length; t++)
            n += 10 * (s[t] || 0),
            s[t] = n % 16,
            n = (n - s[t]) / 16;
    for (; s.length; )
        a.push(s.pop().toString(16));
    return a.join("") || "0"
}
function bn() {
    return !0 === X.getLastFiredValue(q.INSTANT_FB_TOS_ACCEPT)
}
function wn() {
    const e = i.last(c.APP_ID)
      , t = nt.last(rt.ACCOUNT_DETAILS);
    return Promise.all([e, t]).then(e => ["__TRACK_QUEUE", e[0], e[1].zid].join("_"))
}
Cn(Jt.toString());
let Rn = Promise.resolve(!1);
function Un() {
    const e = an
      , t = []
      , n = [];
    an = [],
    function() {
        if (void 0 === Rn)
            Rn = wn().then(e => {
                var t = !1;
                return Dn("Persisting to disk: " + an.length),
                an.length > 0 ? (Ue.setItem(e, JSON.stringify(an)),
                t = !0) : Ue.removeItem(e),
                Rn = void 0,
                t
            }
            )
    }(),
    clearTimeout(undefined),
    Dn("Flushing track calls:", e.length),
    Promise.all([nt.last(rt.ACCOUNT_DETAILS), Mn.last(xn.CLIENT_ID), i.last(c.APP_ID)]).then( ([r,s,a]) => {
        let o, i, c = {
            primarySN: r.socialNetwork,
            primaryZid: r.zid,
            zid: r.zid,
            clientId: s
        };
        if (r.socialNetwork === st.WITH_FRIENDS_INSTANT_GAMES && (c.overrideAppId = a.toString(),
        c.overrideSnid = "22"),
        e.forEach(e => {
            i = e.body,
            o = nn[e.promiseId] || sn,
            delete nn[e.promiseId],
            "multi" === e.eventName.toLocaleLowerCase() || !0 === e.options.noBatch ? (i.primarySN = i.primarySN || c.primarySN,
            i.primaryZid = i.primaryZid || c.primaryZid,
            i.zid = i.zid || c.zid,
            i.clientId = i.clientId || c.clientId,
            Re("POST", "track/log" + e.eventName, {
                body: e.body,
                useToken: r.token
            }).then(o.resolver, o.rejecter)) : (i.primarySN === c.primarySN && delete i.primarySN,
            i.primaryZid === c.primaryZid && delete i.primaryZid,
            i.zid === c.zid && delete i.zid,
            i.clientId === c.clientId && delete i.clientId,
            i.ztrackEvent = e.eventName,
            t.push(i),
            n.push(o))
        }
        ),
        t.length > 0) {
            let e = On(c);
            e.data = t,
            Dn("sending batch:", e.data.length),
            Re("POST", "track/logMulti", {
                body: e,
                useToken: r.token
            }).then(function(e) {
                let t = e.body;
                Array.isArray(t) && t.forEach( (t, r) => {
                    (n[r] || sn).resolver({
                        xhr: e.xhr,
                        body: t
                    })
                }
                )
            }, function(e) {
                n.forEach(t => {
                    t.rejecter(e)
                }
                )
            })
        }
        e.length > 0 && Mn.fire(xn.QUEUE_FLUSHED, e.length)
    }
    )
}
function Ln(e, t) {
    return e.attribute || (e.attribute = ""),
    vn.logCount(e, t)
}
function kn(e, t) {
    return vn.logVisit(e, t)
}
function Fn(e, t) {
    vn.logAssociate(e, t)
}
var Mn = new r
  , xn = {
    CLIENT_ID: "Analytics.clientId",
    QUEUE_FLUSHED: "Analytics.queueFlushed",
    DEBUG: "Analytics.debug"
}
  , jn = "516"
  , Bn = "517"
  , Gn = "518"
  , zn = "519";
function Hn() {
    const e = _e();
    let t;
    switch (e ? e.toUpperCase() : "") {
    case "DESKTOP_WINDOWS":
        t = zn;
        break;
    case "DESKTOP_MAC":
        t = Gn;
        break;
    case "MOBILE_IOS":
        t = jn;
        break;
    case "MOBILE_ANDROID":
        t = Bn
    }
    t && t !== $t && ($t = t,
    Wn(),
    Mn.fire(xn.CLIENT_ID, $t))
}
async function Wn() {
    vn.setClientID($t)
}
function Vn(e, t) {
    !0 === cn[e] && Ln(t)
}
function Kn(e, t) {
    var n = {};
    for (var r in e)
        t.hasOwnProperty(r) && (n[t[r]] = e[r]);
    return n
}
function $n(e) {
    return function(t) {
        var n, r = t, s = _n || 0, a = bt && (Dt() || Ot()) || !1;
        let o = "unknown";
        return "u" === e ? o = "update" : "s" === e && (o = "share"),
        t && "object" == typeof t && ((r = On(t)).data = r.data || {},
        (n = r.data.zynga || {}).source = e,
        delete r.data.zynga,
        s && (n.senderZyngaPlayerId = n.senderZyngaPlayerId || s),
        n.creativeId = n.creativeId || function(e) {
            var t = (new Date).getTime();
            return Cn(e) + ":" + Cn(t)
        }(s),
        !1 !== a && (n.instanceId = +n.instanceId || +a),
        Ln({
            counter: "game_share",
            kingdom: (bn() && ge.getType() || "") + ":" + o,
            phylum: n.creative || "",
            class: (n.creativeId || "").toString(),
            family: (n.creativeType || "").toString(),
            genus: (n.instanceId || "").toString()
        }),
        r.data.__z = Kn(n, Tn)),
        [r]
    }
}
function Yn() {
    var e = bn() && Te()
      , t = e && "object" == typeof e && e.zynga || {}
      , n = {
        channel: t.source || "unknown",
        phylum: t.creative || "",
        family: t.creativeType || "",
        class: t.creativeId || "",
        genus: t.instanceId || "",
        kingdom: ge.getType()
    };
    return t.senderZyngaPlayerId && (n.externalSendId = t.senderZyngaPlayerId),
    n
}
Hn(),
Wn(),
Q("updateAsync", $n("u")),
Q("shareAsync", $n("s")),
ee("getEntryPointData", function(e) {
    var t, n = e;
    if (e && "object" == typeof e) {
        let r = (t = Kn((n = On(e)).__z || {}, fn)).source;
        switch (delete n.__z,
        n._t && n._m && !t.source && (r = t.source || "b",
        t.creativeId = t.creativeId || n._m,
        t.instanceId = t.instanceId || n._i,
        t.creativeType = t.creativeType || n._t || "",
        t.carouselPosition = t.carouselPosition || n._p || ""),
        r) {
        case "b":
            t.source = "bot";
            break;
        case "u":
            t.source = "update";
            break;
        case "s":
            t.source = "share";
            break;
        case "x":
            t.source = "xpromo";
            break;
        default:
            t.source = "unknown"
        }
        n.zynga = t
    }
    return n
});
var Zn = {
    INSTALLS: ln,
    VISITS: dn,
    LOCALE: un,
    DEMOGRAPHICS: hn,
    LOAD_PERF: pn,
    COUNT_SESSION: yn,
    RESOLUTION: In,
    OS: "os",
    PLATFORM: gn,
    FB_CONTEXT: "fbContext",
    GAME_START: "gameStart",
    GAME_END: "gameStart",
    FACEBOOK_ID_ASSOC: An
};
for (var Jn in Zn)
    Zn.hasOwnProperty(Jn) && (cn[Zn[Jn]] = !0);
function Xn(e, t) {
    if (!Zn.hasOwnProperty(e))
        throw new TypeError('"option" is not one of Zynga.Analytics.AUTO_TRACK.*');
    cn[Zn[e]] = t
}
function qn() {
    return vn.currentAppLoadId
}
cn[un] = !1,
X.last(q.INSTANT_INITIALIZED, function() {
    function e() {
        X.getLastFiredValue(q.INSTANT_FB_TOS_ACCEPT) && (ge && ge.getType && ge.getType(),
        ge && ge.getID && ge.getID())
    }
    X.last(q.INSTANT_FB_TOS_ACCEPT).then(e),
    Hn(),
    nt.last(rt.ACCOUNT_MIGRATED).then(e => {
        Fn({
            attribute: "snuid_device_mapping",
            value1: "",
            value2: e.from.socialNetwork,
            value4: e.from.userId
        })
    }
    ),
    nt.last(rt.ACCOUNT_CREATE, function() {
        var e, t;
        !0 === cn[ln] && (e = Yn(),
        vn.logInstall(e, t)),
        !0 === cn[An] && Fn({
            attribute: "snuid_device_mapping",
            value1: "",
            value2: 49,
            value4: ue.getID()
        }),
        X.last(q.INSTANT_GAME_STARTED, () => {
            Ln({
                counter: "fbig_tos_accept"
            })
        }
        )
    }),
    X.last(q.INSTANT_FB_TOS_ACCEPT).then( () => {
        Vn(gn, {
            counter: "discord_platform",
            phylum: _e(),
            class: fe()
        })
    }
    ),
    X.on(q.INSTANT_CONTEXT_ID_CHANGE, e),
    X.last(q.INSTANT_ENTRY_POINT, e => {
        if (!0 === cn[dn]) {
            var t = Yn()
              , n = Te()
              , r = n && n.zynga || {};
            kn(t),
            Ln({
                counter: "game_entry",
                kingdom: `${t.kingdom}:${t.channel}:${e}`,
                phylum: t.phylum,
                class: t.class,
                family: t.family,
                genus: t.genus,
                attribute: t.externalSendId || ""
            }),
            "bot" === r.source ? Ln({
                counter: "bot_message_reciept",
                value: +r.carouselPosition || 0,
                kingdom: r.creativeType || "",
                phylum: "load",
                class: (r.senderZyngaPlayerId || "").toString(),
                genus: r.creativeId || ""
            }) : "xpromo" === r.source && Ln({
                counter: "xpromo_load",
                value: +r.carouselPosition || null,
                kingdom: (r.creativeType || "").toString(),
                phylum: (r.senderGameId || "").toString(),
                class: (r.senderZyngaPlayerId || "").toString(),
                family: (r.timestamp || "").toString()
            })
        }
        var s, a;
        !0 === cn[un] && fe() && (s = {
            language: fe()
        },
        vn.logLanguage(s, a))
    }
    ),
    X.on(q.INSTANT_GAME_REPLAY, function() {
        e(),
        !0 === cn[dn] && kn(Yn())
    }),
    Vn(yn, {
        counter: "session_start",
        phylum: ue.getID(),
        genus: d
    }),
    Vn(pn, {
        counter: "pre_load",
        genus: String(Zt / 1e3)
    }),
    Vn(In, {
        counter: "resolution",
        kingdom: Yt.screen.width + "x" + Yt.screen.height,
        phylum: Yt.innerWidth + "x" + Yt.innerHeight,
        class: "ontouchstart"in Yt ? "touch" : "notouch"
    })
}),
nt.last(rt.ACCOUNT_DETAILS, function(e) {
    _n = e.zid
}),
X.last(q.GAME_GAME_START, function() {
    var e = (new Date).getTime();
    Vn(pn, {
        counter: "pre_load_complete",
        value: e - Zt,
        genus: String(e / 1e3)
    })
}),
X.last(q.INSTANT_FB_TOS_ACCEPT, function() {
    var e, t;
    !0 === cn[hn] && !1 === on && (e = {
        locale: fe(),
        firstName: ue.getName(),
        pictureUrl: ue.getPhoto(),
        age: 0,
        lastName: "",
        userName: "",
        gender: "",
        email: "",
        timezone: ""
    },
    vn.logDemographic(e, t),
    on = !0)
}),
Vn("os", {
    counter: "os",
    kingdom: qt,
    phylum: Qt,
    class: en,
    family: tn,
    genus: Xt
}),
wn().then(e => Ue.getItem(e).then(function(t) {
    const n = t.data[e];
    let r = 0;
    if (n) {
        let e = JSON.parse(n);
        Array.isArray(e) && e.length > 0 && (an = e.concat(an),
        r = e.length)
    }
    return r
})).then(e => {
    Rn = void 0,
    Dn("Restored from disk:", e),
    e > 0 && Un()
}
).catch( () => {
    Rn = void 0
}
),
X.on(q.GAME_AD_STATUS, e => {
    var t = {
        counter: "ad_status_" + e.statusType.toLocaleLowerCase(),
        value: e.time.getTime(),
        kingdom: e.placementId,
        phylum: e.adType,
        class: e.id
    };
    switch (e.statusType) {
    case "FETCH_ERROR":
    case "LOAD_ERROR":
    case "SHOW_ERROR":
        let n = "ZYNGA_UNKNOWN"
          , r = "Zynga Unknown";
        "object" == typeof e.data && (n = e.data.code || n,
        r = e.data.message || r),
        t.family = n,
        t.genus = r
    }
    Ln(t)
}
, !0);
const Qn = class e {
    static init() {
        window.onerror = function(t, n, r, s, a) {
            var o = s ? "\ncolumn: " + s : ""
              , i = a ? "\nerror: " + a : "";
            return e.logError(`Error: ${t}\nurl: ${n}\nline: ${r}${o}${i}`),
            !0
        }
        ,
        console.save = function(t, n) {
            if (t) {
                n || (n = "console.json"),
                "object" == typeof t && (t = JSON.stringify(t, void 0, 4));
                var r = new Blob([t],{
                    type: "text/json"
                })
                  , s = document.createEvent("MouseEvents")
                  , a = document.createElement("a");
                a.download = n,
                a.href = window.URL.createObjectURL(r),
                a.dataset.downloadurl = ["text/json", a.download, a.href].join(":"),
                s.initMouseEvent("click", !0, !1, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null),
                a.dispatchEvent(s)
            } else
                e.logError("Console.save: No data")
        }
        ,
        Promise._setUnhandledRejectionFn ? Promise._setUnhandledRejectionFn(e.unhandledReject) : window.addEventListener("unhandledrejection", function(t) {
            t.preventDefault(),
            e.unhandledReject(t.reason)
        }),
        window.ZyngaCore && window.ZyngaCore.Promise && window.ZyngaCore.Promise._setUnhandledRejectionFn(e.unhandledReject),
        e.system_console_error = console.error,
        console.error = e.logError
    }
    static log(t) {
        var n = t;
        if ("object" == typeof t && (n = JSON.stringify(t, void 0, 4)),
        e.prependTime) {
            let e = new Date;
            n = `[${e.getMinutes()}:${e.getSeconds()}] ${n}`
        }
        e.enabled && console.log(n),
        e.logStrings.push(n)
    }
    static logError(...t) {
        e.system_console_error.apply(console, t);
        for (var n = "", r = 0; r < t.length; r++) {
            var s = t[r];
            if (n += r > 0 ? ", [" + (r - 1) + "] " : "",
            "object" == typeof s)
                try {
                    s instanceof Error ? n += s.stack || s.toString() : null != window.Response && s instanceof Response ? n += `type:${s.type || "n/a"} status:${s.status || "n/a"} url:${s.url || "n/a"}` : n += JSON.stringify(s, void 0, 4)
                } catch (c) {
                    n += s
                }
            else
                n += s
        }
        if (null != this.displayInHTMLElement) {
            var a = this.displayInHTMLElement.innerHTML;
            a = a + '<span style="background-color:darkred;">Error: ' + n + "</span>\n",
            this.displayInHTMLElement.innerHTML = a
        }
        let o = n;
        if (e.prependTime) {
            let e = new Date;
            o = `[${e.getMinutes()}:${e.getSeconds()}] ${o}`
        }
        e.logStrings.push(o);
        r = e.rotatingErrorCache.length;
        for (var i = -1; r--; )
            if (n == e.rotatingErrorCache[r]) {
                i = r;
                break
            }
        -1 == i && (e.logCall("error", {
            message: n
        }, null),
        e.rotatingErrorCacheIndex = (e.rotatingErrorCacheIndex + 1) % e.rotatingErrorCacheLimit,
        e.rotatingErrorCache[e.rotatingErrorCacheIndex] = n,
        Ln({
            counter: "performance",
            kingdom: "error",
            genus: n
        }))
    }
    static downloadLog(t) {
        void 0 === t ? t = "consoleLog.txt" : -1 === t.indexOf(".txt") && (t += ".txt"),
        console.save(e.logStrings, t)
    }
    static logCall(t, n, r) {
        r = r || {},
        null != e.commonSplunkIdentifier && null == (n = n || {}).csid && (n.csid = e.commonSplunkIdentifier),
        Promise.all([i.last(c.APP_ID), nt.last(rt.ACCOUNT_DETAILS)]).then(function(e) {
            var s = e[0]
              , a = e[1];
            return r.useToken = a.token,
            r.body = n,
            Re("POST", "/log/v1/app/" + s + "/level/" + t, r)
        }).catch(function(e) {})
    }
    static unhandledReject(t) {
        t = t || "unknown_rejection",
        e.logError(t)
    }
}
;
Qn.logStrings = [],
Qn.enabled = !0,
Qn.displayInHTMLElement = void 0,
Qn.commonSplunkIdentifier = void 0,
Qn.prependTime = !0,
Qn.rotatingErrorCache = [],
Qn.rotatingErrorCacheLimit = 5,
Qn.rotatingErrorCacheIndex = -1;
let er = Qn;
const tr = "z_compliance_last_tos_accept";
let nr, rr, sr;
const ar = new r
  , or = "Compliance.Initialized";
class ir extends Error {
    constructor(e, t, n) {
        super(e + (t ? "> " + JSON.stringify(t) : "")),
        this.errorData = t,
        this.exception = n
    }
}
const cr = {
    tosUpdateTimestamp: 0,
    gdprDisabled: !1,
    termsOfServiceUrl: "https://www.zynga.com/{0}legal/terms-of-service",
    privacyPolicyUrl: "https://www.zynga.com/{0}privacy/policy",
    supportUrl: "https://privacy.zynga.com/support",
    portalUrl: "https://privacy.zynga.com/portal",
    portalLinkClickable: !1
};
let lr, dr, ur = cr;
function hr() {
    return sr ? Promise.resolve(sr) : tt("POST", `compliance/v1/apps/${nr}/players/${rr.playerId}/pin`, {}).then(e => {
        if (1 === e.body.status_code)
            throw new ir("Encountered error while retrieving compliance PIN",e.body.error_data);
        return sr = e.body.data.pin,
        sr
    }
    )
}
function pr(e) {
    return `${ur.portalUrl}/#/app/${nr}/player/${rr.playerId}?playerPin=${e}`
}
function yr() {
    const e = "gdpr_request_status.status";
    return tt("POST", "userdata/getUserAttributesV2", {
        zids: [rr.playerId],
        appIds: [nr],
        userAttrs: [e],
        format: "raw"
    }).then(t => {
        if (Array.isArray(t.body))
            return "";
        try {
            return t.body[rr.playerId.toString()][nr.toString()][e]
        } catch (n) {
            throw new ir("Failed to parse GDPR status json",t.body,n)
        }
    }
    )
}
function Ir(e) {
    Ln({
        counter: "TOS",
        value: 1,
        kingdom: e,
        phylum: ur.tosUpdateTimestamp.toString()
    })
}
function gr(e, n) {
    return Ee = !0,
    i.last(c.CONFIG).then(r => {
        return e.environment = e.environment || r.environment || "production",
        (s = e.environment,
        a = r.appId,
        ur ? Promise.resolve(ur) : new Promise(e => {
            if ("undefined" != typeof ZyngaStaticConfig)
                return ZyngaStaticConfig;
            let n = document.createElement("script");
            n.src = `//d3syox2yxediw0.cloudfront.net/static-config/${s}/config.js`,
            n.onload = function() {
                let n = t(cr, ZyngaStaticConfig);
                n.appIdOverrides && n.appIdOverrides[a] && t(n, n.appIdOverrides[a]),
                n = Object.freeze(n),
                e(n)
            }
            ,
            document.head.appendChild(n)
        }
        ).then(e => (ur = e,
        e))).then(e => X.last(q.INSTANT_GAME_STARTED).then( () => function(e, t) {
            if (J == C.FB_INSTANT)
                return window.FBInstant.player.getDataAsync([tr]).then(n => {
                    let r = n && n[tr] || -1;
                    r >= e.tosUpdateTimestamp ? Promise.resolve() : t(-1 === r)
                }
                );
            if (J == C.DC_INSTANT)
                return Ue.getItem(tr).then(n => {
                    let r = Number(n.error ? -1 : n.data[tr] || -1);
                    r >= e.tosUpdateTimestamp ? Promise.resolve() : (t(-1 === r),
                    Ir("view"))
                }
                );
            if (J == C.SC_INSTANT)
                return Ue.getItem(tr).then(n => {
                    let r = Number(n.error ? -1 : n.data[tr] || -1);
                    r >= e.tosUpdateTimestamp ? Promise.resolve() : (t(-1 === r),
                    Ir("view"))
                }
                )
        }(e, n).then( () => (X.fire(q.INSTANT_FB_TOS_ACCEPT, !0),
        e.gdprDisabled ? (er.log("GDPR is disabled"),
        {
            gdprDisabled: !0,
            gdprStatus: "",
            gdprBlocked: !1
        }) : Promise.all([i.last(c.APP_ID), nt.last(rt.ACCOUNT_DETAILS)]).then(e => {
            nr = e[0],
            rr = e[1]
        }
        ).then(yr).then(e => function(e) {
            return {
                gdprDisabled: !1,
                gdprStatus: e,
                gdprBlocked: "" !== e && "none" !== e
            }
        }(e))))));
        var s, a
    }
    ).then(e => (ar.fire(or, e),
    e))
}
function Ar(e) {
    J == C.FB_INSTANT && ue.setDataAsync({
        [tr]: e
    }),
    J == C.DC_INSTANT && Ue.setItem(tr, e.toString()),
    J == C.SC_INSTANT && Ue.setItem(tr, e.toString())
}
function _r() {
    Ar(Math.floor(Date.now() / 1e3)),
    Ir("click")
}
function fr() {
    Ar(-1)
}
function Tr() {
    Ar(-100)
}
new r;
class mr extends Error {
    constructor(e, t, n) {
        super(e + (t ? "> " + JSON.stringify(t) : "")),
        this.errorData = t,
        this.exception = n
    }
}
function Sr() {
    return Promise.all([i.last(c.APP_ID), nt.last(rt.ACCOUNT_DETAILS)]).then(e => {
        lr = e[0],
        dr = e[1]
    }
    )
}
function Nr(e, t, n) {
    return tt(e, t, n)
}
function Er(e) {
    if (0 === e.body.status_code)
        return e.body.data;
    throw new mr("Leaderboard service error",e.body.error_data)
}
function Pr(e, t={}) {
    return Nr("GET", `leaderboards/v2/app/${lr}/leaderboard/${e}`, {
        ...t
    }).then(e => Er(e))
}
function vr(e, t={}) {
    return Nr("GET", `leaderboards/v2/app/${lr}/leaderboard/${e}/id/${dr.playerId}`, {
        ...t
    }).then(t => {
        if (1 === t.body.status_code) {
            const n = t.body.error_data;
            if (n) {
                const t = n[e];
                if (t) {
                    const e = t[dr.playerId.toString()];
                    if (303 === e?.code)
                        return
                }
            }
        }
        return Er(t)
    }
    )
}
function Dr(e, t, n={}) {
    window.lr = lr;
    window.dr = dr;
    return Nr("PUT", `leaderboards/v2/app/${lr}/leaderboard/${e}/id/${dr.playerId}`, {
        score: t,
        ...n
    }).then(e => {
        Er(e)
    }
    )
}
var Or, Cr = new r, br = "production", wr = "staging", Rr = "development", Ur = {};
function Lr(e) {
    switch (e) {
    case br:
    case wr:
    case Rr:
        Or = e;
        break;
    default:
        throw Error("Invalid eos environment: " + e)
    }
}
function kr(e, t) {
    var n;
    "object" == typeof e && e.length || (e = [e]);
    for (var r = [], s = 0, a = e.length; s < a; s++) {
        var o = e[s];
        Ur[o] || r.push(o)
    }
    if (r.length)
        return n = r.map(e => ({
            experiment: e
        })),
        t = t || {},
        new Promise( (r, s) => {
            var a = nt.last(rt.ACCOUNT_DETAILS)
              , o = i.last(c.APP_ID)
              , l = Mn.last(xn.CLIENT_ID);
            Promise.all([a, o, l]).then(function(a) {
                var o = a[0] || {}
                  , l = a[1]
                  , d = a[2]
                  , u = i.getLastFiredValue(c.CONFIG) || {};
                Or = Or || u.environment || "production",
                Re("POST", "/optimize/v3/assignments", {
                    useToken: o.token,
                    body: {
                        appId: l,
                        clientId: d,
                        zid: o.zid,
                        environment: Or,
                        assignments: n,
                        attributes: t
                    }
                }).then(t => {
                    var n, a, o, i, c, l = t.body || {}, d = l && l.data, u = {}, h = d && d.length || 0;
                    if (200 === t.xhr.status) {
                        for (var p = 0, y = e.length; p < y; p++)
                            a = e[p],
                            Ur[a] && (u[a] = Ur[a]);
                        for (c = 0; c < h; c++) {
                            if (a = (n = d[c]).experiment,
                            !Ur[a] && (n.error || (u[a] = n),
                            n.variables))
                                for (o in n.variables)
                                    if (n.variables.hasOwnProperty(o) && "string" == typeof (i = n.variables[o]) && (0 === i.indexOf("{") || 0 === i.indexOf("[")))
                                        try {
                                            n.variables[o] = JSON.parse(i)
                                        } catch (I) {}
                            Cr.fire(a, n)
                        }
                        r(u)
                    } else
                        s({
                            error: new Error("Assignmen call failed"),
                            xhr: t.xhr
                        })
                }
                , s)
            })
        }
        );
    n = {};
    for (s = 0,
    a = e.length; s < a; s++) {
        o = e[s];
        n[o] = Ur[o],
        Cr.fire(o, n[o])
    }
    return Promise.resolve(n)
}
export {gr as A, Sr as B, Cr as C, er as D, i as E, kr as F, we as G, t as O, Ue as Z, nt as a, c as b, rt as c, Re as d, be as e, fr as f, Tr as g, hr as h, pr as i, Pr as j, vr as k, qn as l, Ln as m, Nn as n, l as o, et as p, Mn as q, _r as r, Dr as s, xn as t, Xn as u, Ie as v, ae as w, Lr as x, X as y, q as z};
