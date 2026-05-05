import {U as e, E as t} from "./game-Dsh5aqkV.js";
import "./ZyngaOptimize-B12jz9lR.js";
class n {
    baseUrl;
    constructor(e) {
        this.baseUrl = e
    }
    async httpGet(e, t) {
        return this.xmlHttpRequest("GET", e, t)
    }
    async httpPost(e, t) {
        return this.xmlHttpRequest("POST", e, t)
    }
    async xmlHttpRequest(e, t, n={}) {
        let r = this.baseUrl + t;
        if (n.parameters) {
            r += "?" + new URLSearchParams(n.parameters).toString()
        }
        const a = new XMLHttpRequest;
        if (a.open(e, r),
        n.headers)
            for (const [i,s] of Object.entries(n.headers))
                a.setRequestHeader(i, s);
        return new Promise( (e, t) => {
            a.onload = () => {
                if (a.status >= 200 && a.status < 400) {
                    const t = a.responseText ? JSON.parse(a.responseText) : null;
                    console.trace(`HTTP ${a.status}`, t),
                    e(t)
                } else
                    t(`HTTP ${a.status}: ${a.responseText}`)
            }
            ,
            a.onabort = () => t("HTTP 444: abort"),
            a.onerror = () => t("HTTP 499: error"),
            a.ontimeout = () => t("HTTP 408: timeout"),
            a.send(n.body)
        }
        )
    }
}
class r extends n {
    appLoadId;
    constructor(e, t) {
        super(e),
        this.appLoadId = t
    }
}
class a extends r {
    constructor(e, t) {
        super(e, t)
    }
    async completeDailyPuzzle(t=0) {
        const {id: n, username: r} = window.discordSDK.getUser()
          , a = e + t
          , i = new Date
          , s = new Date(i.getFullYear(),i.getMonth(),i.getDate())
          , o = i.getTime() - s.getTime()
          , l = Math.floor(o / 1e3);
        return this.httpPost("/v1/complete", {
            headers: {
                "X-App-Load-Id": this.appLoadId,
                "X-Discord-User-ID": n,
                "X-Discord-Username": r
            },
            parameters: {
                date: a.toString(),
                time: l.toString()
            }
        })
    }
    async getDailyPuzzle(t, n=0) {
        const {id: r, username: a} = window.discordSDK.getUser()
          , i = e + n;
        return (await this.httpGet("/v1/puzzle", {
            headers: {
                "X-App-Load-Id": this.appLoadId,
                "X-Discord-User-ID": r,
                "X-Discord-Username": a
            },
            parameters: {
                date: i.toString(),
                difficulty: t
            }
        })).puzzle
    }
    async getInteraction() {
        const {id: e, username: t} = window.discordSDK.getUser();
        return await this.httpGet("/v1/interaction", {
            headers: {
                "X-App-Load-Id": this.appLoadId,
                "X-Discord-User-ID": e,
                "X-Discord-Username": t
            },
            parameters: {}
        })
    }
    async share(e) {
        await this.httpGet("/v1/share", {
            headers: {
                "X-App-Load-Id": this.appLoadId
            },
            parameters: {
                completion: e.completionTime,
                serverID: e.context.id,
                serverType: e.context.type.toString(),
                userName: e.userName
            }
        })
    }
    async getChannelInfo(e) {
        const {id: t, username: n} = window.discordSDK.getUser()
          , r = await this.httpGet("/v1/channel", {
            headers: {
                "X-App-Load-Id": this.appLoadId,
                "X-Discord-User-ID": t,
                "X-Discord-Username": n
            },
            parameters: {
                channel: e
            }
        });
        return {
            streak: r.s,
            streakDate: r.sd
        }
    }
    async updateChannelInfo(e, t) {
        const {id: n, username: r} = window.discordSDK.getUser()
          , a = await this.httpPost("/v1/channel", {
            headers: {
                "X-App-Load-Id": this.appLoadId,
                "X-Discord-User-ID": n,
                "X-Discord-Username": r
            },
            parameters: {
                channel: e,
                date: t.toString()
            }
        });
        return {
            streak: a.s,
            streakDate: a.sd
        }
    }
}
var i = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
function s(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var o, l = {
    exports: {}
};
var u, c, d, p = (o || (o = 1,
function(e) {
    var t = Object.prototype.hasOwnProperty
      , n = "~";
    function r() {}
    function a(e, t, n) {
        this.fn = e,
        this.context = t,
        this.once = n || !1
    }
    function i(e, t, r, i, s) {
        if ("function" != typeof r)
            throw new TypeError("The listener must be a function");
        var o = new a(r,i || e,s)
          , l = n ? n + t : t;
        return e._events[l] ? e._events[l].fn ? e._events[l] = [e._events[l], o] : e._events[l].push(o) : (e._events[l] = o,
        e._eventsCount++),
        e
    }
    function s(e, t) {
        0 === --e._eventsCount ? e._events = new r : delete e._events[t]
    }
    function o() {
        this._events = new r,
        this._eventsCount = 0
    }
    Object.create && (r.prototype = Object.create(null),
    (new r).__proto__ || (n = !1)),
    o.prototype.eventNames = function() {
        var e, r, a = [];
        if (0 === this._eventsCount)
            return a;
        for (r in e = this._events)
            t.call(e, r) && a.push(n ? r.slice(1) : r);
        return Object.getOwnPropertySymbols ? a.concat(Object.getOwnPropertySymbols(e)) : a
    }
    ,
    o.prototype.listeners = function(e) {
        var t = n ? n + e : e
          , r = this._events[t];
        if (!r)
            return [];
        if (r.fn)
            return [r.fn];
        for (var a = 0, i = r.length, s = new Array(i); a < i; a++)
            s[a] = r[a].fn;
        return s
    }
    ,
    o.prototype.listenerCount = function(e) {
        var t = n ? n + e : e
          , r = this._events[t];
        return r ? r.fn ? 1 : r.length : 0
    }
    ,
    o.prototype.emit = function(e, t, r, a, i, s) {
        var o = n ? n + e : e;
        if (!this._events[o])
            return !1;
        var l, u, c = this._events[o], d = arguments.length;
        if (c.fn) {
            switch (c.once && this.removeListener(e, c.fn, void 0, !0),
            d) {
            case 1:
                return c.fn.call(c.context),
                !0;
            case 2:
                return c.fn.call(c.context, t),
                !0;
            case 3:
                return c.fn.call(c.context, t, r),
                !0;
            case 4:
                return c.fn.call(c.context, t, r, a),
                !0;
            case 5:
                return c.fn.call(c.context, t, r, a, i),
                !0;
            case 6:
                return c.fn.call(c.context, t, r, a, i, s),
                !0
            }
            for (u = 1,
            l = new Array(d - 1); u < d; u++)
                l[u - 1] = arguments[u];
            c.fn.apply(c.context, l)
        } else {
            var p, h = c.length;
            for (u = 0; u < h; u++)
                switch (c[u].once && this.removeListener(e, c[u].fn, void 0, !0),
                d) {
                case 1:
                    c[u].fn.call(c[u].context);
                    break;
                case 2:
                    c[u].fn.call(c[u].context, t);
                    break;
                case 3:
                    c[u].fn.call(c[u].context, t, r);
                    break;
                case 4:
                    c[u].fn.call(c[u].context, t, r, a);
                    break;
                default:
                    if (!l)
                        for (p = 1,
                        l = new Array(d - 1); p < d; p++)
                            l[p - 1] = arguments[p];
                    c[u].fn.apply(c[u].context, l)
                }
        }
        return !0
    }
    ,
    o.prototype.on = function(e, t, n) {
        return i(this, e, t, n, !1)
    }
    ,
    o.prototype.once = function(e, t, n) {
        return i(this, e, t, n, !0)
    }
    ,
    o.prototype.removeListener = function(e, t, r, a) {
        var i = n ? n + e : e;
        if (!this._events[i])
            return this;
        if (!t)
            return s(this, i),
            this;
        var o = this._events[i];
        if (o.fn)
            o.fn !== t || a && !o.once || r && o.context !== r || s(this, i);
        else {
            for (var l = 0, u = [], c = o.length; l < c; l++)
                (o[l].fn !== t || a && !o[l].once || r && o[l].context !== r) && u.push(o[l]);
            u.length ? this._events[i] = 1 === u.length ? u[0] : u : s(this, i)
        }
        return this
    }
    ,
    o.prototype.removeAllListeners = function(e) {
        var t;
        return e ? (t = n ? n + e : e,
        this._events[t] && s(this, t)) : (this._events = new r,
        this._eventsCount = 0),
        this
    }
    ,
    o.prototype.off = o.prototype.removeListener,
    o.prototype.addListener = o.prototype.on,
    o.prefixed = n,
    o.EventEmitter = o,
    e.exports = o
}(l)),
l.exports), h = s(p);
(c = u || (u = {})).assertEqual = e => e,
c.assertIs = function(e) {}
,
c.assertNever = function(e) {
    throw new Error
}
,
c.arrayToEnum = e => {
    const t = {};
    for (const n of e)
        t[n] = n;
    return t
}
,
c.getValidEnumValues = e => {
    const t = c.objectKeys(e).filter(t => "number" != typeof e[e[t]])
      , n = {};
    for (const r of t)
        n[r] = e[r];
    return c.objectValues(n)
}
,
c.objectValues = e => c.objectKeys(e).map(function(t) {
    return e[t]
}),
c.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
    const t = [];
    for (const n in e)
        Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
    return t
}
,
c.find = (e, t) => {
    for (const n of e)
        if (t(n))
            return n
}
,
c.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && isFinite(e) && Math.floor(e) === e,
c.joinValues = function(e, t=" | ") {
    return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t)
}
,
c.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t,
(d || (d = {})).mergeShapes = (e, t) => ({
    ...e,
    ...t
});
const f = u.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"])
  , m = e => {
    switch (typeof e) {
    case "undefined":
        return f.undefined;
    case "string":
        return f.string;
    case "number":
        return isNaN(e) ? f.nan : f.number;
    case "boolean":
        return f.boolean;
    case "function":
        return f.function;
    case "bigint":
        return f.bigint;
    case "symbol":
        return f.symbol;
    case "object":
        return Array.isArray(e) ? f.array : null === e ? f.null : e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch ? f.promise : "undefined" != typeof Map && e instanceof Map ? f.map : "undefined" != typeof Set && e instanceof Set ? f.set : "undefined" != typeof Date && e instanceof Date ? f.date : f.object;
    default:
        return f.unknown
    }
}
  , _ = u.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
class g extends Error {
    constructor(e) {
        super(),
        this.issues = [],
        this.addIssue = e => {
            this.issues = [...this.issues, e]
        }
        ,
        this.addIssues = (e=[]) => {
            this.issues = [...this.issues, ...e]
        }
        ;
        const t = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t,
        this.name = "ZodError",
        this.issues = e
    }
    get errors() {
        return this.issues
    }
    format(e) {
        const t = e || function(e) {
            return e.message
        }
          , n = {
            _errors: []
        }
          , r = e => {
            for (const a of e.issues)
                if ("invalid_union" === a.code)
                    a.unionErrors.map(r);
                else if ("invalid_return_type" === a.code)
                    r(a.returnTypeError);
                else if ("invalid_arguments" === a.code)
                    r(a.argumentsError);
                else if (0 === a.path.length)
                    n._errors.push(t(a));
                else {
                    let e = n
                      , r = 0;
                    for (; r < a.path.length; ) {
                        const n = a.path[r];
                        r === a.path.length - 1 ? (e[n] = e[n] || {
                            _errors: []
                        },
                        e[n]._errors.push(t(a))) : e[n] = e[n] || {
                            _errors: []
                        },
                        e = e[n],
                        r++
                    }
                }
        }
        ;
        return r(this),
        n
    }
    static assert(e) {
        if (!(e instanceof g))
            throw new Error(`Not a ZodError: ${e}`)
    }
    toString() {
        return this.message
    }
    get message() {
        return JSON.stringify(this.issues, u.jsonStringifyReplacer, 2)
    }
    get isEmpty() {
        return 0 === this.issues.length
    }
    flatten(e=e => e.message) {
        const t = {}
          , n = [];
        for (const r of this.issues)
            r.path.length > 0 ? (t[r.path[0]] = t[r.path[0]] || [],
            t[r.path[0]].push(e(r))) : n.push(e(r));
        return {
            formErrors: n,
            fieldErrors: t
        }
    }
    get formErrors() {
        return this.flatten()
    }
}
g.create = e => new g(e);
const v = (e, t) => {
    let n;
    switch (e.code) {
    case _.invalid_type:
        n = e.received === f.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
        break;
    case _.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, u.jsonStringifyReplacer)}`;
        break;
    case _.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${u.joinValues(e.keys, ", ")}`;
        break;
    case _.invalid_union:
        n = "Invalid input";
        break;
    case _.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${u.joinValues(e.options)}`;
        break;
    case _.invalid_enum_value:
        n = `Invalid enum value. Expected ${u.joinValues(e.options)}, received '${e.received}'`;
        break;
    case _.invalid_arguments:
        n = "Invalid function arguments";
        break;
    case _.invalid_return_type:
        n = "Invalid function return type";
        break;
    case _.invalid_date:
        n = "Invalid date";
        break;
    case _.invalid_string:
        "object" == typeof e.validation ? "includes"in e.validation ? (n = `Invalid input: must include "${e.validation.includes}"`,
        "number" == typeof e.validation.position && (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith"in e.validation ? n = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith"in e.validation ? n = `Invalid input: must end with "${e.validation.endsWith}"` : u.assertNever(e.validation) : n = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
        break;
    case _.too_small:
        n = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
        break;
    case _.too_big:
        n = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
        break;
    case _.custom:
        n = "Invalid input";
        break;
    case _.invalid_intersection_types:
        n = "Intersection results could not be merged";
        break;
    case _.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
    case _.not_finite:
        n = "Number must be finite";
        break;
    default:
        n = t.defaultError,
        u.assertNever(e)
    }
    return {
        message: n
    }
}
;
let y = v;
function E() {
    return y
}
const T = e => {
    const {data: t, path: n, errorMaps: r, issueData: a} = e
      , i = [...n, ...a.path || []]
      , s = {
        ...a,
        path: i
    };
    if (void 0 !== a.message)
        return {
            ...a,
            path: i,
            message: a.message
        };
    let o = "";
    const l = r.filter(e => !!e).slice().reverse();
    for (const u of l)
        o = u(s, {
            data: t,
            defaultError: o
        }).message;
    return {
        ...a,
        path: i,
        message: o
    }
}
;
function b(e, t) {
    const n = E()
      , r = T({
        issueData: t,
        data: e.data,
        path: e.path,
        errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === v ? void 0 : v].filter(e => !!e)
    });
    e.common.issues.push(r)
}
class S {
    constructor() {
        this.value = "valid"
    }
    dirty() {
        "valid" === this.value && (this.value = "dirty")
    }
    abort() {
        "aborted" !== this.value && (this.value = "aborted")
    }
    static mergeArray(e, t) {
        const n = [];
        for (const r of t) {
            if ("aborted" === r.status)
                return I;
            "dirty" === r.status && e.dirty(),
            n.push(r.value)
        }
        return {
            status: e.value,
            value: n
        }
    }
    static async mergeObjectAsync(e, t) {
        const n = [];
        for (const r of t) {
            const e = await r.key
              , t = await r.value;
            n.push({
                key: e,
                value: t
            })
        }
        return S.mergeObjectSync(e, n)
    }
    static mergeObjectSync(e, t) {
        const n = {};
        for (const r of t) {
            const {key: t, value: a} = r;
            if ("aborted" === t.status)
                return I;
            if ("aborted" === a.status)
                return I;
            "dirty" === t.status && e.dirty(),
            "dirty" === a.status && e.dirty(),
            "__proto__" === t.value || void 0 === a.value && !r.alwaysSet || (n[t.value] = a.value)
        }
        return {
            status: e.value,
            value: n
        }
    }
}
const I = Object.freeze({
    status: "aborted"
})
  , A = e => ({
    status: "dirty",
    value: e
})
  , N = e => ({
    status: "valid",
    value: e
})
  , w = e => "aborted" === e.status
  , O = e => "dirty" === e.status
  , R = e => "valid" === e.status
  , D = e => "undefined" != typeof Promise && e instanceof Promise;
function C(e, t, n, r) {
    if ("function" == typeof t || !t.has(e))
        throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return t.get(e)
}
function k(e, t, n, r, a) {
    if ("function" == typeof t || !t.has(e))
        throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return t.set(e, n),
    n
}
var L, U, x, M;
"function" == typeof SuppressedError && SuppressedError,
(U = L || (L = {})).errToObj = e => "string" == typeof e ? {
    message: e
} : e || {},
U.toString = e => "string" == typeof e ? e : null == e ? void 0 : e.message;
class P {
    constructor(e, t, n, r) {
        this._cachedPath = [],
        this.parent = e,
        this.data = t,
        this._path = n,
        this._key = r
    }
    get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
    }
}
const j = (e, t) => {
    if (R(t))
        return {
            success: !0,
            data: t.value
        };
    if (!e.common.issues.length)
        throw new Error("Validation failed but no issues detected.");
    return {
        success: !1,
        get error() {
            if (this._error)
                return this._error;
            const t = new g(e.common.issues);
            return this._error = t,
            this._error
        }
    }
}
;
function G(e) {
    if (!e)
        return {};
    const {errorMap: t, invalid_type_error: n, required_error: r, description: a} = e;
    if (t && (n || r))
        throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
    if (t)
        return {
            errorMap: t,
            description: a
        };
    return {
        errorMap: (t, a) => {
            var i, s;
            const {message: o} = e;
            return "invalid_enum_value" === t.code ? {
                message: null != o ? o : a.defaultError
            } : void 0 === a.data ? {
                message: null !== (i = null != o ? o : r) && void 0 !== i ? i : a.defaultError
            } : "invalid_type" !== t.code ? {
                message: a.defaultError
            } : {
                message: null !== (s = null != o ? o : n) && void 0 !== s ? s : a.defaultError
            }
        }
        ,
        description: a
    }
}
class Z {
    constructor(e) {
        this.spa = this.safeParseAsync,
        this._def = e,
        this.parse = this.parse.bind(this),
        this.safeParse = this.safeParse.bind(this),
        this.parseAsync = this.parseAsync.bind(this),
        this.safeParseAsync = this.safeParseAsync.bind(this),
        this.spa = this.spa.bind(this),
        this.refine = this.refine.bind(this),
        this.refinement = this.refinement.bind(this),
        this.superRefine = this.superRefine.bind(this),
        this.optional = this.optional.bind(this),
        this.nullable = this.nullable.bind(this),
        this.nullish = this.nullish.bind(this),
        this.array = this.array.bind(this),
        this.promise = this.promise.bind(this),
        this.or = this.or.bind(this),
        this.and = this.and.bind(this),
        this.transform = this.transform.bind(this),
        this.brand = this.brand.bind(this),
        this.default = this.default.bind(this),
        this.catch = this.catch.bind(this),
        this.describe = this.describe.bind(this),
        this.pipe = this.pipe.bind(this),
        this.readonly = this.readonly.bind(this),
        this.isNullable = this.isNullable.bind(this),
        this.isOptional = this.isOptional.bind(this)
    }
    get description() {
        return this._def.description
    }
    _getType(e) {
        return m(e.data)
    }
    _getOrReturnCtx(e, t) {
        return t || {
            common: e.parent.common,
            data: e.data,
            parsedType: m(e.data),
            schemaErrorMap: this._def.errorMap,
            path: e.path,
            parent: e.parent
        }
    }
    _processInputParams(e) {
        return {
            status: new S,
            ctx: {
                common: e.parent.common,
                data: e.data,
                parsedType: m(e.data),
                schemaErrorMap: this._def.errorMap,
                path: e.path,
                parent: e.parent
            }
        }
    }
    _parseSync(e) {
        const t = this._parse(e);
        if (D(t))
            throw new Error("Synchronous parse encountered promise.");
        return t
    }
    _parseAsync(e) {
        const t = this._parse(e);
        return Promise.resolve(t)
    }
    parse(e, t) {
        const n = this.safeParse(e, t);
        if (n.success)
            return n.data;
        throw n.error
    }
    safeParse(e, t) {
        var n;
        const r = {
            common: {
                issues: [],
                async: null !== (n = null == t ? void 0 : t.async) && void 0 !== n && n,
                contextualErrorMap: null == t ? void 0 : t.errorMap
            },
            path: (null == t ? void 0 : t.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: m(e)
        }
          , a = this._parseSync({
            data: e,
            path: r.path,
            parent: r
        });
        return j(r, a)
    }
    async parseAsync(e, t) {
        const n = await this.safeParseAsync(e, t);
        if (n.success)
            return n.data;
        throw n.error
    }
    async safeParseAsync(e, t) {
        const n = {
            common: {
                issues: [],
                contextualErrorMap: null == t ? void 0 : t.errorMap,
                async: !0
            },
            path: (null == t ? void 0 : t.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: m(e)
        }
          , r = this._parse({
            data: e,
            path: n.path,
            parent: n
        })
          , a = await (D(r) ? r : Promise.resolve(r));
        return j(n, a)
    }
    refine(e, t) {
        const n = e => "string" == typeof t || void 0 === t ? {
            message: t
        } : "function" == typeof t ? t(e) : t;
        return this._refinement( (t, r) => {
            const a = e(t)
              , i = () => r.addIssue({
                code: _.custom,
                ...n(t)
            });
            return "undefined" != typeof Promise && a instanceof Promise ? a.then(e => !!e || (i(),
            !1)) : !!a || (i(),
            !1)
        }
        )
    }
    refinement(e, t) {
        return this._refinement( (n, r) => !!e(n) || (r.addIssue("function" == typeof t ? t(n, r) : t),
        !1))
    }
    _refinement(e) {
        return new Me({
            schema: this,
            typeName: ze.ZodEffects,
            effect: {
                type: "refinement",
                refinement: e
            }
        })
    }
    superRefine(e) {
        return this._refinement(e)
    }
    optional() {
        return Pe.create(this, this._def)
    }
    nullable() {
        return je.create(this, this._def)
    }
    nullish() {
        return this.nullable().optional()
    }
    array() {
        return ge.create(this, this._def)
    }
    promise() {
        return xe.create(this, this._def)
    }
    or(e) {
        return Ee.create([this, e], this._def)
    }
    and(e) {
        return Ie.create(this, e, this._def)
    }
    transform(e) {
        return new Me({
            ...G(this._def),
            schema: this,
            typeName: ze.ZodEffects,
            effect: {
                type: "transform",
                transform: e
            }
        })
    }
    default(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Ge({
            ...G(this._def),
            innerType: this,
            defaultValue: t,
            typeName: ze.ZodDefault
        })
    }
    brand() {
        return new Ve({
            typeName: ze.ZodBranded,
            type: this,
            ...G(this._def)
        })
    }
    catch(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Ze({
            ...G(this._def),
            innerType: this,
            catchValue: t,
            typeName: ze.ZodCatch
        })
    }
    describe(e) {
        return new (0,
        this.constructor)({
            ...this._def,
            description: e
        })
    }
    pipe(e) {
        return $e.create(this, e)
    }
    readonly() {
        return Fe.create(this)
    }
    isOptional() {
        return this.safeParse(void 0).success
    }
    isNullable() {
        return this.safeParse(null).success
    }
}
const B = /^c[^\s-]{8,}$/i
  , H = /^[0-9a-z]+$/
  , V = /^[0-9A-HJKMNP-TV-Z]{26}$/
  , $ = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i
  , F = /^[a-z0-9_-]{21}$/i
  , K = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/
  , q = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
let z;
const Y = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/
  , W = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/
  , X = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/
  , J = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))"
  , Q = new RegExp(`^${J}$`);
function ee(e) {
    let t = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
    return e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`),
    t
}
function te(e) {
    return new RegExp(`^${ee(e)}$`)
}
function ne(e) {
    let t = `${J}T${ee(e)}`;
    const n = [];
    return n.push(e.local ? "Z?" : "Z"),
    e.offset && n.push("([+-]\\d{2}:?\\d{2})"),
    t = `${t}(${n.join("|")})`,
    new RegExp(`^${t}$`)
}
function re(e, t) {
    return !("v4" !== t && t || !Y.test(e)) || !("v6" !== t && t || !W.test(e))
}
class ae extends Z {
    _parse(e) {
        this._def.coerce && (e.data = String(e.data));
        if (this._getType(e) !== f.string) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.string,
                received: t.parsedType
            }),
            I
        }
        const t = new S;
        let n;
        for (const a of this._def.checks)
            if ("min" === a.kind)
                e.data.length < a.value && (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.too_small,
                    minimum: a.value,
                    type: "string",
                    inclusive: !0,
                    exact: !1,
                    message: a.message
                }),
                t.dirty());
            else if ("max" === a.kind)
                e.data.length > a.value && (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.too_big,
                    maximum: a.value,
                    type: "string",
                    inclusive: !0,
                    exact: !1,
                    message: a.message
                }),
                t.dirty());
            else if ("length" === a.kind) {
                const r = e.data.length > a.value
                  , i = e.data.length < a.value;
                (r || i) && (n = this._getOrReturnCtx(e, n),
                r ? b(n, {
                    code: _.too_big,
                    maximum: a.value,
                    type: "string",
                    inclusive: !0,
                    exact: !0,
                    message: a.message
                }) : i && b(n, {
                    code: _.too_small,
                    minimum: a.value,
                    type: "string",
                    inclusive: !0,
                    exact: !0,
                    message: a.message
                }),
                t.dirty())
            } else if ("email" === a.kind)
                q.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "email",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("emoji" === a.kind)
                z || (z = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$","u")),
                z.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "emoji",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("uuid" === a.kind)
                $.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "uuid",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("nanoid" === a.kind)
                F.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "nanoid",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("cuid" === a.kind)
                B.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "cuid",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("cuid2" === a.kind)
                H.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "cuid2",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("ulid" === a.kind)
                V.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "ulid",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty());
            else if ("url" === a.kind)
                try {
                    new URL(e.data)
                } catch (r) {
                    n = this._getOrReturnCtx(e, n),
                    b(n, {
                        validation: "url",
                        code: _.invalid_string,
                        message: a.message
                    }),
                    t.dirty()
                }
            else if ("regex" === a.kind) {
                a.regex.lastIndex = 0;
                a.regex.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "regex",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty())
            } else if ("trim" === a.kind)
                e.data = e.data.trim();
            else if ("includes" === a.kind)
                e.data.includes(a.value, a.position) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: {
                        includes: a.value,
                        position: a.position
                    },
                    message: a.message
                }),
                t.dirty());
            else if ("toLowerCase" === a.kind)
                e.data = e.data.toLowerCase();
            else if ("toUpperCase" === a.kind)
                e.data = e.data.toUpperCase();
            else if ("startsWith" === a.kind)
                e.data.startsWith(a.value) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: {
                        startsWith: a.value
                    },
                    message: a.message
                }),
                t.dirty());
            else if ("endsWith" === a.kind)
                e.data.endsWith(a.value) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: {
                        endsWith: a.value
                    },
                    message: a.message
                }),
                t.dirty());
            else if ("datetime" === a.kind) {
                ne(a).test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: "datetime",
                    message: a.message
                }),
                t.dirty())
            } else if ("date" === a.kind) {
                Q.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: "date",
                    message: a.message
                }),
                t.dirty())
            } else if ("time" === a.kind) {
                te(a).test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    code: _.invalid_string,
                    validation: "time",
                    message: a.message
                }),
                t.dirty())
            } else
                "duration" === a.kind ? K.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "duration",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty()) : "ip" === a.kind ? re(e.data, a.version) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "ip",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty()) : "base64" === a.kind ? X.test(e.data) || (n = this._getOrReturnCtx(e, n),
                b(n, {
                    validation: "base64",
                    code: _.invalid_string,
                    message: a.message
                }),
                t.dirty()) : u.assertNever(a);
        return {
            status: t.value,
            value: e.data
        }
    }
    _regex(e, t, n) {
        return this.refinement(t => e.test(t), {
            validation: t,
            code: _.invalid_string,
            ...L.errToObj(n)
        })
    }
    _addCheck(e) {
        return new ae({
            ...this._def,
            checks: [...this._def.checks, e]
        })
    }
    email(e) {
        return this._addCheck({
            kind: "email",
            ...L.errToObj(e)
        })
    }
    url(e) {
        return this._addCheck({
            kind: "url",
            ...L.errToObj(e)
        })
    }
    emoji(e) {
        return this._addCheck({
            kind: "emoji",
            ...L.errToObj(e)
        })
    }
    uuid(e) {
        return this._addCheck({
            kind: "uuid",
            ...L.errToObj(e)
        })
    }
    nanoid(e) {
        return this._addCheck({
            kind: "nanoid",
            ...L.errToObj(e)
        })
    }
    cuid(e) {
        return this._addCheck({
            kind: "cuid",
            ...L.errToObj(e)
        })
    }
    cuid2(e) {
        return this._addCheck({
            kind: "cuid2",
            ...L.errToObj(e)
        })
    }
    ulid(e) {
        return this._addCheck({
            kind: "ulid",
            ...L.errToObj(e)
        })
    }
    base64(e) {
        return this._addCheck({
            kind: "base64",
            ...L.errToObj(e)
        })
    }
    ip(e) {
        return this._addCheck({
            kind: "ip",
            ...L.errToObj(e)
        })
    }
    datetime(e) {
        var t, n;
        return "string" == typeof e ? this._addCheck({
            kind: "datetime",
            precision: null,
            offset: !1,
            local: !1,
            message: e
        }) : this._addCheck({
            kind: "datetime",
            precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
            offset: null !== (t = null == e ? void 0 : e.offset) && void 0 !== t && t,
            local: null !== (n = null == e ? void 0 : e.local) && void 0 !== n && n,
            ...L.errToObj(null == e ? void 0 : e.message)
        })
    }
    date(e) {
        return this._addCheck({
            kind: "date",
            message: e
        })
    }
    time(e) {
        return "string" == typeof e ? this._addCheck({
            kind: "time",
            precision: null,
            message: e
        }) : this._addCheck({
            kind: "time",
            precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
            ...L.errToObj(null == e ? void 0 : e.message)
        })
    }
    duration(e) {
        return this._addCheck({
            kind: "duration",
            ...L.errToObj(e)
        })
    }
    regex(e, t) {
        return this._addCheck({
            kind: "regex",
            regex: e,
            ...L.errToObj(t)
        })
    }
    includes(e, t) {
        return this._addCheck({
            kind: "includes",
            value: e,
            position: null == t ? void 0 : t.position,
            ...L.errToObj(null == t ? void 0 : t.message)
        })
    }
    startsWith(e, t) {
        return this._addCheck({
            kind: "startsWith",
            value: e,
            ...L.errToObj(t)
        })
    }
    endsWith(e, t) {
        return this._addCheck({
            kind: "endsWith",
            value: e,
            ...L.errToObj(t)
        })
    }
    min(e, t) {
        return this._addCheck({
            kind: "min",
            value: e,
            ...L.errToObj(t)
        })
    }
    max(e, t) {
        return this._addCheck({
            kind: "max",
            value: e,
            ...L.errToObj(t)
        })
    }
    length(e, t) {
        return this._addCheck({
            kind: "length",
            value: e,
            ...L.errToObj(t)
        })
    }
    nonempty(e) {
        return this.min(1, L.errToObj(e))
    }
    trim() {
        return new ae({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "trim"
            }]
        })
    }
    toLowerCase() {
        return new ae({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "toLowerCase"
            }]
        })
    }
    toUpperCase() {
        return new ae({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "toUpperCase"
            }]
        })
    }
    get isDatetime() {
        return !!this._def.checks.find(e => "datetime" === e.kind)
    }
    get isDate() {
        return !!this._def.checks.find(e => "date" === e.kind)
    }
    get isTime() {
        return !!this._def.checks.find(e => "time" === e.kind)
    }
    get isDuration() {
        return !!this._def.checks.find(e => "duration" === e.kind)
    }
    get isEmail() {
        return !!this._def.checks.find(e => "email" === e.kind)
    }
    get isURL() {
        return !!this._def.checks.find(e => "url" === e.kind)
    }
    get isEmoji() {
        return !!this._def.checks.find(e => "emoji" === e.kind)
    }
    get isUUID() {
        return !!this._def.checks.find(e => "uuid" === e.kind)
    }
    get isNANOID() {
        return !!this._def.checks.find(e => "nanoid" === e.kind)
    }
    get isCUID() {
        return !!this._def.checks.find(e => "cuid" === e.kind)
    }
    get isCUID2() {
        return !!this._def.checks.find(e => "cuid2" === e.kind)
    }
    get isULID() {
        return !!this._def.checks.find(e => "ulid" === e.kind)
    }
    get isIP() {
        return !!this._def.checks.find(e => "ip" === e.kind)
    }
    get isBase64() {
        return !!this._def.checks.find(e => "base64" === e.kind)
    }
    get minLength() {
        let e = null;
        for (const t of this._def.checks)
            "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e
    }
    get maxLength() {
        let e = null;
        for (const t of this._def.checks)
            "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e
    }
}
function ie(e, t) {
    const n = (e.toString().split(".")[1] || "").length
      , r = (t.toString().split(".")[1] || "").length
      , a = n > r ? n : r;
    return parseInt(e.toFixed(a).replace(".", "")) % parseInt(t.toFixed(a).replace(".", "")) / Math.pow(10, a)
}
ae.create = e => {
    var t;
    return new ae({
        checks: [],
        typeName: ze.ZodString,
        coerce: null !== (t = null == e ? void 0 : e.coerce) && void 0 !== t && t,
        ...G(e)
    })
}
;
class se extends Z {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte,
        this.step = this.multipleOf
    }
    _parse(e) {
        this._def.coerce && (e.data = Number(e.data));
        if (this._getType(e) !== f.number) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.number,
                received: t.parsedType
            }),
            I
        }
        let t;
        const n = new S;
        for (const r of this._def.checks)
            if ("int" === r.kind)
                u.isInteger(e.data) || (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.invalid_type,
                    expected: "integer",
                    received: "float",
                    message: r.message
                }),
                n.dirty());
            else if ("min" === r.kind) {
                (r.inclusive ? e.data < r.value : e.data <= r.value) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.too_small,
                    minimum: r.value,
                    type: "number",
                    inclusive: r.inclusive,
                    exact: !1,
                    message: r.message
                }),
                n.dirty())
            } else if ("max" === r.kind) {
                (r.inclusive ? e.data > r.value : e.data >= r.value) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.too_big,
                    maximum: r.value,
                    type: "number",
                    inclusive: r.inclusive,
                    exact: !1,
                    message: r.message
                }),
                n.dirty())
            } else
                "multipleOf" === r.kind ? 0 !== ie(e.data, r.value) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.not_multiple_of,
                    multipleOf: r.value,
                    message: r.message
                }),
                n.dirty()) : "finite" === r.kind ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.not_finite,
                    message: r.message
                }),
                n.dirty()) : u.assertNever(r);
        return {
            status: n.value,
            value: e.data
        }
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, L.toString(t))
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, L.toString(t))
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, L.toString(t))
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, L.toString(t))
    }
    setLimit(e, t, n, r) {
        return new se({
            ...this._def,
            checks: [...this._def.checks, {
                kind: e,
                value: t,
                inclusive: n,
                message: L.toString(r)
            }]
        })
    }
    _addCheck(e) {
        return new se({
            ...this._def,
            checks: [...this._def.checks, e]
        })
    }
    int(e) {
        return this._addCheck({
            kind: "int",
            message: L.toString(e)
        })
    }
    positive(e) {
        return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !1,
            message: L.toString(e)
        })
    }
    negative(e) {
        return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !1,
            message: L.toString(e)
        })
    }
    nonpositive(e) {
        return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !0,
            message: L.toString(e)
        })
    }
    nonnegative(e) {
        return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !0,
            message: L.toString(e)
        })
    }
    multipleOf(e, t) {
        return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: L.toString(t)
        })
    }
    finite(e) {
        return this._addCheck({
            kind: "finite",
            message: L.toString(e)
        })
    }
    safe(e) {
        return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: L.toString(e)
        })._addCheck({
            kind: "max",
            inclusive: !0,
            value: Number.MAX_SAFE_INTEGER,
            message: L.toString(e)
        })
    }
    get minValue() {
        let e = null;
        for (const t of this._def.checks)
            "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e
    }
    get maxValue() {
        let e = null;
        for (const t of this._def.checks)
            "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e
    }
    get isInt() {
        return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && u.isInteger(e.value))
    }
    get isFinite() {
        let e = null
          , t = null;
        for (const n of this._def.checks) {
            if ("finite" === n.kind || "int" === n.kind || "multipleOf" === n.kind)
                return !0;
            "min" === n.kind ? (null === t || n.value > t) && (t = n.value) : "max" === n.kind && (null === e || n.value < e) && (e = n.value)
        }
        return Number.isFinite(t) && Number.isFinite(e)
    }
}
se.create = e => new se({
    checks: [],
    typeName: ze.ZodNumber,
    coerce: (null == e ? void 0 : e.coerce) || !1,
    ...G(e)
});
class oe extends Z {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte
    }
    _parse(e) {
        this._def.coerce && (e.data = BigInt(e.data));
        if (this._getType(e) !== f.bigint) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.bigint,
                received: t.parsedType
            }),
            I
        }
        let t;
        const n = new S;
        for (const r of this._def.checks)
            if ("min" === r.kind) {
                (r.inclusive ? e.data < r.value : e.data <= r.value) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.too_small,
                    type: "bigint",
                    minimum: r.value,
                    inclusive: r.inclusive,
                    message: r.message
                }),
                n.dirty())
            } else if ("max" === r.kind) {
                (r.inclusive ? e.data > r.value : e.data >= r.value) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.too_big,
                    type: "bigint",
                    maximum: r.value,
                    inclusive: r.inclusive,
                    message: r.message
                }),
                n.dirty())
            } else
                "multipleOf" === r.kind ? e.data % r.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t),
                b(t, {
                    code: _.not_multiple_of,
                    multipleOf: r.value,
                    message: r.message
                }),
                n.dirty()) : u.assertNever(r);
        return {
            status: n.value,
            value: e.data
        }
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, L.toString(t))
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, L.toString(t))
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, L.toString(t))
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, L.toString(t))
    }
    setLimit(e, t, n, r) {
        return new oe({
            ...this._def,
            checks: [...this._def.checks, {
                kind: e,
                value: t,
                inclusive: n,
                message: L.toString(r)
            }]
        })
    }
    _addCheck(e) {
        return new oe({
            ...this._def,
            checks: [...this._def.checks, e]
        })
    }
    positive(e) {
        return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !1,
            message: L.toString(e)
        })
    }
    negative(e) {
        return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !1,
            message: L.toString(e)
        })
    }
    nonpositive(e) {
        return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !0,
            message: L.toString(e)
        })
    }
    nonnegative(e) {
        return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !0,
            message: L.toString(e)
        })
    }
    multipleOf(e, t) {
        return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: L.toString(t)
        })
    }
    get minValue() {
        let e = null;
        for (const t of this._def.checks)
            "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e
    }
    get maxValue() {
        let e = null;
        for (const t of this._def.checks)
            "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e
    }
}
oe.create = e => {
    var t;
    return new oe({
        checks: [],
        typeName: ze.ZodBigInt,
        coerce: null !== (t = null == e ? void 0 : e.coerce) && void 0 !== t && t,
        ...G(e)
    })
}
;
class le extends Z {
    _parse(e) {
        this._def.coerce && (e.data = Boolean(e.data));
        if (this._getType(e) !== f.boolean) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.boolean,
                received: t.parsedType
            }),
            I
        }
        return N(e.data)
    }
}
le.create = e => new le({
    typeName: ze.ZodBoolean,
    coerce: (null == e ? void 0 : e.coerce) || !1,
    ...G(e)
});
class ue extends Z {
    _parse(e) {
        this._def.coerce && (e.data = new Date(e.data));
        if (this._getType(e) !== f.date) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.date,
                received: t.parsedType
            }),
            I
        }
        if (isNaN(e.data.getTime())) {
            return b(this._getOrReturnCtx(e), {
                code: _.invalid_date
            }),
            I
        }
        const t = new S;
        let n;
        for (const r of this._def.checks)
            "min" === r.kind ? e.data.getTime() < r.value && (n = this._getOrReturnCtx(e, n),
            b(n, {
                code: _.too_small,
                message: r.message,
                inclusive: !0,
                exact: !1,
                minimum: r.value,
                type: "date"
            }),
            t.dirty()) : "max" === r.kind ? e.data.getTime() > r.value && (n = this._getOrReturnCtx(e, n),
            b(n, {
                code: _.too_big,
                message: r.message,
                inclusive: !0,
                exact: !1,
                maximum: r.value,
                type: "date"
            }),
            t.dirty()) : u.assertNever(r);
        return {
            status: t.value,
            value: new Date(e.data.getTime())
        }
    }
    _addCheck(e) {
        return new ue({
            ...this._def,
            checks: [...this._def.checks, e]
        })
    }
    min(e, t) {
        return this._addCheck({
            kind: "min",
            value: e.getTime(),
            message: L.toString(t)
        })
    }
    max(e, t) {
        return this._addCheck({
            kind: "max",
            value: e.getTime(),
            message: L.toString(t)
        })
    }
    get minDate() {
        let e = null;
        for (const t of this._def.checks)
            "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return null != e ? new Date(e) : null
    }
    get maxDate() {
        let e = null;
        for (const t of this._def.checks)
            "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return null != e ? new Date(e) : null
    }
}
ue.create = e => new ue({
    checks: [],
    coerce: (null == e ? void 0 : e.coerce) || !1,
    typeName: ze.ZodDate,
    ...G(e)
});
class ce extends Z {
    _parse(e) {
        if (this._getType(e) !== f.symbol) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.symbol,
                received: t.parsedType
            }),
            I
        }
        return N(e.data)
    }
}
ce.create = e => new ce({
    typeName: ze.ZodSymbol,
    ...G(e)
});
class de extends Z {
    _parse(e) {
        if (this._getType(e) !== f.undefined) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.undefined,
                received: t.parsedType
            }),
            I
        }
        return N(e.data)
    }
}
de.create = e => new de({
    typeName: ze.ZodUndefined,
    ...G(e)
});
class pe extends Z {
    _parse(e) {
        if (this._getType(e) !== f.null) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.null,
                received: t.parsedType
            }),
            I
        }
        return N(e.data)
    }
}
pe.create = e => new pe({
    typeName: ze.ZodNull,
    ...G(e)
});
class he extends Z {
    constructor() {
        super(...arguments),
        this._any = !0
    }
    _parse(e) {
        return N(e.data)
    }
}
he.create = e => new he({
    typeName: ze.ZodAny,
    ...G(e)
});
class fe extends Z {
    constructor() {
        super(...arguments),
        this._unknown = !0
    }
    _parse(e) {
        return N(e.data)
    }
}
fe.create = e => new fe({
    typeName: ze.ZodUnknown,
    ...G(e)
});
class me extends Z {
    _parse(e) {
        const t = this._getOrReturnCtx(e);
        return b(t, {
            code: _.invalid_type,
            expected: f.never,
            received: t.parsedType
        }),
        I
    }
}
me.create = e => new me({
    typeName: ze.ZodNever,
    ...G(e)
});
class _e extends Z {
    _parse(e) {
        if (this._getType(e) !== f.undefined) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.void,
                received: t.parsedType
            }),
            I
        }
        return N(e.data)
    }
}
_e.create = e => new _e({
    typeName: ze.ZodVoid,
    ...G(e)
});
class ge extends Z {
    _parse(e) {
        const {ctx: t, status: n} = this._processInputParams(e)
          , r = this._def;
        if (t.parsedType !== f.array)
            return b(t, {
                code: _.invalid_type,
                expected: f.array,
                received: t.parsedType
            }),
            I;
        if (null !== r.exactLength) {
            const e = t.data.length > r.exactLength.value
              , a = t.data.length < r.exactLength.value;
            (e || a) && (b(t, {
                code: e ? _.too_big : _.too_small,
                minimum: a ? r.exactLength.value : void 0,
                maximum: e ? r.exactLength.value : void 0,
                type: "array",
                inclusive: !0,
                exact: !0,
                message: r.exactLength.message
            }),
            n.dirty())
        }
        if (null !== r.minLength && t.data.length < r.minLength.value && (b(t, {
            code: _.too_small,
            minimum: r.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: r.minLength.message
        }),
        n.dirty()),
        null !== r.maxLength && t.data.length > r.maxLength.value && (b(t, {
            code: _.too_big,
            maximum: r.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: r.maxLength.message
        }),
        n.dirty()),
        t.common.async)
            return Promise.all([...t.data].map( (e, n) => r.type._parseAsync(new P(t,e,t.path,n)))).then(e => S.mergeArray(n, e));
        const a = [...t.data].map( (e, n) => r.type._parseSync(new P(t,e,t.path,n)));
        return S.mergeArray(n, a)
    }
    get element() {
        return this._def.type
    }
    min(e, t) {
        return new ge({
            ...this._def,
            minLength: {
                value: e,
                message: L.toString(t)
            }
        })
    }
    max(e, t) {
        return new ge({
            ...this._def,
            maxLength: {
                value: e,
                message: L.toString(t)
            }
        })
    }
    length(e, t) {
        return new ge({
            ...this._def,
            exactLength: {
                value: e,
                message: L.toString(t)
            }
        })
    }
    nonempty(e) {
        return this.min(1, e)
    }
}
function ve(e) {
    if (e instanceof ye) {
        const t = {};
        for (const n in e.shape) {
            const r = e.shape[n];
            t[n] = Pe.create(ve(r))
        }
        return new ye({
            ...e._def,
            shape: () => t
        })
    }
    return e instanceof ge ? new ge({
        ...e._def,
        type: ve(e.element)
    }) : e instanceof Pe ? Pe.create(ve(e.unwrap())) : e instanceof je ? je.create(ve(e.unwrap())) : e instanceof Ae ? Ae.create(e.items.map(e => ve(e))) : e
}
ge.create = (e, t) => new ge({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ze.ZodArray,
    ...G(t)
});
class ye extends Z {
    constructor() {
        super(...arguments),
        this._cached = null,
        this.nonstrict = this.passthrough,
        this.augment = this.extend
    }
    _getCached() {
        if (null !== this._cached)
            return this._cached;
        const e = this._def.shape()
          , t = u.objectKeys(e);
        return this._cached = {
            shape: e,
            keys: t
        }
    }
    _parse(e) {
        if (this._getType(e) !== f.object) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.object,
                received: t.parsedType
            }),
            I
        }
        const {status: t, ctx: n} = this._processInputParams(e)
          , {shape: r, keys: a} = this._getCached()
          , i = [];
        if (!(this._def.catchall instanceof me && "strip" === this._def.unknownKeys))
            for (const o in n.data)
                a.includes(o) || i.push(o);
        const s = [];
        for (const o of a) {
            const e = r[o]
              , t = n.data[o];
            s.push({
                key: {
                    status: "valid",
                    value: o
                },
                value: e._parse(new P(n,t,n.path,o)),
                alwaysSet: o in n.data
            })
        }
        if (this._def.catchall instanceof me) {
            const e = this._def.unknownKeys;
            if ("passthrough" === e)
                for (const t of i)
                    s.push({
                        key: {
                            status: "valid",
                            value: t
                        },
                        value: {
                            status: "valid",
                            value: n.data[t]
                        }
                    });
            else if ("strict" === e)
                i.length > 0 && (b(n, {
                    code: _.unrecognized_keys,
                    keys: i
                }),
                t.dirty());
            else if ("strip" !== e)
                throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
            const e = this._def.catchall;
            for (const t of i) {
                const r = n.data[t];
                s.push({
                    key: {
                        status: "valid",
                        value: t
                    },
                    value: e._parse(new P(n,r,n.path,t)),
                    alwaysSet: t in n.data
                })
            }
        }
        return n.common.async ? Promise.resolve().then(async () => {
            const e = [];
            for (const t of s) {
                const n = await t.key
                  , r = await t.value;
                e.push({
                    key: n,
                    value: r,
                    alwaysSet: t.alwaysSet
                })
            }
            return e
        }
        ).then(e => S.mergeObjectSync(t, e)) : S.mergeObjectSync(t, s)
    }
    get shape() {
        return this._def.shape()
    }
    strict(e) {
        return L.errToObj,
        new ye({
            ...this._def,
            unknownKeys: "strict",
            ...void 0 !== e ? {
                errorMap: (t, n) => {
                    var r, a, i, s;
                    const o = null !== (i = null === (a = (r = this._def).errorMap) || void 0 === a ? void 0 : a.call(r, t, n).message) && void 0 !== i ? i : n.defaultError;
                    return "unrecognized_keys" === t.code ? {
                        message: null !== (s = L.errToObj(e).message) && void 0 !== s ? s : o
                    } : {
                        message: o
                    }
                }
            } : {}
        })
    }
    strip() {
        return new ye({
            ...this._def,
            unknownKeys: "strip"
        })
    }
    passthrough() {
        return new ye({
            ...this._def,
            unknownKeys: "passthrough"
        })
    }
    extend(e) {
        return new ye({
            ...this._def,
            shape: () => ({
                ...this._def.shape(),
                ...e
            })
        })
    }
    merge(e) {
        return new ye({
            unknownKeys: e._def.unknownKeys,
            catchall: e._def.catchall,
            shape: () => ({
                ...this._def.shape(),
                ...e._def.shape()
            }),
            typeName: ze.ZodObject
        })
    }
    setKey(e, t) {
        return this.augment({
            [e]: t
        })
    }
    catchall(e) {
        return new ye({
            ...this._def,
            catchall: e
        })
    }
    pick(e) {
        const t = {};
        return u.objectKeys(e).forEach(n => {
            e[n] && this.shape[n] && (t[n] = this.shape[n])
        }
        ),
        new ye({
            ...this._def,
            shape: () => t
        })
    }
    omit(e) {
        const t = {};
        return u.objectKeys(this.shape).forEach(n => {
            e[n] || (t[n] = this.shape[n])
        }
        ),
        new ye({
            ...this._def,
            shape: () => t
        })
    }
    deepPartial() {
        return ve(this)
    }
    partial(e) {
        const t = {};
        return u.objectKeys(this.shape).forEach(n => {
            const r = this.shape[n];
            e && !e[n] ? t[n] = r : t[n] = r.optional()
        }
        ),
        new ye({
            ...this._def,
            shape: () => t
        })
    }
    required(e) {
        const t = {};
        return u.objectKeys(this.shape).forEach(n => {
            if (e && !e[n])
                t[n] = this.shape[n];
            else {
                let e = this.shape[n];
                for (; e instanceof Pe; )
                    e = e._def.innerType;
                t[n] = e
            }
        }
        ),
        new ye({
            ...this._def,
            shape: () => t
        })
    }
    keyof() {
        return ke(u.objectKeys(this.shape))
    }
}
ye.create = (e, t) => new ye({
    shape: () => e,
    unknownKeys: "strip",
    catchall: me.create(),
    typeName: ze.ZodObject,
    ...G(t)
}),
ye.strictCreate = (e, t) => new ye({
    shape: () => e,
    unknownKeys: "strict",
    catchall: me.create(),
    typeName: ze.ZodObject,
    ...G(t)
}),
ye.lazycreate = (e, t) => new ye({
    shape: e,
    unknownKeys: "strip",
    catchall: me.create(),
    typeName: ze.ZodObject,
    ...G(t)
});
class Ee extends Z {
    _parse(e) {
        const {ctx: t} = this._processInputParams(e)
          , n = this._def.options;
        if (t.common.async)
            return Promise.all(n.map(async e => {
                const n = {
                    ...t,
                    common: {
                        ...t.common,
                        issues: []
                    },
                    parent: null
                };
                return {
                    result: await e._parseAsync({
                        data: t.data,
                        path: t.path,
                        parent: n
                    }),
                    ctx: n
                }
            }
            )).then(function(e) {
                for (const t of e)
                    if ("valid" === t.result.status)
                        return t.result;
                for (const r of e)
                    if ("dirty" === r.result.status)
                        return t.common.issues.push(...r.ctx.common.issues),
                        r.result;
                const n = e.map(e => new g(e.ctx.common.issues));
                return b(t, {
                    code: _.invalid_union,
                    unionErrors: n
                }),
                I
            });
        {
            let e;
            const r = [];
            for (const i of n) {
                const n = {
                    ...t,
                    common: {
                        ...t.common,
                        issues: []
                    },
                    parent: null
                }
                  , a = i._parseSync({
                    data: t.data,
                    path: t.path,
                    parent: n
                });
                if ("valid" === a.status)
                    return a;
                "dirty" !== a.status || e || (e = {
                    result: a,
                    ctx: n
                }),
                n.common.issues.length && r.push(n.common.issues)
            }
            if (e)
                return t.common.issues.push(...e.ctx.common.issues),
                e.result;
            const a = r.map(e => new g(e));
            return b(t, {
                code: _.invalid_union,
                unionErrors: a
            }),
            I
        }
    }
    get options() {
        return this._def.options
    }
}
Ee.create = (e, t) => new Ee({
    options: e,
    typeName: ze.ZodUnion,
    ...G(t)
});
const Te = e => e instanceof De ? Te(e.schema) : e instanceof Me ? Te(e.innerType()) : e instanceof Ce ? [e.value] : e instanceof Le ? e.options : e instanceof Ue ? u.objectValues(e.enum) : e instanceof Ge ? Te(e._def.innerType) : e instanceof de ? [void 0] : e instanceof pe ? [null] : e instanceof Pe ? [void 0, ...Te(e.unwrap())] : e instanceof je ? [null, ...Te(e.unwrap())] : e instanceof Ve || e instanceof Fe ? Te(e.unwrap()) : e instanceof Ze ? Te(e._def.innerType) : [];
class be extends Z {
    _parse(e) {
        const {ctx: t} = this._processInputParams(e);
        if (t.parsedType !== f.object)
            return b(t, {
                code: _.invalid_type,
                expected: f.object,
                received: t.parsedType
            }),
            I;
        const n = this.discriminator
          , r = t.data[n]
          , a = this.optionsMap.get(r);
        return a ? t.common.async ? a._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
        }) : a._parseSync({
            data: t.data,
            path: t.path,
            parent: t
        }) : (b(t, {
            code: _.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [n]
        }),
        I)
    }
    get discriminator() {
        return this._def.discriminator
    }
    get options() {
        return this._def.options
    }
    get optionsMap() {
        return this._def.optionsMap
    }
    static create(e, t, n) {
        const r = new Map;
        for (const a of t) {
            const t = Te(a.shape[e]);
            if (!t.length)
                throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
            for (const n of t) {
                if (r.has(n))
                    throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(n)}`);
                r.set(n, a)
            }
        }
        return new be({
            typeName: ze.ZodDiscriminatedUnion,
            discriminator: e,
            options: t,
            optionsMap: r,
            ...G(n)
        })
    }
}
function Se(e, t) {
    const n = m(e)
      , r = m(t);
    if (e === t)
        return {
            valid: !0,
            data: e
        };
    if (n === f.object && r === f.object) {
        const n = u.objectKeys(t)
          , r = u.objectKeys(e).filter(e => -1 !== n.indexOf(e))
          , a = {
            ...e,
            ...t
        };
        for (const i of r) {
            const n = Se(e[i], t[i]);
            if (!n.valid)
                return {
                    valid: !1
                };
            a[i] = n.data
        }
        return {
            valid: !0,
            data: a
        }
    }
    if (n === f.array && r === f.array) {
        if (e.length !== t.length)
            return {
                valid: !1
            };
        const n = [];
        for (let r = 0; r < e.length; r++) {
            const a = Se(e[r], t[r]);
            if (!a.valid)
                return {
                    valid: !1
                };
            n.push(a.data)
        }
        return {
            valid: !0,
            data: n
        }
    }
    return n === f.date && r === f.date && +e === +t ? {
        valid: !0,
        data: e
    } : {
        valid: !1
    }
}
class Ie extends Z {
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e)
          , r = (e, r) => {
            if (w(e) || w(r))
                return I;
            const a = Se(e.value, r.value);
            return a.valid ? ((O(e) || O(r)) && t.dirty(),
            {
                status: t.value,
                value: a.data
            }) : (b(n, {
                code: _.invalid_intersection_types
            }),
            I)
        }
        ;
        return n.common.async ? Promise.all([this._def.left._parseAsync({
            data: n.data,
            path: n.path,
            parent: n
        }), this._def.right._parseAsync({
            data: n.data,
            path: n.path,
            parent: n
        })]).then( ([e,t]) => r(e, t)) : r(this._def.left._parseSync({
            data: n.data,
            path: n.path,
            parent: n
        }), this._def.right._parseSync({
            data: n.data,
            path: n.path,
            parent: n
        }))
    }
}
Ie.create = (e, t, n) => new Ie({
    left: e,
    right: t,
    typeName: ze.ZodIntersection,
    ...G(n)
});
class Ae extends Z {
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== f.array)
            return b(n, {
                code: _.invalid_type,
                expected: f.array,
                received: n.parsedType
            }),
            I;
        if (n.data.length < this._def.items.length)
            return b(n, {
                code: _.too_small,
                minimum: this._def.items.length,
                inclusive: !0,
                exact: !1,
                type: "array"
            }),
            I;
        !this._def.rest && n.data.length > this._def.items.length && (b(n, {
            code: _.too_big,
            maximum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
        }),
        t.dirty());
        const r = [...n.data].map( (e, t) => {
            const r = this._def.items[t] || this._def.rest;
            return r ? r._parse(new P(n,e,n.path,t)) : null
        }
        ).filter(e => !!e);
        return n.common.async ? Promise.all(r).then(e => S.mergeArray(t, e)) : S.mergeArray(t, r)
    }
    get items() {
        return this._def.items
    }
    rest(e) {
        return new Ae({
            ...this._def,
            rest: e
        })
    }
}
Ae.create = (e, t) => {
    if (!Array.isArray(e))
        throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
    return new Ae({
        items: e,
        typeName: ze.ZodTuple,
        rest: null,
        ...G(t)
    })
}
;
class Ne extends Z {
    get keySchema() {
        return this._def.keyType
    }
    get valueSchema() {
        return this._def.valueType
    }
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== f.object)
            return b(n, {
                code: _.invalid_type,
                expected: f.object,
                received: n.parsedType
            }),
            I;
        const r = []
          , a = this._def.keyType
          , i = this._def.valueType;
        for (const s in n.data)
            r.push({
                key: a._parse(new P(n,s,n.path,s)),
                value: i._parse(new P(n,n.data[s],n.path,s)),
                alwaysSet: s in n.data
            });
        return n.common.async ? S.mergeObjectAsync(t, r) : S.mergeObjectSync(t, r)
    }
    get element() {
        return this._def.valueType
    }
    static create(e, t, n) {
        return new Ne(t instanceof Z ? {
            keyType: e,
            valueType: t,
            typeName: ze.ZodRecord,
            ...G(n)
        } : {
            keyType: ae.create(),
            valueType: e,
            typeName: ze.ZodRecord,
            ...G(t)
        })
    }
}
class we extends Z {
    get keySchema() {
        return this._def.keyType
    }
    get valueSchema() {
        return this._def.valueType
    }
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== f.map)
            return b(n, {
                code: _.invalid_type,
                expected: f.map,
                received: n.parsedType
            }),
            I;
        const r = this._def.keyType
          , a = this._def.valueType
          , i = [...n.data.entries()].map( ([e,t], i) => ({
            key: r._parse(new P(n,e,n.path,[i, "key"])),
            value: a._parse(new P(n,t,n.path,[i, "value"]))
        }));
        if (n.common.async) {
            const e = new Map;
            return Promise.resolve().then(async () => {
                for (const n of i) {
                    const r = await n.key
                      , a = await n.value;
                    if ("aborted" === r.status || "aborted" === a.status)
                        return I;
                    "dirty" !== r.status && "dirty" !== a.status || t.dirty(),
                    e.set(r.value, a.value)
                }
                return {
                    status: t.value,
                    value: e
                }
            }
            )
        }
        {
            const e = new Map;
            for (const n of i) {
                const r = n.key
                  , a = n.value;
                if ("aborted" === r.status || "aborted" === a.status)
                    return I;
                "dirty" !== r.status && "dirty" !== a.status || t.dirty(),
                e.set(r.value, a.value)
            }
            return {
                status: t.value,
                value: e
            }
        }
    }
}
we.create = (e, t, n) => new we({
    valueType: t,
    keyType: e,
    typeName: ze.ZodMap,
    ...G(n)
});
class Oe extends Z {
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== f.set)
            return b(n, {
                code: _.invalid_type,
                expected: f.set,
                received: n.parsedType
            }),
            I;
        const r = this._def;
        null !== r.minSize && n.data.size < r.minSize.value && (b(n, {
            code: _.too_small,
            minimum: r.minSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: r.minSize.message
        }),
        t.dirty()),
        null !== r.maxSize && n.data.size > r.maxSize.value && (b(n, {
            code: _.too_big,
            maximum: r.maxSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: r.maxSize.message
        }),
        t.dirty());
        const a = this._def.valueType;
        function i(e) {
            const n = new Set;
            for (const r of e) {
                if ("aborted" === r.status)
                    return I;
                "dirty" === r.status && t.dirty(),
                n.add(r.value)
            }
            return {
                status: t.value,
                value: n
            }
        }
        const s = [...n.data.values()].map( (e, t) => a._parse(new P(n,e,n.path,t)));
        return n.common.async ? Promise.all(s).then(e => i(e)) : i(s)
    }
    min(e, t) {
        return new Oe({
            ...this._def,
            minSize: {
                value: e,
                message: L.toString(t)
            }
        })
    }
    max(e, t) {
        return new Oe({
            ...this._def,
            maxSize: {
                value: e,
                message: L.toString(t)
            }
        })
    }
    size(e, t) {
        return this.min(e, t).max(e, t)
    }
    nonempty(e) {
        return this.min(1, e)
    }
}
Oe.create = (e, t) => new Oe({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: ze.ZodSet,
    ...G(t)
});
class Re extends Z {
    constructor() {
        super(...arguments),
        this.validate = this.implement
    }
    _parse(e) {
        const {ctx: t} = this._processInputParams(e);
        if (t.parsedType !== f.function)
            return b(t, {
                code: _.invalid_type,
                expected: f.function,
                received: t.parsedType
            }),
            I;
        function n(e, n) {
            return T({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, E(), v].filter(e => !!e),
                issueData: {
                    code: _.invalid_arguments,
                    argumentsError: n
                }
            })
        }
        function r(e, n) {
            return T({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, E(), v].filter(e => !!e),
                issueData: {
                    code: _.invalid_return_type,
                    returnTypeError: n
                }
            })
        }
        const a = {
            errorMap: t.common.contextualErrorMap
        }
          , i = t.data;
        if (this._def.returns instanceof xe) {
            const e = this;
            return N(async function(...t) {
                const s = new g([])
                  , o = await e._def.args.parseAsync(t, a).catch(e => {
                    throw s.addIssue(n(t, e)),
                    s
                }
                )
                  , l = await Reflect.apply(i, this, o);
                return await e._def.returns._def.type.parseAsync(l, a).catch(e => {
                    throw s.addIssue(r(l, e)),
                    s
                }
                )
            })
        }
        {
            const e = this;
            return N(function(...t) {
                const s = e._def.args.safeParse(t, a);
                if (!s.success)
                    throw new g([n(t, s.error)]);
                const o = Reflect.apply(i, this, s.data)
                  , l = e._def.returns.safeParse(o, a);
                if (!l.success)
                    throw new g([r(o, l.error)]);
                return l.data
            })
        }
    }
    parameters() {
        return this._def.args
    }
    returnType() {
        return this._def.returns
    }
    args(...e) {
        return new Re({
            ...this._def,
            args: Ae.create(e).rest(fe.create())
        })
    }
    returns(e) {
        return new Re({
            ...this._def,
            returns: e
        })
    }
    implement(e) {
        return this.parse(e)
    }
    strictImplement(e) {
        return this.parse(e)
    }
    static create(e, t, n) {
        return new Re({
            args: e || Ae.create([]).rest(fe.create()),
            returns: t || fe.create(),
            typeName: ze.ZodFunction,
            ...G(n)
        })
    }
}
class De extends Z {
    get schema() {
        return this._def.getter()
    }
    _parse(e) {
        const {ctx: t} = this._processInputParams(e);
        return this._def.getter()._parse({
            data: t.data,
            path: t.path,
            parent: t
        })
    }
}
De.create = (e, t) => new De({
    getter: e,
    typeName: ze.ZodLazy,
    ...G(t)
});
class Ce extends Z {
    _parse(e) {
        if (e.data !== this._def.value) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                received: t.data,
                code: _.invalid_literal,
                expected: this._def.value
            }),
            I
        }
        return {
            status: "valid",
            value: e.data
        }
    }
    get value() {
        return this._def.value
    }
}
function ke(e, t) {
    return new Le({
        values: e,
        typeName: ze.ZodEnum,
        ...G(t)
    })
}
Ce.create = (e, t) => new Ce({
    value: e,
    typeName: ze.ZodLiteral,
    ...G(t)
});
class Le extends Z {
    constructor() {
        super(...arguments),
        x.set(this, void 0)
    }
    _parse(e) {
        if ("string" != typeof e.data) {
            const t = this._getOrReturnCtx(e)
              , n = this._def.values;
            return b(t, {
                expected: u.joinValues(n),
                received: t.parsedType,
                code: _.invalid_type
            }),
            I
        }
        if (C(this, x) || k(this, x, new Set(this._def.values)),
        !C(this, x).has(e.data)) {
            const t = this._getOrReturnCtx(e)
              , n = this._def.values;
            return b(t, {
                received: t.data,
                code: _.invalid_enum_value,
                options: n
            }),
            I
        }
        return N(e.data)
    }
    get options() {
        return this._def.values
    }
    get enum() {
        const e = {};
        for (const t of this._def.values)
            e[t] = t;
        return e
    }
    get Values() {
        const e = {};
        for (const t of this._def.values)
            e[t] = t;
        return e
    }
    get Enum() {
        const e = {};
        for (const t of this._def.values)
            e[t] = t;
        return e
    }
    extract(e, t=this._def) {
        return Le.create(e, {
            ...this._def,
            ...t
        })
    }
    exclude(e, t=this._def) {
        return Le.create(this.options.filter(t => !e.includes(t)), {
            ...this._def,
            ...t
        })
    }
}
x = new WeakMap,
Le.create = ke;
class Ue extends Z {
    constructor() {
        super(...arguments),
        M.set(this, void 0)
    }
    _parse(e) {
        const t = u.getValidEnumValues(this._def.values)
          , n = this._getOrReturnCtx(e);
        if (n.parsedType !== f.string && n.parsedType !== f.number) {
            const e = u.objectValues(t);
            return b(n, {
                expected: u.joinValues(e),
                received: n.parsedType,
                code: _.invalid_type
            }),
            I
        }
        if (C(this, M) || k(this, M, new Set(u.getValidEnumValues(this._def.values))),
        !C(this, M).has(e.data)) {
            const e = u.objectValues(t);
            return b(n, {
                received: n.data,
                code: _.invalid_enum_value,
                options: e
            }),
            I
        }
        return N(e.data)
    }
    get enum() {
        return this._def.values
    }
}
M = new WeakMap,
Ue.create = (e, t) => new Ue({
    values: e,
    typeName: ze.ZodNativeEnum,
    ...G(t)
});
class xe extends Z {
    unwrap() {
        return this._def.type
    }
    _parse(e) {
        const {ctx: t} = this._processInputParams(e);
        if (t.parsedType !== f.promise && !1 === t.common.async)
            return b(t, {
                code: _.invalid_type,
                expected: f.promise,
                received: t.parsedType
            }),
            I;
        const n = t.parsedType === f.promise ? t.data : Promise.resolve(t.data);
        return N(n.then(e => this._def.type.parseAsync(e, {
            path: t.path,
            errorMap: t.common.contextualErrorMap
        })))
    }
}
xe.create = (e, t) => new xe({
    type: e,
    typeName: ze.ZodPromise,
    ...G(t)
});
class Me extends Z {
    innerType() {
        return this._def.schema
    }
    sourceType() {
        return this._def.schema._def.typeName === ze.ZodEffects ? this._def.schema.sourceType() : this._def.schema
    }
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e)
          , r = this._def.effect || null
          , a = {
            addIssue: e => {
                b(n, e),
                e.fatal ? t.abort() : t.dirty()
            }
            ,
            get path() {
                return n.path
            }
        };
        if (a.addIssue = a.addIssue.bind(a),
        "preprocess" === r.type) {
            const e = r.transform(n.data, a);
            if (n.common.async)
                return Promise.resolve(e).then(async e => {
                    if ("aborted" === t.value)
                        return I;
                    const r = await this._def.schema._parseAsync({
                        data: e,
                        path: n.path,
                        parent: n
                    });
                    return "aborted" === r.status ? I : "dirty" === r.status || "dirty" === t.value ? A(r.value) : r
                }
                );
            {
                if ("aborted" === t.value)
                    return I;
                const r = this._def.schema._parseSync({
                    data: e,
                    path: n.path,
                    parent: n
                });
                return "aborted" === r.status ? I : "dirty" === r.status || "dirty" === t.value ? A(r.value) : r
            }
        }
        if ("refinement" === r.type) {
            const e = e => {
                const t = r.refinement(e, a);
                if (n.common.async)
                    return Promise.resolve(t);
                if (t instanceof Promise)
                    throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
                return e
            }
            ;
            if (!1 === n.common.async) {
                const r = this._def.schema._parseSync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                return "aborted" === r.status ? I : ("dirty" === r.status && t.dirty(),
                e(r.value),
                {
                    status: t.value,
                    value: r.value
                })
            }
            return this._def.schema._parseAsync({
                data: n.data,
                path: n.path,
                parent: n
            }).then(n => "aborted" === n.status ? I : ("dirty" === n.status && t.dirty(),
            e(n.value).then( () => ({
                status: t.value,
                value: n.value
            }))))
        }
        if ("transform" === r.type) {
            if (!1 === n.common.async) {
                const e = this._def.schema._parseSync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                if (!R(e))
                    return e;
                const i = r.transform(e.value, a);
                if (i instanceof Promise)
                    throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
                return {
                    status: t.value,
                    value: i
                }
            }
            return this._def.schema._parseAsync({
                data: n.data,
                path: n.path,
                parent: n
            }).then(e => R(e) ? Promise.resolve(r.transform(e.value, a)).then(e => ({
                status: t.value,
                value: e
            })) : e)
        }
        u.assertNever(r)
    }
}
Me.create = (e, t, n) => new Me({
    schema: e,
    typeName: ze.ZodEffects,
    effect: t,
    ...G(n)
}),
Me.createWithPreprocess = (e, t, n) => new Me({
    schema: t,
    effect: {
        type: "preprocess",
        transform: e
    },
    typeName: ze.ZodEffects,
    ...G(n)
});
class Pe extends Z {
    _parse(e) {
        return this._getType(e) === f.undefined ? N(void 0) : this._def.innerType._parse(e)
    }
    unwrap() {
        return this._def.innerType
    }
}
Pe.create = (e, t) => new Pe({
    innerType: e,
    typeName: ze.ZodOptional,
    ...G(t)
});
class je extends Z {
    _parse(e) {
        return this._getType(e) === f.null ? N(null) : this._def.innerType._parse(e)
    }
    unwrap() {
        return this._def.innerType
    }
}
je.create = (e, t) => new je({
    innerType: e,
    typeName: ze.ZodNullable,
    ...G(t)
});
class Ge extends Z {
    _parse(e) {
        const {ctx: t} = this._processInputParams(e);
        let n = t.data;
        return t.parsedType === f.undefined && (n = this._def.defaultValue()),
        this._def.innerType._parse({
            data: n,
            path: t.path,
            parent: t
        })
    }
    removeDefault() {
        return this._def.innerType
    }
}
Ge.create = (e, t) => new Ge({
    innerType: e,
    typeName: ze.ZodDefault,
    defaultValue: "function" == typeof t.default ? t.default : () => t.default,
    ...G(t)
});
class Ze extends Z {
    _parse(e) {
        const {ctx: t} = this._processInputParams(e)
          , n = {
            ...t,
            common: {
                ...t.common,
                issues: []
            }
        }
          , r = this._def.innerType._parse({
            data: n.data,
            path: n.path,
            parent: {
                ...n
            }
        });
        return D(r) ? r.then(e => ({
            status: "valid",
            value: "valid" === e.status ? e.value : this._def.catchValue({
                get error() {
                    return new g(n.common.issues)
                },
                input: n.data
            })
        })) : {
            status: "valid",
            value: "valid" === r.status ? r.value : this._def.catchValue({
                get error() {
                    return new g(n.common.issues)
                },
                input: n.data
            })
        }
    }
    removeCatch() {
        return this._def.innerType
    }
}
Ze.create = (e, t) => new Ze({
    innerType: e,
    typeName: ze.ZodCatch,
    catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
    ...G(t)
});
class Be extends Z {
    _parse(e) {
        if (this._getType(e) !== f.nan) {
            const t = this._getOrReturnCtx(e);
            return b(t, {
                code: _.invalid_type,
                expected: f.nan,
                received: t.parsedType
            }),
            I
        }
        return {
            status: "valid",
            value: e.data
        }
    }
}
Be.create = e => new Be({
    typeName: ze.ZodNaN,
    ...G(e)
});
const He = Symbol("zod_brand");
class Ve extends Z {
    _parse(e) {
        const {ctx: t} = this._processInputParams(e)
          , n = t.data;
        return this._def.type._parse({
            data: n,
            path: t.path,
            parent: t
        })
    }
    unwrap() {
        return this._def.type
    }
}
class $e extends Z {
    _parse(e) {
        const {status: t, ctx: n} = this._processInputParams(e);
        if (n.common.async) {
            return (async () => {
                const e = await this._def.in._parseAsync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                return "aborted" === e.status ? I : "dirty" === e.status ? (t.dirty(),
                A(e.value)) : this._def.out._parseAsync({
                    data: e.value,
                    path: n.path,
                    parent: n
                })
            }
            )()
        }
        {
            const e = this._def.in._parseSync({
                data: n.data,
                path: n.path,
                parent: n
            });
            return "aborted" === e.status ? I : "dirty" === e.status ? (t.dirty(),
            {
                status: "dirty",
                value: e.value
            }) : this._def.out._parseSync({
                data: e.value,
                path: n.path,
                parent: n
            })
        }
    }
    static create(e, t) {
        return new $e({
            in: e,
            out: t,
            typeName: ze.ZodPipeline
        })
    }
}
class Fe extends Z {
    _parse(e) {
        const t = this._def.innerType._parse(e)
          , n = e => (R(e) && (e.value = Object.freeze(e.value)),
        e);
        return D(t) ? t.then(e => n(e)) : n(t)
    }
    unwrap() {
        return this._def.innerType
    }
}
function Ke(e, t={}, n) {
    return e ? he.create().superRefine( (r, a) => {
        var i, s;
        if (!e(r)) {
            const e = "function" == typeof t ? t(r) : "string" == typeof t ? {
                message: t
            } : t
              , o = null === (s = null !== (i = e.fatal) && void 0 !== i ? i : n) || void 0 === s || s
              , l = "string" == typeof e ? {
                message: e
            } : e;
            a.addIssue({
                code: "custom",
                ...l,
                fatal: o
            })
        }
    }
    ) : he.create()
}
Fe.create = (e, t) => new Fe({
    innerType: e,
    typeName: ze.ZodReadonly,
    ...G(t)
});
const qe = {
    object: ye.lazycreate
};
var ze, Ye;
(Ye = ze || (ze = {})).ZodString = "ZodString",
Ye.ZodNumber = "ZodNumber",
Ye.ZodNaN = "ZodNaN",
Ye.ZodBigInt = "ZodBigInt",
Ye.ZodBoolean = "ZodBoolean",
Ye.ZodDate = "ZodDate",
Ye.ZodSymbol = "ZodSymbol",
Ye.ZodUndefined = "ZodUndefined",
Ye.ZodNull = "ZodNull",
Ye.ZodAny = "ZodAny",
Ye.ZodUnknown = "ZodUnknown",
Ye.ZodNever = "ZodNever",
Ye.ZodVoid = "ZodVoid",
Ye.ZodArray = "ZodArray",
Ye.ZodObject = "ZodObject",
Ye.ZodUnion = "ZodUnion",
Ye.ZodDiscriminatedUnion = "ZodDiscriminatedUnion",
Ye.ZodIntersection = "ZodIntersection",
Ye.ZodTuple = "ZodTuple",
Ye.ZodRecord = "ZodRecord",
Ye.ZodMap = "ZodMap",
Ye.ZodSet = "ZodSet",
Ye.ZodFunction = "ZodFunction",
Ye.ZodLazy = "ZodLazy",
Ye.ZodLiteral = "ZodLiteral",
Ye.ZodEnum = "ZodEnum",
Ye.ZodEffects = "ZodEffects",
Ye.ZodNativeEnum = "ZodNativeEnum",
Ye.ZodOptional = "ZodOptional",
Ye.ZodNullable = "ZodNullable",
Ye.ZodDefault = "ZodDefault",
Ye.ZodCatch = "ZodCatch",
Ye.ZodPromise = "ZodPromise",
Ye.ZodBranded = "ZodBranded",
Ye.ZodPipeline = "ZodPipeline",
Ye.ZodReadonly = "ZodReadonly";
const We = ae.create
  , Xe = se.create
  , Je = Be.create
  , Qe = oe.create
  , et = le.create
  , tt = ue.create
  , nt = ce.create
  , rt = de.create
  , at = pe.create
  , it = he.create
  , st = fe.create
  , ot = me.create
  , lt = _e.create
  , ut = ge.create
  , ct = ye.create
  , dt = ye.strictCreate
  , pt = Ee.create
  , ht = be.create
  , ft = Ie.create
  , mt = Ae.create
  , _t = Ne.create
  , gt = we.create
  , vt = Oe.create
  , yt = Re.create
  , Et = De.create
  , Tt = Ce.create
  , bt = Le.create
  , St = Ue.create
  , It = xe.create
  , At = Me.create
  , Nt = Pe.create
  , wt = je.create
  , Ot = Me.createWithPreprocess
  , Rt = $e.create
  , Dt = {
    string: e => ae.create({
        ...e,
        coerce: !0
    }),
    number: e => se.create({
        ...e,
        coerce: !0
    }),
    boolean: e => le.create({
        ...e,
        coerce: !0
    }),
    bigint: e => oe.create({
        ...e,
        coerce: !0
    }),
    date: e => ue.create({
        ...e,
        coerce: !0
    })
}
  , Ct = I;
var kt, Lt = Object.freeze({
    __proto__: null,
    defaultErrorMap: v,
    setErrorMap: function(e) {
        y = e
    },
    getErrorMap: E,
    makeIssue: T,
    EMPTY_PATH: [],
    addIssueToContext: b,
    ParseStatus: S,
    INVALID: I,
    DIRTY: A,
    OK: N,
    isAborted: w,
    isDirty: O,
    isValid: R,
    isAsync: D,
    get util() {
        return u
    },
    get objectUtil() {
        return d
    },
    ZodParsedType: f,
    getParsedType: m,
    ZodType: Z,
    datetimeRegex: ne,
    ZodString: ae,
    ZodNumber: se,
    ZodBigInt: oe,
    ZodBoolean: le,
    ZodDate: ue,
    ZodSymbol: ce,
    ZodUndefined: de,
    ZodNull: pe,
    ZodAny: he,
    ZodUnknown: fe,
    ZodNever: me,
    ZodVoid: _e,
    ZodArray: ge,
    ZodObject: ye,
    ZodUnion: Ee,
    ZodDiscriminatedUnion: be,
    ZodIntersection: Ie,
    ZodTuple: Ae,
    ZodRecord: Ne,
    ZodMap: we,
    ZodSet: Oe,
    ZodFunction: Re,
    ZodLazy: De,
    ZodLiteral: Ce,
    ZodEnum: Le,
    ZodNativeEnum: Ue,
    ZodPromise: xe,
    ZodEffects: Me,
    ZodTransformer: Me,
    ZodOptional: Pe,
    ZodNullable: je,
    ZodDefault: Ge,
    ZodCatch: Ze,
    ZodNaN: Be,
    BRAND: He,
    ZodBranded: Ve,
    ZodPipeline: $e,
    ZodReadonly: Fe,
    custom: Ke,
    Schema: Z,
    ZodSchema: Z,
    late: qe,
    get ZodFirstPartyTypeKind() {
        return ze
    },
    coerce: Dt,
    any: it,
    array: ut,
    bigint: Qe,
    boolean: et,
    date: tt,
    discriminatedUnion: ht,
    effect: At,
    enum: bt,
    function: yt,
    instanceof: (e, t={
        message: `Input not instance of ${e.name}`
    }) => Ke(t => t instanceof e, t),
    intersection: ft,
    lazy: Et,
    literal: Tt,
    map: gt,
    nan: Je,
    nativeEnum: St,
    never: ot,
    null: at,
    nullable: wt,
    number: Xe,
    object: ct,
    oboolean: () => et().optional(),
    onumber: () => Xe().optional(),
    optional: Nt,
    ostring: () => We().optional(),
    pipeline: Rt,
    preprocess: Ot,
    promise: It,
    record: _t,
    set: vt,
    strictObject: dt,
    string: We,
    symbol: nt,
    transformer: At,
    tuple: mt,
    undefined: rt,
    union: pt,
    unknown: st,
    void: lt,
    NEVER: Ct,
    ZodIssueCode: _,
    quotelessJson: e => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:"),
    ZodError: g
}), Ut = {
    exports: {}
};
var xt, Mt, Pt = s((kt || (kt = 1,
xt = Ut,
Mt = function(e) {
    var t = 1e7
      , n = 9007199254740992
      , r = d(n)
      , a = "0123456789abcdefghijklmnopqrstuvwxyz"
      , i = "function" == typeof BigInt;
    function s(e, t, n, r) {
        return void 0 === e ? s[0] : void 0 === t || 10 === +t && !n ? z(e) : V(e, t, n, r)
    }
    function o(e, t) {
        this.value = e,
        this.sign = t,
        this.isSmall = !1
    }
    function l(e) {
        this.value = e,
        this.sign = e < 0,
        this.isSmall = !0
    }
    function u(e) {
        this.value = e
    }
    function c(e) {
        return -n < e && e < n
    }
    function d(e) {
        return e < 1e7 ? [e] : e < 1e14 ? [e % 1e7, Math.floor(e / 1e7)] : [e % 1e7, Math.floor(e / 1e7) % 1e7, Math.floor(e / 1e14)]
    }
    function p(e) {
        h(e);
        var n = e.length;
        if (n < 4 && R(e, r) < 0)
            switch (n) {
            case 0:
                return 0;
            case 1:
                return e[0];
            case 2:
                return e[0] + e[1] * t;
            default:
                return e[0] + (e[1] + e[2] * t) * t
            }
        return e
    }
    function h(e) {
        for (var t = e.length; 0 === e[--t]; )
            ;
        e.length = t + 1
    }
    function f(e) {
        for (var t = new Array(e), n = -1; ++n < e; )
            t[n] = 0;
        return t
    }
    function m(e) {
        return e > 0 ? Math.floor(e) : Math.ceil(e)
    }
    function _(e, n) {
        var r, a, i = e.length, s = n.length, o = new Array(i), l = 0, u = t;
        for (a = 0; a < s; a++)
            l = (r = e[a] + n[a] + l) >= u ? 1 : 0,
            o[a] = r - l * u;
        for (; a < i; )
            l = (r = e[a] + l) === u ? 1 : 0,
            o[a++] = r - l * u;
        return l > 0 && o.push(l),
        o
    }
    function g(e, t) {
        return e.length >= t.length ? _(e, t) : _(t, e)
    }
    function v(e, n) {
        var r, a, i = e.length, s = new Array(i), o = t;
        for (a = 0; a < i; a++)
            r = e[a] - o + n,
            n = Math.floor(r / o),
            s[a] = r - n * o,
            n += 1;
        for (; n > 0; )
            s[a++] = n % o,
            n = Math.floor(n / o);
        return s
    }
    function y(e, n) {
        var r, a, i = e.length, s = n.length, o = new Array(i), l = 0, u = t;
        for (r = 0; r < s; r++)
            (a = e[r] - l - n[r]) < 0 ? (a += u,
            l = 1) : l = 0,
            o[r] = a;
        for (r = s; r < i; r++) {
            if (!((a = e[r] - l) < 0)) {
                o[r++] = a;
                break
            }
            a += u,
            o[r] = a
        }
        for (; r < i; r++)
            o[r] = e[r];
        return h(o),
        o
    }
    function E(e, n, r) {
        var a, i, s = e.length, u = new Array(s), c = -n, d = t;
        for (a = 0; a < s; a++)
            i = e[a] + c,
            c = Math.floor(i / d),
            i %= d,
            u[a] = i < 0 ? i + d : i;
        return "number" == typeof (u = p(u)) ? (r && (u = -u),
        new l(u)) : new o(u,r)
    }
    function T(e, n) {
        var r, a, i, s, o = e.length, l = n.length, u = f(o + l), c = t;
        for (i = 0; i < o; ++i) {
            s = e[i];
            for (var d = 0; d < l; ++d)
                r = s * n[d] + u[i + d],
                a = Math.floor(r / c),
                u[i + d] = r - a * c,
                u[i + d + 1] += a
        }
        return h(u),
        u
    }
    function b(e, n) {
        var r, a, i = e.length, s = new Array(i), o = t, l = 0;
        for (a = 0; a < i; a++)
            r = e[a] * n + l,
            l = Math.floor(r / o),
            s[a] = r - l * o;
        for (; l > 0; )
            s[a++] = l % o,
            l = Math.floor(l / o);
        return s
    }
    function S(e, t) {
        for (var n = []; t-- > 0; )
            n.push(0);
        return n.concat(e)
    }
    function I(e, t) {
        var n = Math.max(e.length, t.length);
        if (n <= 30)
            return T(e, t);
        n = Math.ceil(n / 2);
        var r = e.slice(n)
          , a = e.slice(0, n)
          , i = t.slice(n)
          , s = t.slice(0, n)
          , o = I(a, s)
          , l = I(r, i)
          , u = I(g(a, r), g(s, i))
          , c = g(g(o, S(y(y(u, o), l), n)), S(l, 2 * n));
        return h(c),
        c
    }
    function A(e, n, r) {
        return new o(e < t ? b(n, e) : T(n, d(e)),r)
    }
    function N(e) {
        var n, r, a, i, s = e.length, o = f(s + s), l = t;
        for (a = 0; a < s; a++) {
            r = 0 - (i = e[a]) * i;
            for (var u = a; u < s; u++)
                n = i * e[u] * 2 + o[a + u] + r,
                r = Math.floor(n / l),
                o[a + u] = n - r * l;
            o[a + s] = r
        }
        return h(o),
        o
    }
    function w(e, n) {
        var r, a, i, s, o = e.length, l = f(o), u = t;
        for (i = 0,
        r = o - 1; r >= 0; --r)
            i = (s = i * u + e[r]) - (a = m(s / n)) * n,
            l[r] = 0 | a;
        return [l, 0 | i]
    }
    function O(e, n) {
        var r, a = z(n);
        if (i)
            return [new u(e.value / a.value), new u(e.value % a.value)];
        var c, _ = e.value, g = a.value;
        if (0 === g)
            throw new Error("Cannot divide by zero");
        if (e.isSmall)
            return a.isSmall ? [new l(m(_ / g)), new l(_ % g)] : [s[0], e];
        if (a.isSmall) {
            if (1 === g)
                return [e, s[0]];
            if (-1 == g)
                return [e.negate(), s[0]];
            var v = Math.abs(g);
            if (v < t) {
                c = p((r = w(_, v))[0]);
                var E = r[1];
                return e.sign && (E = -E),
                "number" == typeof c ? (e.sign !== a.sign && (c = -c),
                [new l(c), new l(E)]) : [new o(c,e.sign !== a.sign), new l(E)]
            }
            g = d(v)
        }
        var T = R(_, g);
        if (-1 === T)
            return [s[0], e];
        if (0 === T)
            return [s[e.sign === a.sign ? 1 : -1], s[0]];
        r = _.length + g.length <= 200 ? function(e, n) {
            var r, a, i, s, o, l, u, c = e.length, d = n.length, h = t, m = f(n.length), _ = n[d - 1], g = Math.ceil(h / (2 * _)), v = b(e, g), y = b(n, g);
            for (v.length <= c && v.push(0),
            y.push(0),
            _ = y[d - 1],
            a = c - d; a >= 0; a--) {
                for (r = h - 1,
                v[a + d] !== _ && (r = Math.floor((v[a + d] * h + v[a + d - 1]) / _)),
                i = 0,
                s = 0,
                l = y.length,
                o = 0; o < l; o++)
                    i += r * y[o],
                    u = Math.floor(i / h),
                    s += v[a + o] - (i - u * h),
                    i = u,
                    s < 0 ? (v[a + o] = s + h,
                    s = -1) : (v[a + o] = s,
                    s = 0);
                for (; 0 !== s; ) {
                    for (r -= 1,
                    i = 0,
                    o = 0; o < l; o++)
                        (i += v[a + o] - h + y[o]) < 0 ? (v[a + o] = i + h,
                        i = 0) : (v[a + o] = i,
                        i = 1);
                    s += i
                }
                m[a] = r
            }
            return v = w(v, g)[0],
            [p(m), p(v)]
        }(_, g) : function(e, n) {
            for (var r, a, i, s, o, l = e.length, u = n.length, c = [], d = [], f = t; l; )
                if (d.unshift(e[--l]),
                h(d),
                R(d, n) < 0)
                    c.push(0);
                else {
                    i = d[(a = d.length) - 1] * f + d[a - 2],
                    s = n[u - 1] * f + n[u - 2],
                    a > u && (i = (i + 1) * f),
                    r = Math.ceil(i / s);
                    do {
                        if (R(o = b(n, r), d) <= 0)
                            break;
                        r--
                    } while (r);
                    c.push(r),
                    d = y(d, o)
                }
            return c.reverse(),
            [p(c), p(d)]
        }(_, g),
        c = r[0];
        var S = e.sign !== a.sign
          , I = r[1]
          , A = e.sign;
        return "number" == typeof c ? (S && (c = -c),
        c = new l(c)) : c = new o(c,S),
        "number" == typeof I ? (A && (I = -I),
        I = new l(I)) : I = new o(I,A),
        [c, I]
    }
    function R(e, t) {
        if (e.length !== t.length)
            return e.length > t.length ? 1 : -1;
        for (var n = e.length - 1; n >= 0; n--)
            if (e[n] !== t[n])
                return e[n] > t[n] ? 1 : -1;
        return 0
    }
    function D(e) {
        var t = e.abs();
        return !t.isUnit() && (!!(t.equals(2) || t.equals(3) || t.equals(5)) || !(t.isEven() || t.isDivisibleBy(3) || t.isDivisibleBy(5)) && (!!t.lesser(49) || void 0))
    }
    function C(e, t) {
        for (var n, r, a, i = e.prev(), s = i, o = 0; s.isEven(); )
            s = s.divide(2),
            o++;
        e: for (r = 0; r < t.length; r++)
            if (!e.lesser(t[r]) && !(a = Mt(t[r]).modPow(s, e)).isUnit() && !a.equals(i)) {
                for (n = o - 1; 0 != n; n--) {
                    if ((a = a.square().mod(e)).isUnit())
                        return !1;
                    if (a.equals(i))
                        continue e
                }
                return !1
            }
        return !0
    }
    o.prototype = Object.create(s.prototype),
    l.prototype = Object.create(s.prototype),
    u.prototype = Object.create(s.prototype),
    o.prototype.add = function(e) {
        var t = z(e);
        if (this.sign !== t.sign)
            return this.subtract(t.negate());
        var n = this.value
          , r = t.value;
        return t.isSmall ? new o(v(n, Math.abs(r)),this.sign) : new o(g(n, r),this.sign)
    }
    ,
    o.prototype.plus = o.prototype.add,
    l.prototype.add = function(e) {
        var t = z(e)
          , n = this.value;
        if (n < 0 !== t.sign)
            return this.subtract(t.negate());
        var r = t.value;
        if (t.isSmall) {
            if (c(n + r))
                return new l(n + r);
            r = d(Math.abs(r))
        }
        return new o(v(r, Math.abs(n)),n < 0)
    }
    ,
    l.prototype.plus = l.prototype.add,
    u.prototype.add = function(e) {
        return new u(this.value + z(e).value)
    }
    ,
    u.prototype.plus = u.prototype.add,
    o.prototype.subtract = function(e) {
        var t = z(e);
        if (this.sign !== t.sign)
            return this.add(t.negate());
        var n = this.value
          , r = t.value;
        return t.isSmall ? E(n, Math.abs(r), this.sign) : function(e, t, n) {
            var r;
            return R(e, t) >= 0 ? r = y(e, t) : (r = y(t, e),
            n = !n),
            "number" == typeof (r = p(r)) ? (n && (r = -r),
            new l(r)) : new o(r,n)
        }(n, r, this.sign)
    }
    ,
    o.prototype.minus = o.prototype.subtract,
    l.prototype.subtract = function(e) {
        var t = z(e)
          , n = this.value;
        if (n < 0 !== t.sign)
            return this.add(t.negate());
        var r = t.value;
        return t.isSmall ? new l(n - r) : E(r, Math.abs(n), n >= 0)
    }
    ,
    l.prototype.minus = l.prototype.subtract,
    u.prototype.subtract = function(e) {
        return new u(this.value - z(e).value)
    }
    ,
    u.prototype.minus = u.prototype.subtract,
    o.prototype.negate = function() {
        return new o(this.value,!this.sign)
    }
    ,
    l.prototype.negate = function() {
        var e = this.sign
          , t = new l(-this.value);
        return t.sign = !e,
        t
    }
    ,
    u.prototype.negate = function() {
        return new u(-this.value)
    }
    ,
    o.prototype.abs = function() {
        return new o(this.value,!1)
    }
    ,
    l.prototype.abs = function() {
        return new l(Math.abs(this.value))
    }
    ,
    u.prototype.abs = function() {
        return new u(this.value >= 0 ? this.value : -this.value)
    }
    ,
    o.prototype.multiply = function(e) {
        var n, r, a, i = z(e), l = this.value, u = i.value, c = this.sign !== i.sign;
        if (i.isSmall) {
            if (0 === u)
                return s[0];
            if (1 === u)
                return this;
            if (-1 === u)
                return this.negate();
            if ((n = Math.abs(u)) < t)
                return new o(b(l, n),c);
            u = d(n)
        }
        return r = l.length,
        a = u.length,
        new o(-.012 * r - .012 * a + 15e-6 * r * a > 0 ? I(l, u) : T(l, u),c)
    }
    ,
    o.prototype.times = o.prototype.multiply,
    l.prototype._multiplyBySmall = function(e) {
        return c(e.value * this.value) ? new l(e.value * this.value) : A(Math.abs(e.value), d(Math.abs(this.value)), this.sign !== e.sign)
    }
    ,
    o.prototype._multiplyBySmall = function(e) {
        return 0 === e.value ? s[0] : 1 === e.value ? this : -1 === e.value ? this.negate() : A(Math.abs(e.value), this.value, this.sign !== e.sign)
    }
    ,
    l.prototype.multiply = function(e) {
        return z(e)._multiplyBySmall(this)
    }
    ,
    l.prototype.times = l.prototype.multiply,
    u.prototype.multiply = function(e) {
        return new u(this.value * z(e).value)
    }
    ,
    u.prototype.times = u.prototype.multiply,
    o.prototype.square = function() {
        return new o(N(this.value),!1)
    }
    ,
    l.prototype.square = function() {
        var e = this.value * this.value;
        return c(e) ? new l(e) : new o(N(d(Math.abs(this.value))),!1)
    }
    ,
    u.prototype.square = function(e) {
        return new u(this.value * this.value)
    }
    ,
    o.prototype.divmod = function(e) {
        var t = O(this, e);
        return {
            quotient: t[0],
            remainder: t[1]
        }
    }
    ,
    u.prototype.divmod = l.prototype.divmod = o.prototype.divmod,
    o.prototype.divide = function(e) {
        return O(this, e)[0]
    }
    ,
    u.prototype.over = u.prototype.divide = function(e) {
        return new u(this.value / z(e).value)
    }
    ,
    l.prototype.over = l.prototype.divide = o.prototype.over = o.prototype.divide,
    o.prototype.mod = function(e) {
        return O(this, e)[1]
    }
    ,
    u.prototype.mod = u.prototype.remainder = function(e) {
        return new u(this.value % z(e).value)
    }
    ,
    l.prototype.remainder = l.prototype.mod = o.prototype.remainder = o.prototype.mod,
    o.prototype.pow = function(e) {
        var t, n, r, a = z(e), i = this.value, o = a.value;
        if (0 === o)
            return s[1];
        if (0 === i)
            return s[0];
        if (1 === i)
            return s[1];
        if (-1 === i)
            return a.isEven() ? s[1] : s[-1];
        if (a.sign)
            return s[0];
        if (!a.isSmall)
            throw new Error("The exponent " + a.toString() + " is too large.");
        if (this.isSmall && c(t = Math.pow(i, o)))
            return new l(m(t));
        for (n = this,
        r = s[1]; !0 & o && (r = r.times(n),
        --o),
        0 !== o; )
            o /= 2,
            n = n.square();
        return r
    }
    ,
    l.prototype.pow = o.prototype.pow,
    u.prototype.pow = function(e) {
        var t = z(e)
          , n = this.value
          , r = t.value
          , a = BigInt(0)
          , i = BigInt(1)
          , o = BigInt(2);
        if (r === a)
            return s[1];
        if (n === a)
            return s[0];
        if (n === i)
            return s[1];
        if (n === BigInt(-1))
            return t.isEven() ? s[1] : s[-1];
        if (t.isNegative())
            return new u(a);
        for (var l = this, c = s[1]; (r & i) === i && (c = c.times(l),
        --r),
        r !== a; )
            r /= o,
            l = l.square();
        return c
    }
    ,
    o.prototype.modPow = function(e, t) {
        if (e = z(e),
        (t = z(t)).isZero())
            throw new Error("Cannot take modPow with modulus 0");
        var n = s[1]
          , r = this.mod(t);
        for (e.isNegative() && (e = e.multiply(s[-1]),
        r = r.modInv(t)); e.isPositive(); ) {
            if (r.isZero())
                return s[0];
            e.isOdd() && (n = n.multiply(r).mod(t)),
            e = e.divide(2),
            r = r.square().mod(t)
        }
        return n
    }
    ,
    u.prototype.modPow = l.prototype.modPow = o.prototype.modPow,
    o.prototype.compareAbs = function(e) {
        var t = z(e)
          , n = this.value
          , r = t.value;
        return t.isSmall ? 1 : R(n, r)
    }
    ,
    l.prototype.compareAbs = function(e) {
        var t = z(e)
          , n = Math.abs(this.value)
          , r = t.value;
        return t.isSmall ? n === (r = Math.abs(r)) ? 0 : n > r ? 1 : -1 : -1
    }
    ,
    u.prototype.compareAbs = function(e) {
        var t = this.value
          , n = z(e).value;
        return (t = t >= 0 ? t : -t) === (n = n >= 0 ? n : -n) ? 0 : t > n ? 1 : -1
    }
    ,
    o.prototype.compare = function(e) {
        if (e === 1 / 0)
            return -1;
        if (e === -1 / 0)
            return 1;
        var t = z(e)
          , n = this.value
          , r = t.value;
        return this.sign !== t.sign ? t.sign ? 1 : -1 : t.isSmall ? this.sign ? -1 : 1 : R(n, r) * (this.sign ? -1 : 1)
    }
    ,
    o.prototype.compareTo = o.prototype.compare,
    l.prototype.compare = function(e) {
        if (e === 1 / 0)
            return -1;
        if (e === -1 / 0)
            return 1;
        var t = z(e)
          , n = this.value
          , r = t.value;
        return t.isSmall ? n == r ? 0 : n > r ? 1 : -1 : n < 0 !== t.sign ? n < 0 ? -1 : 1 : n < 0 ? 1 : -1
    }
    ,
    l.prototype.compareTo = l.prototype.compare,
    u.prototype.compare = function(e) {
        if (e === 1 / 0)
            return -1;
        if (e === -1 / 0)
            return 1;
        var t = this.value
          , n = z(e).value;
        return t === n ? 0 : t > n ? 1 : -1
    }
    ,
    u.prototype.compareTo = u.prototype.compare,
    o.prototype.equals = function(e) {
        return 0 === this.compare(e)
    }
    ,
    u.prototype.eq = u.prototype.equals = l.prototype.eq = l.prototype.equals = o.prototype.eq = o.prototype.equals,
    o.prototype.notEquals = function(e) {
        return 0 !== this.compare(e)
    }
    ,
    u.prototype.neq = u.prototype.notEquals = l.prototype.neq = l.prototype.notEquals = o.prototype.neq = o.prototype.notEquals,
    o.prototype.greater = function(e) {
        return this.compare(e) > 0
    }
    ,
    u.prototype.gt = u.prototype.greater = l.prototype.gt = l.prototype.greater = o.prototype.gt = o.prototype.greater,
    o.prototype.lesser = function(e) {
        return this.compare(e) < 0
    }
    ,
    u.prototype.lt = u.prototype.lesser = l.prototype.lt = l.prototype.lesser = o.prototype.lt = o.prototype.lesser,
    o.prototype.greaterOrEquals = function(e) {
        return this.compare(e) >= 0
    }
    ,
    u.prototype.geq = u.prototype.greaterOrEquals = l.prototype.geq = l.prototype.greaterOrEquals = o.prototype.geq = o.prototype.greaterOrEquals,
    o.prototype.lesserOrEquals = function(e) {
        return this.compare(e) <= 0
    }
    ,
    u.prototype.leq = u.prototype.lesserOrEquals = l.prototype.leq = l.prototype.lesserOrEquals = o.prototype.leq = o.prototype.lesserOrEquals,
    o.prototype.isEven = function() {
        return !(1 & this.value[0])
    }
    ,
    l.prototype.isEven = function() {
        return !(1 & this.value)
    }
    ,
    u.prototype.isEven = function() {
        return (this.value & BigInt(1)) === BigInt(0)
    }
    ,
    o.prototype.isOdd = function() {
        return !(1 & ~this.value[0])
    }
    ,
    l.prototype.isOdd = function() {
        return !(1 & ~this.value)
    }
    ,
    u.prototype.isOdd = function() {
        return (this.value & BigInt(1)) === BigInt(1)
    }
    ,
    o.prototype.isPositive = function() {
        return !this.sign
    }
    ,
    l.prototype.isPositive = function() {
        return this.value > 0
    }
    ,
    u.prototype.isPositive = l.prototype.isPositive,
    o.prototype.isNegative = function() {
        return this.sign
    }
    ,
    l.prototype.isNegative = function() {
        return this.value < 0
    }
    ,
    u.prototype.isNegative = l.prototype.isNegative,
    o.prototype.isUnit = function() {
        return !1
    }
    ,
    l.prototype.isUnit = function() {
        return 1 === Math.abs(this.value)
    }
    ,
    u.prototype.isUnit = function() {
        return this.abs().value === BigInt(1)
    }
    ,
    o.prototype.isZero = function() {
        return !1
    }
    ,
    l.prototype.isZero = function() {
        return 0 === this.value
    }
    ,
    u.prototype.isZero = function() {
        return this.value === BigInt(0)
    }
    ,
    o.prototype.isDivisibleBy = function(e) {
        var t = z(e);
        return !t.isZero() && (!!t.isUnit() || (0 === t.compareAbs(2) ? this.isEven() : this.mod(t).isZero()))
    }
    ,
    u.prototype.isDivisibleBy = l.prototype.isDivisibleBy = o.prototype.isDivisibleBy,
    o.prototype.isPrime = function(t) {
        var n = D(this);
        if (n !== e)
            return n;
        var r = this.abs()
          , a = r.bitLength();
        if (a <= 64)
            return C(r, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
        for (var i = Math.log(2) * a.toJSNumber(), s = Math.ceil(!0 === t ? 2 * Math.pow(i, 2) : i), o = [], l = 0; l < s; l++)
            o.push(Mt(l + 2));
        return C(r, o)
    }
    ,
    u.prototype.isPrime = l.prototype.isPrime = o.prototype.isPrime,
    o.prototype.isProbablePrime = function(t, n) {
        var r = D(this);
        if (r !== e)
            return r;
        for (var a = this.abs(), i = t === e ? 5 : t, s = [], o = 0; o < i; o++)
            s.push(Mt.randBetween(2, a.minus(2), n));
        return C(a, s)
    }
    ,
    u.prototype.isProbablePrime = l.prototype.isProbablePrime = o.prototype.isProbablePrime,
    o.prototype.modInv = function(e) {
        for (var t, n, r, a = Mt.zero, i = Mt.one, s = z(e), o = this.abs(); !o.isZero(); )
            t = s.divide(o),
            n = a,
            r = s,
            a = i,
            s = o,
            i = n.subtract(t.multiply(i)),
            o = r.subtract(t.multiply(o));
        if (!s.isUnit())
            throw new Error(this.toString() + " and " + e.toString() + " are not co-prime");
        return -1 === a.compare(0) && (a = a.add(e)),
        this.isNegative() ? a.negate() : a
    }
    ,
    u.prototype.modInv = l.prototype.modInv = o.prototype.modInv,
    o.prototype.next = function() {
        var e = this.value;
        return this.sign ? E(e, 1, this.sign) : new o(v(e, 1),this.sign)
    }
    ,
    l.prototype.next = function() {
        var e = this.value;
        return e + 1 < n ? new l(e + 1) : new o(r,!1)
    }
    ,
    u.prototype.next = function() {
        return new u(this.value + BigInt(1))
    }
    ,
    o.prototype.prev = function() {
        var e = this.value;
        return this.sign ? new o(v(e, 1),!0) : E(e, 1, this.sign)
    }
    ,
    l.prototype.prev = function() {
        var e = this.value;
        return e - 1 > -n ? new l(e - 1) : new o(r,!0)
    }
    ,
    u.prototype.prev = function() {
        return new u(this.value - BigInt(1))
    }
    ;
    for (var k = [1]; 2 * k[k.length - 1] <= t; )
        k.push(2 * k[k.length - 1]);
    var L = k.length
      , U = k[L - 1];
    function x(e) {
        return Math.abs(e) <= t
    }
    function M(e, t, n) {
        t = z(t);
        for (var r = e.isNegative(), a = t.isNegative(), i = r ? e.not() : e, s = a ? t.not() : t, o = 0, l = 0, u = null, c = null, d = []; !i.isZero() || !s.isZero(); )
            o = (u = O(i, U))[1].toJSNumber(),
            r && (o = U - 1 - o),
            l = (c = O(s, U))[1].toJSNumber(),
            a && (l = U - 1 - l),
            i = u[0],
            s = c[0],
            d.push(n(o, l));
        for (var p = 0 !== n(r ? 1 : 0, a ? 1 : 0) ? Mt(-1) : Mt(0), h = d.length - 1; h >= 0; h -= 1)
            p = p.multiply(U).add(Mt(d[h]));
        return p
    }
    o.prototype.shiftLeft = function(e) {
        var t = z(e).toJSNumber();
        if (!x(t))
            throw new Error(String(t) + " is too large for shifting.");
        if (t < 0)
            return this.shiftRight(-t);
        var n = this;
        if (n.isZero())
            return n;
        for (; t >= L; )
            n = n.multiply(U),
            t -= L - 1;
        return n.multiply(k[t])
    }
    ,
    u.prototype.shiftLeft = l.prototype.shiftLeft = o.prototype.shiftLeft,
    o.prototype.shiftRight = function(e) {
        var t, n = z(e).toJSNumber();
        if (!x(n))
            throw new Error(String(n) + " is too large for shifting.");
        if (n < 0)
            return this.shiftLeft(-n);
        for (var r = this; n >= L; ) {
            if (r.isZero() || r.isNegative() && r.isUnit())
                return r;
            r = (t = O(r, U))[1].isNegative() ? t[0].prev() : t[0],
            n -= L - 1
        }
        return (t = O(r, k[n]))[1].isNegative() ? t[0].prev() : t[0]
    }
    ,
    u.prototype.shiftRight = l.prototype.shiftRight = o.prototype.shiftRight,
    o.prototype.not = function() {
        return this.negate().prev()
    }
    ,
    u.prototype.not = l.prototype.not = o.prototype.not,
    o.prototype.and = function(e) {
        return M(this, e, function(e, t) {
            return e & t
        })
    }
    ,
    u.prototype.and = l.prototype.and = o.prototype.and,
    o.prototype.or = function(e) {
        return M(this, e, function(e, t) {
            return e | t
        })
    }
    ,
    u.prototype.or = l.prototype.or = o.prototype.or,
    o.prototype.xor = function(e) {
        return M(this, e, function(e, t) {
            return e ^ t
        })
    }
    ,
    u.prototype.xor = l.prototype.xor = o.prototype.xor;
    var P = 1 << 30;
    function j(e) {
        var n = e.value
          , r = "number" == typeof n ? n | P : "bigint" == typeof n ? n | BigInt(P) : n[0] + n[1] * t | 1073758208;
        return r & -r
    }
    function G(e, t) {
        if (t.compareTo(e) <= 0) {
            var n = G(e, t.square(t))
              , r = n.p
              , a = n.e
              , i = r.multiply(t);
            return i.compareTo(e) <= 0 ? {
                p: i,
                e: 2 * a + 1
            } : {
                p: r,
                e: 2 * a
            }
        }
        return {
            p: Mt(1),
            e: 0
        }
    }
    function Z(e, t) {
        return e = z(e),
        t = z(t),
        e.greater(t) ? e : t
    }
    function B(e, t) {
        return e = z(e),
        t = z(t),
        e.lesser(t) ? e : t
    }
    function H(e, t) {
        if (e = z(e).abs(),
        t = z(t).abs(),
        e.equals(t))
            return e;
        if (e.isZero())
            return t;
        if (t.isZero())
            return e;
        for (var n, r, a = s[1]; e.isEven() && t.isEven(); )
            n = B(j(e), j(t)),
            e = e.divide(n),
            t = t.divide(n),
            a = a.multiply(n);
        for (; e.isEven(); )
            e = e.divide(j(e));
        do {
            for (; t.isEven(); )
                t = t.divide(j(t));
            e.greater(t) && (r = t,
            t = e,
            e = r),
            t = t.subtract(e)
        } while (!t.isZero());
        return a.isUnit() ? e : e.multiply(a)
    }
    o.prototype.bitLength = function() {
        var e = this;
        return e.compareTo(Mt(0)) < 0 && (e = e.negate().subtract(Mt(1))),
        0 === e.compareTo(Mt(0)) ? Mt(0) : Mt(G(e, Mt(2)).e).add(Mt(1))
    }
    ,
    u.prototype.bitLength = l.prototype.bitLength = o.prototype.bitLength;
    var V = function(e, t, n, r) {
        n = n || a,
        e = String(e),
        r || (e = e.toLowerCase(),
        n = n.toLowerCase());
        var i, s = e.length, o = Math.abs(t), l = {};
        for (i = 0; i < n.length; i++)
            l[n[i]] = i;
        for (i = 0; i < s; i++)
            if ("-" !== (d = e[i]) && d in l && l[d] >= o) {
                if ("1" === d && 1 === o)
                    continue;
                throw new Error(d + " is not a valid digit in base " + t + ".")
            }
        t = z(t);
        var u = []
          , c = "-" === e[0];
        for (i = c ? 1 : 0; i < e.length; i++) {
            var d;
            if ((d = e[i])in l)
                u.push(z(l[d]));
            else {
                if ("<" !== d)
                    throw new Error(d + " is not a valid character");
                var p = i;
                do {
                    i++
                } while (">" !== e[i] && i < e.length);
                u.push(z(e.slice(p + 1, i)))
            }
        }
        return $(u, t, c)
    };
    function $(e, t, n) {
        var r, a = s[0], i = s[1];
        for (r = e.length - 1; r >= 0; r--)
            a = a.add(e[r].times(i)),
            i = i.times(t);
        return n ? a.negate() : a
    }
    function F(e, t) {
        if ((t = Mt(t)).isZero()) {
            if (e.isZero())
                return {
                    value: [0],
                    isNegative: !1
                };
            throw new Error("Cannot convert nonzero numbers to base 0.")
        }
        if (t.equals(-1)) {
            if (e.isZero())
                return {
                    value: [0],
                    isNegative: !1
                };
            if (e.isNegative())
                return {
                    value: [].concat.apply([], Array.apply(null, Array(-e.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                    isNegative: !1
                };
            var n = Array.apply(null, Array(e.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return n.unshift([1]),
            {
                value: [].concat.apply([], n),
                isNegative: !1
            }
        }
        var r = !1;
        if (e.isNegative() && t.isPositive() && (r = !0,
        e = e.abs()),
        t.isUnit())
            return e.isZero() ? {
                value: [0],
                isNegative: !1
            } : {
                value: Array.apply(null, Array(e.toJSNumber())).map(Number.prototype.valueOf, 1),
                isNegative: r
            };
        for (var a, i = [], s = e; s.isNegative() || s.compareAbs(t) >= 0; ) {
            a = s.divmod(t),
            s = a.quotient;
            var o = a.remainder;
            o.isNegative() && (o = t.minus(o).abs(),
            s = s.next()),
            i.push(o.toJSNumber())
        }
        return i.push(s.toJSNumber()),
        {
            value: i.reverse(),
            isNegative: r
        }
    }
    function K(e, t, n) {
        var r = F(e, t);
        return (r.isNegative ? "-" : "") + r.value.map(function(e) {
            return function(e, t) {
                return e < (t = t || a).length ? t[e] : "<" + e + ">"
            }(e, n)
        }).join("")
    }
    function q(e) {
        if (c(+e)) {
            var t = +e;
            if (t === m(t))
                return i ? new u(BigInt(t)) : new l(t);
            throw new Error("Invalid integer: " + e)
        }
        var n = "-" === e[0];
        n && (e = e.slice(1));
        var r = e.split(/e/i);
        if (r.length > 2)
            throw new Error("Invalid integer: " + r.join("e"));
        if (2 === r.length) {
            var a = r[1];
            if ("+" === a[0] && (a = a.slice(1)),
            (a = +a) !== m(a) || !c(a))
                throw new Error("Invalid integer: " + a + " is not a valid exponent.");
            var s = r[0]
              , d = s.indexOf(".");
            if (d >= 0 && (a -= s.length - d - 1,
            s = s.slice(0, d) + s.slice(d + 1)),
            a < 0)
                throw new Error("Cannot include negative exponent part for integers");
            e = s += new Array(a + 1).join("0")
        }
        if (!/^([0-9][0-9]*)$/.test(e))
            throw new Error("Invalid integer: " + e);
        if (i)
            return new u(BigInt(n ? "-" + e : e));
        for (var p = [], f = e.length, _ = f - 7; f > 0; )
            p.push(+e.slice(_, f)),
            (_ -= 7) < 0 && (_ = 0),
            f -= 7;
        return h(p),
        new o(p,n)
    }
    function z(e) {
        return "number" == typeof e ? function(e) {
            if (i)
                return new u(BigInt(e));
            if (c(e)) {
                if (e !== m(e))
                    throw new Error(e + " is not an integer.");
                return new l(e)
            }
            return q(e.toString())
        }(e) : "string" == typeof e ? q(e) : "bigint" == typeof e ? new u(e) : e
    }
    o.prototype.toArray = function(e) {
        return F(this, e)
    }
    ,
    l.prototype.toArray = function(e) {
        return F(this, e)
    }
    ,
    u.prototype.toArray = function(e) {
        return F(this, e)
    }
    ,
    o.prototype.toString = function(t, n) {
        if (t === e && (t = 10),
        10 !== t || n)
            return K(this, t, n);
        for (var r, a = this.value, i = a.length, s = String(a[--i]); --i >= 0; )
            r = String(a[i]),
            s += "0000000".slice(r.length) + r;
        return (this.sign ? "-" : "") + s
    }
    ,
    l.prototype.toString = function(t, n) {
        return t === e && (t = 10),
        10 != t || n ? K(this, t, n) : String(this.value)
    }
    ,
    u.prototype.toString = l.prototype.toString,
    u.prototype.toJSON = o.prototype.toJSON = l.prototype.toJSON = function() {
        return this.toString()
    }
    ,
    o.prototype.valueOf = function() {
        return parseInt(this.toString(), 10)
    }
    ,
    o.prototype.toJSNumber = o.prototype.valueOf,
    l.prototype.valueOf = function() {
        return this.value
    }
    ,
    l.prototype.toJSNumber = l.prototype.valueOf,
    u.prototype.valueOf = u.prototype.toJSNumber = function() {
        return parseInt(this.toString(), 10)
    }
    ;
    for (var Y = 0; Y < 1e3; Y++)
        s[Y] = z(Y),
        Y > 0 && (s[-Y] = z(-Y));
    return s.one = s[1],
    s.zero = s[0],
    s.minusOne = s[-1],
    s.max = Z,
    s.min = B,
    s.gcd = H,
    s.lcm = function(e, t) {
        return e = z(e).abs(),
        t = z(t).abs(),
        e.divide(H(e, t)).multiply(t)
    }
    ,
    s.isInstance = function(e) {
        return e instanceof o || e instanceof l || e instanceof u
    }
    ,
    s.randBetween = function(e, n, r) {
        e = z(e),
        n = z(n);
        var a = r || Math.random
          , i = B(e, n)
          , o = Z(e, n).subtract(i).add(1);
        if (o.isSmall)
            return i.add(Math.floor(a() * o));
        for (var l = F(o, t).value, u = [], c = !0, d = 0; d < l.length; d++) {
            var p = c ? l[d] + (d + 1 < l.length ? l[d + 1] / t : 0) : t
              , h = m(a() * p);
            u.push(h),
            h < l[d] && (c = !1)
        }
        return i.add(s.fromArray(u, t, !1))
    }
    ,
    s.fromArray = function(e, t, n) {
        return $(e.map(z), z(t || 10), n)
    }
    ,
    s
}(),
xt.hasOwnProperty("exports") && (xt.exports = Mt)),
Ut.exports));
function jt(e, t, n) {
    let r = 0;
    for (let a = 0; a < n; a++) {
        const n = e[t + a];
        if (void 0 === n)
            break;
        r += n * 16 ** a
    }
    return r
}
function Gt(e) {
    const t = [];
    for (let n = 0; n < e.length; n++) {
        let r = Number(e[n]);
        for (let e = 0; r || e < t.length; e++)
            r += 10 * (t[e] || 0),
            t[e] = r % 16,
            r = (r - t[e]) / 16
    }
    return t
}
class Zt {
    static fromString(e) {
        return new Zt(function(e) {
            const t = Gt(e)
              , n = Array(4);
            for (let r = 0; r < 4; r++)
                n[3 - r] = jt(t, 4 * r, 4);
            return n
        }(e),e)
    }
    static fromBit(e) {
        const t = Array(4)
          , n = Math.floor(e / 16);
        for (let r = 0; r < 4; r++)
            t[3 - r] = r === n ? 1 << e - 16 * n : 0;
        return new Zt(t)
    }
    constructor(e, t) {
        this.parts = e,
        this.str = t
    }
    and({parts: e}) {
        return new Zt(this.parts.map( (t, n) => t & e[n]))
    }
    or({parts: e}) {
        return new Zt(this.parts.map( (t, n) => t | e[n]))
    }
    xor({parts: e}) {
        return new Zt(this.parts.map( (t, n) => t ^ e[n]))
    }
    not() {
        return new Zt(this.parts.map(e => ~e))
    }
    equals({parts: e}) {
        return this.parts.every( (t, n) => t === e[n])
    }
    toString() {
        if (null != this.str)
            return this.str;
        const e = new Array(16);
        return this.parts.forEach( (t, n) => {
            const r = Gt(t.toString());
            for (let a = 0; a < 4; a++)
                e[a + 4 * n] = r[3 - a] || 0
        }
        ),
        this.str = Pt.fromArray(e, 16).toString()
    }
    toJSON() {
        return this.toString()
    }
}
const Bt = function() {
    try {
        return BigInt,
        !0
    } catch (e) {
        return !1
    }
}();
Bt && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
    return this.toString()
}
);
const Ht = {}
  , Vt = Bt ? function(e) {
    return BigInt(e)
}
: function(e) {
    return e instanceof Zt ? e : ("number" == typeof e && (e = e.toString()),
    null != Ht[e] || (Ht[e] = Zt.fromString(e)),
    Ht[e])
}
  , $t = Vt(0)
  , Ft = Bt ? function(e=$t, t=$t) {
    return e & t
}
: function(e=$t, t=$t) {
    return e.and(t)
}
  , Kt = Bt ? function(e=$t, t=$t) {
    return e | t
}
: function(e=$t, t=$t) {
    return e.or(t)
}
  , qt = Bt ? function(e=$t, t=$t) {
    return e ^ t
}
: function(e=$t, t=$t) {
    return e.xor(t)
}
  , zt = Bt ? function(e, t) {
    return e === t
}
: function(e, t) {
    return null == e || null == t ? e == t : e.equals(t)
}
;
var Yt, Wt, Xt, Jt, Qt, en, tn, nn, rn = {
    combine: function(...e) {
        let t = e[0];
        for (let n = 1; n < e.length; n++)
            t = Kt(t, e[n]);
        return t
    },
    add: function(e, t) {
        return t === $t ? e : Kt(e, t)
    },
    remove: function(e, t) {
        return t === $t ? e : qt(e, Ft(e, t))
    },
    filter: Ft,
    invert: Bt ? function(e=$t) {
        return ~e
    }
    : function(e=$t) {
        return e.not()
    }
    ,
    has: function(e, t) {
        return zt(Ft(e, t), t)
    },
    hasAny: function(e, t) {
        return !zt(Ft(e, t), $t)
    },
    equals: zt,
    deserialize: Vt,
    getFlag: Bt ? function(e) {
        return BigInt(1) << BigInt(e)
    }
    : function(e) {
        return Zt.fromBit(e)
    }
};
(Wt = Yt || (Yt = {}))[Wt.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL",
Wt[Wt.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED",
Wt[Wt.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL",
Wt[Wt.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID",
Wt[Wt.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN",
Wt[Wt.RATELIMITED = 4002] = "RATELIMITED",
Wt[Wt.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED",
Wt[Wt.INVALID_VERSION = 4004] = "INVALID_VERSION",
Wt[Wt.INVALID_ENCODING = 4005] = "INVALID_ENCODING",
(Jt = Xt || (Xt = {}))[Jt.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD",
Jt[Jt.INVALID_COMMAND = 4002] = "INVALID_COMMAND",
Jt[Jt.INVALID_GUILD = 4003] = "INVALID_GUILD",
Jt[Jt.INVALID_EVENT = 4004] = "INVALID_EVENT",
Jt[Jt.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL",
Jt[Jt.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS",
Jt[Jt.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID",
Jt[Jt.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN",
Jt[Jt.INVALID_TOKEN = 4009] = "INVALID_TOKEN",
Jt[Jt.INVALID_USER = 4010] = "INVALID_USER",
(en = Qt || (Qt = {})).LANDSCAPE = "landscape",
en.PORTRAIT = "portrait",
(nn = tn || (tn = {})).MOBILE = "mobile",
nn.DESKTOP = "desktop",
Object.freeze({
    CREATE_INSTANT_INVITE: rn.getFlag(0),
    KICK_MEMBERS: rn.getFlag(1),
    BAN_MEMBERS: rn.getFlag(2),
    ADMINISTRATOR: rn.getFlag(3),
    MANAGE_CHANNELS: rn.getFlag(4),
    MANAGE_GUILD: rn.getFlag(5),
    ADD_REACTIONS: rn.getFlag(6),
    VIEW_AUDIT_LOG: rn.getFlag(7),
    PRIORITY_SPEAKER: rn.getFlag(8),
    STREAM: rn.getFlag(9),
    VIEW_CHANNEL: rn.getFlag(10),
    SEND_MESSAGES: rn.getFlag(11),
    SEND_TTS_MESSAGES: rn.getFlag(12),
    MANAGE_MESSAGES: rn.getFlag(13),
    EMBED_LINKS: rn.getFlag(14),
    ATTACH_FILES: rn.getFlag(15),
    READ_MESSAGE_HISTORY: rn.getFlag(16),
    MENTION_EVERYONE: rn.getFlag(17),
    USE_EXTERNAL_EMOJIS: rn.getFlag(18),
    VIEW_GUILD_INSIGHTS: rn.getFlag(19),
    CONNECT: rn.getFlag(20),
    SPEAK: rn.getFlag(21),
    MUTE_MEMBERS: rn.getFlag(22),
    DEAFEN_MEMBERS: rn.getFlag(23),
    MOVE_MEMBERS: rn.getFlag(24),
    USE_VAD: rn.getFlag(25),
    CHANGE_NICKNAME: rn.getFlag(26),
    MANAGE_NICKNAMES: rn.getFlag(27),
    MANAGE_ROLES: rn.getFlag(28),
    MANAGE_WEBHOOKS: rn.getFlag(29),
    MANAGE_GUILD_EXPRESSIONS: rn.getFlag(30),
    USE_APPLICATION_COMMANDS: rn.getFlag(31),
    REQUEST_TO_SPEAK: rn.getFlag(32),
    MANAGE_EVENTS: rn.getFlag(33),
    MANAGE_THREADS: rn.getFlag(34),
    CREATE_PUBLIC_THREADS: rn.getFlag(35),
    CREATE_PRIVATE_THREADS: rn.getFlag(36),
    USE_EXTERNAL_STICKERS: rn.getFlag(37),
    SEND_MESSAGES_IN_THREADS: rn.getFlag(38),
    USE_EMBEDDED_ACTIVITIES: rn.getFlag(39),
    MODERATE_MEMBERS: rn.getFlag(40),
    VIEW_CREATOR_MONETIZATION_ANALYTICS: rn.getFlag(41),
    USE_SOUNDBOARD: rn.getFlag(42),
    CREATE_GUILD_EXPRESSIONS: rn.getFlag(43),
    CREATE_EVENTS: rn.getFlag(44),
    USE_EXTERNAL_SOUNDS: rn.getFlag(45),
    SEND_VOICE_MESSAGES: rn.getFlag(46),
    SEND_POLLS: rn.getFlag(49),
    USE_EXTERNAL_APPS: rn.getFlag(50)
});
function an(e) {
    return Ot(t => {
        var n;
        const [r] = null !== (n = Object.entries(e).find( ([,e]) => e === t)) && void 0 !== n ? n : [];
        return null != t && void 0 === r ? e.UNHANDLED : t
    }
    , We().or(Xe()))
}
function sn(e) {
    const t = Ke().transform(t => {
        const n = e.safeParse(t);
        return n.success ? n.data : e._def.defaultValue()
    }
    );
    return t.overlayType = e,
    t
}
const on = Lt.object({
    image_url: Lt.string()
}).describe('Response for "INITIATE_IMAGE_UPLOAD" Command')
  , ln = Lt.object({
    mediaUrl: Lt.string().max(1024)
}).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command')
  , un = Lt.object({
    access_token: Lt.union([Lt.string(), Lt.null()]).optional()
}).describe('Request for "AUTHENTICATE" Command')
  , cn = Lt.object({
    access_token: Lt.string(),
    user: Lt.object({
        username: Lt.string(),
        discriminator: Lt.string(),
        id: Lt.string(),
        avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
        public_flags: Lt.number(),
        global_name: Lt.union([Lt.string(), Lt.null()]).optional()
    }),
    scopes: Lt.array(sn(Lt.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Lt.literal(-1)).default(-1))),
    expires: Lt.string(),
    application: Lt.object({
        description: Lt.string(),
        icon: Lt.union([Lt.string(), Lt.null()]).optional(),
        id: Lt.string(),
        rpc_origins: Lt.array(Lt.string()).optional(),
        name: Lt.string()
    })
}).describe('Response for "AUTHENTICATE" Command')
  , dn = Lt.object({
    participants: Lt.array(Lt.object({
        id: Lt.string(),
        username: Lt.string(),
        global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
        discriminator: Lt.string(),
        avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
        flags: Lt.number(),
        bot: Lt.boolean(),
        avatar_decoration_data: Lt.union([Lt.object({
            asset: Lt.string(),
            skuId: Lt.string().optional(),
            expiresAt: Lt.number().optional()
        }), Lt.null()]).optional(),
        premium_type: Lt.union([Lt.number(), Lt.null()]).optional(),
        nickname: Lt.string().optional()
    }))
}).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command')
  , pn = Lt.object({
    command: Lt.string(),
    options: Lt.array(Lt.object({
        name: Lt.string(),
        value: Lt.string()
    })).optional(),
    content: Lt.string().max(2e3).optional(),
    require_launch_channel: Lt.boolean().optional(),
    preview_image: Lt.object({
        height: Lt.number(),
        url: Lt.string(),
        width: Lt.number()
    }).optional(),
    components: Lt.array(Lt.object({
        type: Lt.literal(1),
        components: Lt.array(Lt.object({
            type: Lt.literal(2),
            style: Lt.number().gte(1).lte(5),
            label: Lt.string().max(80).optional(),
            custom_id: Lt.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
        })).max(5).optional()
    })).optional(),
    pid: Lt.number().optional()
}).describe('Request for "SHARE_INTERACTION" Command')
  , hn = Lt.object({
    success: Lt.boolean()
}).describe('Response for "SHARE_INTERACTION" Command')
  , fn = Lt.object({
    custom_id: Lt.string().max(64).optional(),
    message: Lt.string().max(1e3),
    link_id: Lt.string().max(64).optional()
}).describe('Request for "SHARE_LINK" Command')
  , mn = Lt.object({
    success: Lt.boolean(),
    didCopyLink: Lt.boolean(),
    didSendMessage: Lt.boolean()
}).describe('Response for "SHARE_LINK" Command')
  , _n = Lt.object({
    relationships: Lt.array(Lt.object({
        type: Lt.number(),
        user: Lt.object({
            id: Lt.string(),
            username: Lt.string(),
            global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
            discriminator: Lt.string(),
            avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
            flags: Lt.number(),
            bot: Lt.boolean(),
            avatar_decoration_data: Lt.union([Lt.object({
                asset: Lt.string(),
                skuId: Lt.string().optional(),
                expiresAt: Lt.number().optional()
            }), Lt.null()]).optional(),
            premium_type: Lt.union([Lt.number(), Lt.null()]).optional()
        }),
        presence: Lt.object({
            status: Lt.string(),
            activity: Lt.union([Lt.object({
                session_id: Lt.string().optional(),
                type: Lt.number().optional(),
                name: Lt.string(),
                url: Lt.union([Lt.string(), Lt.null()]).optional(),
                application_id: Lt.string().optional(),
                status_display_type: Lt.number().optional(),
                state: Lt.string().optional(),
                state_url: Lt.string().optional(),
                details: Lt.string().optional(),
                details_url: Lt.string().optional(),
                emoji: Lt.union([Lt.object({
                    name: Lt.string(),
                    id: Lt.union([Lt.string(), Lt.null()]).optional(),
                    animated: Lt.union([Lt.boolean(), Lt.null()]).optional()
                }), Lt.null()]).optional(),
                assets: Lt.object({
                    large_image: Lt.string().optional(),
                    large_text: Lt.string().optional(),
                    large_url: Lt.string().optional(),
                    small_image: Lt.string().optional(),
                    small_text: Lt.string().optional(),
                    small_url: Lt.string().optional()
                }).optional(),
                timestamps: Lt.object({
                    start: Lt.number().optional(),
                    end: Lt.number().optional()
                }).optional(),
                party: Lt.object({
                    id: Lt.string().optional(),
                    size: Lt.array(Lt.number()).min(2).max(2).optional(),
                    privacy: Lt.number().optional()
                }).optional(),
                secrets: Lt.object({
                    match: Lt.string().optional(),
                    join: Lt.string().optional()
                }).optional(),
                sync_id: Lt.string().optional(),
                created_at: Lt.number().optional(),
                instance: Lt.boolean().optional(),
                flags: Lt.number().optional(),
                metadata: Lt.object({}).optional(),
                platform: Lt.string().optional(),
                supported_platforms: Lt.array(Lt.string()).optional(),
                buttons: Lt.array(Lt.string()).optional(),
                hangStatus: Lt.string().optional()
            }), Lt.null()]).optional()
        }).optional()
    }))
}).describe('Response for "GET_RELATIONSHIPS" Command')
  , gn = Lt.object({
    user_id: Lt.string(),
    content: Lt.string().min(0).max(1024).optional()
}).describe('Request for "INVITE_USER_EMBEDDED" Command')
  , vn = Lt.object({
    id: Lt.string().max(64)
}).describe('Request for "GET_USER" Command')
  , yn = Lt.union([Lt.object({
    id: Lt.string(),
    username: Lt.string(),
    global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
    discriminator: Lt.string(),
    avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
    flags: Lt.number(),
    bot: Lt.boolean(),
    avatar_decoration_data: Lt.union([Lt.object({
        asset: Lt.string(),
        skuId: Lt.string().optional(),
        expiresAt: Lt.number().optional()
    }), Lt.null()]).optional(),
    premium_type: Lt.union([Lt.number(), Lt.null()]).optional()
}), Lt.null()])
  , En = Lt.object({
    quest_id: Lt.string()
}).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command')
  , Tn = Lt.object({
    quest_id: Lt.string(),
    is_enrolled: Lt.boolean(),
    enrolled_at: Lt.union([Lt.string(), Lt.null()]).optional()
}).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command')
  , bn = Lt.object({
    quest_id: Lt.string()
}).describe('Request for "QUEST_START_TIMER" Command')
  , Sn = Lt.object({
    success: Lt.boolean()
}).describe('Response for "QUEST_START_TIMER" Command');
var In, An;
(An = In || (In = {})).INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD",
An.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG",
An.AUTHENTICATE = "AUTHENTICATE",
An.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS",
An.SHARE_INTERACTION = "SHARE_INTERACTION",
An.SHARE_LINK = "SHARE_LINK",
An.GET_RELATIONSHIPS = "GET_RELATIONSHIPS",
An.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED",
An.GET_USER = "GET_USER",
An.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS",
An.QUEST_START_TIMER = "QUEST_START_TIMER";
const Nn = Lt.object({}).optional().nullable()
  , wn = Lt.void()
  , On = {
    [In.INITIATE_IMAGE_UPLOAD]: {
        request: wn,
        response: on
    },
    [In.OPEN_SHARE_MOMENT_DIALOG]: {
        request: ln,
        response: Nn
    },
    [In.AUTHENTICATE]: {
        request: un,
        response: cn
    },
    [In.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
        request: wn,
        response: dn
    },
    [In.SHARE_INTERACTION]: {
        request: pn,
        response: hn
    },
    [In.SHARE_LINK]: {
        request: fn,
        response: mn
    },
    [In.GET_RELATIONSHIPS]: {
        request: wn,
        response: _n
    },
    [In.INVITE_USER_EMBEDDED]: {
        request: gn,
        response: Nn
    },
    [In.GET_USER]: {
        request: vn,
        response: yn
    },
    [In.GET_QUEST_ENROLLMENT_STATUS]: {
        request: En,
        response: Tn
    },
    [In.QUEST_START_TIMER]: {
        request: bn,
        response: Sn
    }
};
var Rn, Dn;
(Dn = Rn || (Rn = {})).AUTHORIZE = "AUTHORIZE",
Dn.GET_GUILDS = "GET_GUILDS",
Dn.GET_GUILD = "GET_GUILD",
Dn.GET_CHANNEL = "GET_CHANNEL",
Dn.GET_CHANNELS = "GET_CHANNELS",
Dn.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL",
Dn.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL",
Dn.SUBSCRIBE = "SUBSCRIBE",
Dn.UNSUBSCRIBE = "UNSUBSCRIBE",
Dn.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT",
Dn.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES",
Dn.SET_ACTIVITY = "SET_ACTIVITY",
Dn.GET_SKUS = "GET_SKUS",
Dn.GET_ENTITLEMENTS = "GET_ENTITLEMENTS",
Dn.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED",
Dn.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED",
Dn.START_PURCHASE = "START_PURCHASE",
Dn.SET_CONFIG = "SET_CONFIG",
Dn.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT",
Dn.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE",
Dn.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK",
Dn.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION",
Dn.CAPTURE_LOG = "CAPTURE_LOG",
Dn.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE",
Dn.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG",
Dn.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS",
Dn.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS",
Dn.AUTHENTICATE = "AUTHENTICATE",
Dn.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS",
Dn.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS",
Dn.GET_RELATIONSHIPS = "GET_RELATIONSHIPS",
Dn.GET_USER = "GET_USER",
Dn.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD",
Dn.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED",
Dn.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG",
Dn.QUEST_START_TIMER = "QUEST_START_TIMER",
Dn.SHARE_INTERACTION = "SHARE_INTERACTION",
Dn.SHARE_LINK = "SHARE_LINK";
const Cn = ct({
    cmd: We(),
    data: st(),
    evt: at(),
    nonce: We()
}).passthrough();
an(Object.assign(Object.assign({}, cn.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
    UNHANDLED: -1
}));
const kn = _n.shape.relationships.element
  , Ln = ct({
    id: We(),
    username: We(),
    discriminator: We(),
    global_name: We().optional().nullable(),
    avatar: We().optional().nullable(),
    avatar_decoration_data: ct({
        asset: We(),
        sku_id: We().optional()
    }).nullable(),
    bot: et(),
    flags: Xe().optional().nullable(),
    premium_type: Xe().optional().nullable()
})
  , Un = ct({
    user: Ln,
    nick: We().optional().nullable(),
    roles: ut(We()),
    joined_at: We(),
    deaf: et(),
    mute: et()
})
  , xn = ct({
    user_id: We(),
    nick: We().optional().nullable(),
    guild_id: We(),
    avatar: We().optional().nullable(),
    avatar_decoration_data: ct({
        asset: We(),
        sku_id: We().optional().nullable()
    }).optional().nullable(),
    color_string: We().optional().nullable()
})
  , Mn = ct({
    id: We(),
    name: We().optional().nullable(),
    roles: ut(We()).optional().nullable(),
    user: Ln.optional().nullable(),
    require_colons: et().optional().nullable(),
    managed: et().optional().nullable(),
    animated: et().optional().nullable(),
    available: et().optional().nullable()
})
  , Pn = ct({
    mute: et(),
    deaf: et(),
    self_mute: et(),
    self_deaf: et(),
    suppress: et()
})
  , jn = ct({
    mute: et(),
    nick: We(),
    user: Ln,
    voice_state: Pn,
    volume: Xe()
})
  , Gn = an({
    UNHANDLED: -1,
    IDLE: "idle",
    DND: "dnd",
    ONLINE: "online",
    OFFLINE: "offline"
})
  , Zn = ct({
    name: We(),
    type: Xe(),
    url: We().optional().nullable(),
    created_at: Xe().optional().nullable(),
    timestamps: ct({
        start: Xe(),
        end: Xe()
    }).partial().optional().nullable(),
    application_id: We().optional().nullable(),
    details: We().optional().nullable(),
    details_url: We().url().optional().nullable(),
    state: We().optional().nullable(),
    state_url: We().url().optional().nullable(),
    emoji: Mn.optional().nullable(),
    party: ct({
        id: We().optional().nullable(),
        size: ut(Xe()).optional().nullable()
    }).optional().nullable(),
    assets: ct({
        large_image: We().nullable(),
        large_text: We().nullable(),
        large_url: We().url().optional().nullable(),
        small_image: We().nullable(),
        small_text: We().nullable(),
        small_url: We().url().optional().nullable()
    }).partial().optional().nullable(),
    secrets: ct({
        join: We(),
        match: We()
    }).partial().optional().nullable(),
    instance: et().optional().nullable(),
    flags: Xe().optional().nullable()
})
  , Bn = ct({
    id: We(),
    type: an({
        UNHANDLED: -1,
        ROLE: 0,
        MEMBER: 1
    }),
    allow: We(),
    deny: We()
})
  , Hn = {
    UNHANDLED: -1,
    DM: 1,
    GROUP_DM: 3,
    GUILD_TEXT: 0,
    GUILD_VOICE: 2,
    GUILD_CATEGORY: 4,
    GUILD_ANNOUNCEMENT: 5,
    GUILD_STORE: 6,
    ANNOUNCEMENT_THREAD: 10,
    PUBLIC_THREAD: 11,
    PRIVATE_THREAD: 12,
    GUILD_STAGE_VOICE: 13,
    GUILD_DIRECTORY: 14,
    GUILD_FORUM: 15
}
  , Vn = ct({
    id: We(),
    type: an(Hn),
    guild_id: We().optional().nullable(),
    position: Xe().optional().nullable(),
    permission_overwrites: ut(Bn).optional().nullable(),
    name: We().optional().nullable(),
    topic: We().optional().nullable(),
    nsfw: et().optional().nullable(),
    last_message_id: We().optional().nullable(),
    bitrate: Xe().optional().nullable(),
    user_limit: Xe().optional().nullable(),
    rate_limit_per_user: Xe().optional().nullable(),
    recipients: ut(Ln).optional().nullable(),
    icon: We().optional().nullable(),
    owner_id: We().optional().nullable(),
    application_id: We().optional().nullable(),
    parent_id: We().optional().nullable(),
    last_pin_timestamp: We().optional().nullable()
})
  , $n = ct({
    user: Ln,
    guild_id: We(),
    status: Gn,
    activities: ut(Zn),
    client_status: ct({
        desktop: Gn,
        mobile: Gn,
        web: Gn
    }).partial()
})
  , Fn = ct({
    id: We(),
    name: We(),
    color: Xe(),
    hoist: et(),
    position: Xe(),
    permissions: We(),
    managed: et(),
    mentionable: et()
});
ct({
    id: We(),
    name: We(),
    owner_id: We(),
    icon: We().nullable(),
    icon_hash: We().optional().nullable(),
    splash: We().nullable(),
    discovery_splash: We().nullable(),
    owner: et().optional().nullable(),
    permissions: We().optional().nullable(),
    region: We(),
    afk_channel_id: We().nullable(),
    afk_timeout: Xe(),
    widget_enabled: et().optional().nullable(),
    widget_channel_id: We().optional().nullable(),
    verification_level: Xe(),
    default_message_notifications: Xe(),
    explicit_content_filter: Xe(),
    roles: ut(Fn),
    emojis: ut(Mn),
    features: ut(We()),
    mfa_level: Xe(),
    application_id: We().nullable(),
    system_channel_id: We().nullable(),
    system_channel_flags: Xe(),
    rules_channel_id: We().nullable(),
    joined_at: We().optional().nullable(),
    large: et().optional().nullable(),
    unavailable: et().optional().nullable(),
    member_count: Xe().optional().nullable(),
    voice_states: ut(Pn).optional().nullable(),
    members: ut(Un).optional().nullable(),
    channels: ut(Vn).optional().nullable(),
    presences: ut($n).optional().nullable(),
    max_presences: Xe().optional().nullable(),
    max_members: Xe().optional().nullable(),
    vanity_url_code: We().nullable(),
    description: We().nullable(),
    banner: We().nullable(),
    premium_tier: Xe(),
    premium_subscription_count: Xe().optional().nullable(),
    preferred_locale: We(),
    public_updates_channel_id: We().nullable(),
    max_video_channel_users: Xe().optional().nullable(),
    approximate_member_count: Xe().optional().nullable(),
    approximate_presence_count: Xe().optional().nullable()
});
const Kn = ct({
    id: We(),
    guild_id: We(),
    type: Xe(),
    name: We()
})
  , qn = ct({
    id: We(),
    filename: We(),
    size: Xe(),
    url: We(),
    proxy_url: We(),
    height: Xe().optional().nullable(),
    width: Xe().optional().nullable()
})
  , zn = ct({
    text: We(),
    icon_url: We().optional().nullable(),
    proxy_icon_url: We().optional().nullable()
})
  , Yn = ct({
    url: We().optional().nullable(),
    proxy_url: We().optional().nullable(),
    height: Xe().optional().nullable(),
    width: Xe().optional().nullable()
})
  , Wn = Yn.omit({
    proxy_url: !0
})
  , Xn = ct({
    name: We().optional().nullable(),
    url: We().optional().nullable()
})
  , Jn = ct({
    name: We().optional().nullable(),
    url: We().optional().nullable(),
    icon_url: We().optional().nullable(),
    proxy_icon_url: We().optional().nullable()
})
  , Qn = ct({
    name: We(),
    value: We(),
    inline: et()
})
  , er = ct({
    title: We().optional().nullable(),
    type: We().optional().nullable(),
    description: We().optional().nullable(),
    url: We().optional().nullable(),
    timestamp: We().optional().nullable(),
    color: Xe().optional().nullable(),
    footer: zn.optional().nullable(),
    image: Yn.optional().nullable(),
    thumbnail: Yn.optional().nullable(),
    video: Wn.optional().nullable(),
    provider: Xn.optional().nullable(),
    author: Jn.optional().nullable(),
    fields: ut(Qn).optional().nullable()
})
  , tr = ct({
    count: Xe(),
    me: et(),
    emoji: Mn
})
  , nr = ct({
    type: Xe(),
    party_id: We().optional().nullable()
})
  , rr = ct({
    id: We(),
    cover_image: We().optional().nullable(),
    description: We(),
    icon: We().optional().nullable(),
    name: We()
})
  , ar = ct({
    message_id: We().optional().nullable(),
    channel_id: We().optional().nullable(),
    guild_id: We().optional().nullable()
})
  , ir = ct({
    id: We(),
    channel_id: We(),
    guild_id: We().optional().nullable(),
    author: Ln.optional().nullable(),
    member: Un.optional().nullable(),
    content: We(),
    timestamp: We(),
    edited_timestamp: We().optional().nullable(),
    tts: et(),
    mention_everyone: et(),
    mentions: ut(Ln),
    mention_roles: ut(We()),
    mention_channels: ut(Kn),
    attachments: ut(qn),
    embeds: ut(er),
    reactions: ut(tr).optional().nullable(),
    nonce: pt([We(), Xe()]).optional().nullable(),
    pinned: et(),
    webhook_id: We().optional().nullable(),
    type: Xe(),
    activity: nr.optional().nullable(),
    application: rr.optional().nullable(),
    message_reference: ar.optional().nullable(),
    flags: Xe().optional().nullable(),
    stickers: ut(st()).optional().nullable(),
    referenced_message: st().optional().nullable()
})
  , sr = ct({
    id: We(),
    name: We()
})
  , or = ct({
    type: an({
        UNHANDLED: -1,
        KEYBOARD_KEY: 0,
        MOUSE_BUTTON: 1,
        KEYBOARD_MODIFIER_KEY: 2,
        GAMEPAD_BUTTON: 3
    }),
    code: Xe(),
    name: We()
})
  , lr = ct({
    type: an({
        UNHANDLED: -1,
        PUSH_TO_TALK: "PUSH_TO_TALK",
        VOICE_ACTIVITY: "VOICE_ACTIVITY"
    }),
    auto_threshold: et(),
    threshold: Xe(),
    shortcut: ut(or),
    delay: Xe()
})
  , ur = ct({
    device_id: We(),
    volume: Xe(),
    available_devices: ut(sr)
});
ct({
    type: an({
        UNHANDLED: -1,
        AUDIO_INPUT: "AUDIO_INPUT",
        AUDIO_OUTPUT: "AUDIO_OUTPUT",
        VIDEO_INPUT: "VIDEO_INPUT"
    }),
    id: We(),
    vendor: ct({
        name: We(),
        url: We()
    }),
    model: ct({
        name: We(),
        url: We()
    }),
    related: ut(We()),
    echo_cancellation: et().optional().nullable(),
    noise_suppression: et().optional().nullable(),
    automatic_gain_control: et().optional().nullable(),
    hardware_mute: et().optional().nullable()
});
const cr = ct({
    id: We(),
    name: We(),
    type: an({
        UNHANDLED: -1,
        APPLICATION: 1,
        DLC: 2,
        CONSUMABLE: 3,
        BUNDLE: 4,
        SUBSCRIPTION: 5
    }),
    price: ct({
        amount: Xe(),
        currency: We()
    }),
    application_id: We(),
    flags: Xe(),
    release_date: We().nullable()
})
  , dr = ct({
    id: We(),
    sku_id: We(),
    application_id: We(),
    user_id: We(),
    gift_code_flags: Xe(),
    type: an({
        UNHANDLED: -1,
        PURCHASE: 1,
        PREMIUM_SUBSCRIPTION: 2,
        DEVELOPER_GIFT: 3,
        TEST_MODE_PURCHASE: 4,
        FREE_PURCHASE: 5,
        USER_GIFT: 6,
        PREMIUM_PURCHASE: 7
    }),
    gifter_user_id: We().optional().nullable(),
    branches: ut(We()).optional().nullable(),
    starts_at: We().optional().nullable(),
    ends_at: We().optional().nullable(),
    parent_id: We().optional().nullable(),
    consumed: et().optional().nullable(),
    deleted: et().optional().nullable(),
    gift_code_batch_id: We().optional().nullable()
});
an({
    UNHANDLED: -1,
    UNLOCKED: 1,
    PORTRAIT: 2,
    LANDSCAPE: 3
});
const pr = an({
    UNHANDLED: -1,
    NOMINAL: 0,
    FAIR: 1,
    SERIOUS: 2,
    CRITICAL: 3
})
  , hr = {
    UNHANDLED: -1,
    PORTRAIT: 0,
    LANDSCAPE: 1
};
an(hr);
const fr = {
    UNHANDLED: -1,
    FOCUSED: 0,
    PIP: 1,
    GRID: 2
};
an(fr);
const mr = "ERROR";
var _r, gr;
(gr = _r || (_r = {})).READY = "READY",
gr.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE",
gr.SPEAKING_START = "SPEAKING_START",
gr.SPEAKING_STOP = "SPEAKING_STOP",
gr.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE",
gr.ORIENTATION_UPDATE = "ORIENTATION_UPDATE",
gr.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE",
gr.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE",
gr.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE",
gr.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE",
gr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE",
gr.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE",
gr.ACTIVITY_JOIN = "ACTIVITY_JOIN",
gr.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE";
const vr = Cn.extend({
    evt: St(_r),
    nonce: We().nullable(),
    cmd: Tt("DISPATCH"),
    data: ct({}).passthrough()
})
  , yr = Cn.extend({
    evt: Tt(mr),
    data: ct({
        code: Xe(),
        message: We().optional()
    }).passthrough(),
    cmd: St(Rn),
    nonce: We().nullable()
})
  , Er = vr.extend({
    evt: We()
})
  , Tr = pt([vr, Er, yr]);
const br = {
    [_r.READY]: {
        payload: vr.extend({
            evt: Tt(_r.READY),
            data: ct({
                v: Xe(),
                config: ct({
                    cdn_host: We().optional(),
                    api_endpoint: We(),
                    environment: We()
                }),
                user: ct({
                    id: We(),
                    username: We(),
                    discriminator: We(),
                    avatar: We().optional()
                }).optional()
            })
        })
    },
    [_r.VOICE_STATE_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.VOICE_STATE_UPDATE),
            data: jn
        }),
        subscribeArgs: ct({
            channel_id: We()
        })
    },
    [_r.SPEAKING_START]: {
        payload: vr.extend({
            evt: Tt(_r.SPEAKING_START),
            data: ct({
                lobby_id: We().optional(),
                channel_id: We().optional(),
                user_id: We()
            })
        }),
        subscribeArgs: ct({
            lobby_id: We().nullable().optional(),
            channel_id: We().nullable().optional()
        })
    },
    [_r.SPEAKING_STOP]: {
        payload: vr.extend({
            evt: Tt(_r.SPEAKING_STOP),
            data: ct({
                lobby_id: We().optional(),
                channel_id: We().optional(),
                user_id: We()
            })
        }),
        subscribeArgs: ct({
            lobby_id: We().nullable().optional(),
            channel_id: We().nullable().optional()
        })
    },
    [_r.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.ACTIVITY_LAYOUT_MODE_UPDATE),
            data: ct({
                layout_mode: an(fr)
            })
        })
    },
    [_r.ORIENTATION_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.ORIENTATION_UPDATE),
            data: ct({
                screen_orientation: an(hr),
                orientation: St(Qt)
            })
        })
    },
    [_r.CURRENT_USER_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.CURRENT_USER_UPDATE),
            data: Ln
        })
    },
    [_r.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.CURRENT_GUILD_MEMBER_UPDATE),
            data: xn
        }),
        subscribeArgs: ct({
            guild_id: We()
        })
    },
    [_r.ENTITLEMENT_CREATE]: {
        payload: vr.extend({
            evt: Tt(_r.ENTITLEMENT_CREATE),
            data: ct({
                entitlement: dr
            })
        })
    },
    [_r.THERMAL_STATE_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.THERMAL_STATE_UPDATE),
            data: ct({
                thermal_state: pr
            })
        })
    },
    [_r.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
            data: ct({
                participants: dn.shape.participants
            })
        })
    },
    [_r.RELATIONSHIP_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.RELATIONSHIP_UPDATE),
            data: kn
        })
    },
    [_r.ACTIVITY_JOIN]: {
        payload: vr.extend({
            evt: Tt(_r.ACTIVITY_JOIN),
            data: ct({
                applicationId: We(),
                secret: We()
            })
        })
    },
    [_r.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: vr.extend({
            evt: Tt(_r.QUEST_ENROLLMENT_STATUS_UPDATE),
            data: ct({
                quest_id: We(),
                is_enrolled: et(),
                enrolled_at: We().date()
            })
        })
    }
};
const Sr = ct({}).nullable()
  , Ir = ct({
    code: We()
})
  , Ar = ct({
    guilds: ut(ct({
        id: We(),
        name: We()
    }))
})
  , Nr = ct({
    id: We(),
    name: We(),
    icon_url: We().optional(),
    members: ut(Un)
})
  , wr = ct({
    id: We(),
    type: an(Hn),
    guild_id: We().optional().nullable(),
    name: We().optional().nullable(),
    topic: We().optional().nullable(),
    bitrate: Xe().optional().nullable(),
    user_limit: Xe().optional().nullable(),
    position: Xe().optional().nullable(),
    voice_states: ut(jn),
    messages: ut(ir)
})
  , Or = ct({
    channels: ut(Vn)
});
wr.nullable();
const Rr = wr.nullable()
  , Dr = wr.nullable();
ct({
    input: ur,
    output: ur,
    mode: lr,
    automatic_gain_control: et(),
    echo_cancellation: et(),
    noise_suppression: et(),
    qos: et(),
    silence_warning: et(),
    deaf: et(),
    mute: et()
});
const Cr = ct({
    evt: We()
})
  , kr = ct({
    shortcut: or
})
  , Lr = Zn
  , Ur = ct({
    skus: ut(cr)
})
  , xr = ct({
    entitlements: ut(dr)
})
  , Mr = ut(dr).nullable()
  , Pr = ct({
    use_interactive_pip: et()
})
  , jr = ct({
    locale: We()
})
  , Gr = ct({
    enabled: et()
})
  , Zr = ct({
    permissions: Qe().or(We())
})
  , Br = sn(ct({
    opened: et().or(at())
}).default({
    opened: null
}))
  , Hr = ct({
    iosKeyboardResizesView: Nt(et())
})
  , Vr = Cn.extend({
    cmd: St(Rn),
    evt: at()
});
function $r({cmd: e, data: t}) {
    switch (e) {
    case Rn.AUTHORIZE:
        return Ir.parse(t);
    case Rn.CAPTURE_SHORTCUT:
        return kr.parse(t);
    case Rn.ENCOURAGE_HW_ACCELERATION:
        return Gr.parse(t);
    case Rn.GET_CHANNEL:
        return wr.parse(t);
    case Rn.GET_CHANNELS:
        return Or.parse(t);
    case Rn.GET_CHANNEL_PERMISSIONS:
        return Zr.parse(t);
    case Rn.GET_GUILD:
        return Nr.parse(t);
    case Rn.GET_GUILDS:
        return Ar.parse(t);
    case Rn.GET_PLATFORM_BEHAVIORS:
        return Hr.parse(t);
    case Rn.GET_CHANNEL:
        return wr.parse(t);
    case Rn.SELECT_TEXT_CHANNEL:
        return Dr.parse(t);
    case Rn.SELECT_VOICE_CHANNEL:
        return Rr.parse(t);
    case Rn.SET_ACTIVITY:
        return Lr.parse(t);
    case Rn.GET_SKUS_EMBEDDED:
        return Ur.parse(t);
    case Rn.GET_ENTITLEMENTS_EMBEDDED:
        return xr.parse(t);
    case Rn.SET_CONFIG:
        return Pr.parse(t);
    case Rn.START_PURCHASE:
        return Mr.parse(t);
    case Rn.SUBSCRIBE:
    case Rn.UNSUBSCRIBE:
        return Cr.parse(t);
    case Rn.USER_SETTINGS_GET_LOCALE:
        return jr.parse(t);
    case Rn.OPEN_EXTERNAL_LINK:
        return Br.parse(t);
    case Rn.SET_ORIENTATION_LOCK_STATE:
    case Rn.SET_CERTIFIED_DEVICES:
    case Rn.SEND_ANALYTICS_EVENT:
    case Rn.OPEN_INVITE_DIALOG:
    case Rn.CAPTURE_LOG:
    case Rn.GET_SKUS:
    case Rn.GET_ENTITLEMENTS:
        return Sr.parse(t);
    case Rn.AUTHENTICATE:
    case Rn.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
    case Rn.GET_QUEST_ENROLLMENT_STATUS:
    case Rn.GET_RELATIONSHIPS:
    case Rn.GET_USER:
    case Rn.INITIATE_IMAGE_UPLOAD:
    case Rn.INVITE_USER_EMBEDDED:
    case Rn.OPEN_SHARE_MOMENT_DIALOG:
    case Rn.QUEST_START_TIMER:
    case Rn.SHARE_INTERACTION:
    case Rn.SHARE_LINK:
        const {response: n} = On[e];
        return n.parse(t);
    default:
        !function(e, t) {
            throw t
        }(0, new Error(`Unrecognized command ${e}`))
    }
}
ct({
    frame_id: We(),
    platform: St(tn).optional().nullable()
}),
ct({
    v: Tt(1),
    encoding: Tt("json").optional(),
    client_id: We(),
    frame_id: We()
});
const Fr = ct({
    code: Xe(),
    message: We().optional()
})
  , Kr = ct({
    evt: We().nullable(),
    nonce: We().nullable(),
    data: st().nullable(),
    cmd: We()
}).passthrough();
function qr(e) {
    const t = Kr.parse(e);
    return null != t.evt ? t.evt === mr ? yr.parse(t) : function(e) {
        const t = e.evt;
        if (!(t in _r))
            throw new Error(`Unrecognized event type ${e.evt}`);
        return br[t].payload.parse(e)
    }(Tr.parse(t)) : function(e) {
        return Object.assign(Object.assign({}, e), {
            data: $r(e)
        })
    }(Vr.passthrough().parse(t))
}
function zr(e, t, n, r= () => {}
) {
    const a = Cn.extend({
        cmd: Tt(t),
        data: n
    });
    return async n => {
        const i = await e({
            cmd: t,
            args: n,
            transfer: r(n)
        });
        return a.parse(i).data
    }
}
function Yr(e, t= () => {}
) {
    const n = On[e].response
      , r = Cn.extend({
        cmd: Tt(e),
        data: n
    });
    return n => async a => {
        const i = await n({
            cmd: e,
            args: a,
            transfer: t(a)
        });
        return r.parse(i).data
    }
}
const Wr = e => zr(e, Rn.AUTHORIZE, Ir)
  , Xr = e => zr(e, Rn.CAPTURE_LOG, Sr)
  , Jr = e => zr(e, Rn.ENCOURAGE_HW_ACCELERATION, Gr)
  , Qr = e => zr(e, Rn.GET_CHANNEL, wr)
  , ea = e => zr(e, Rn.GET_ENTITLEMENTS_EMBEDDED, xr)
  , ta = e => zr(e, Rn.GET_SKUS_EMBEDDED, Ur)
  , na = e => zr(e, Rn.GET_CHANNEL_PERMISSIONS, Zr)
  , ra = e => zr(e, Rn.GET_PLATFORM_BEHAVIORS, Hr)
  , aa = e => zr(e, Rn.OPEN_EXTERNAL_LINK, Br)
  , ia = e => zr(e, Rn.OPEN_INVITE_DIALOG, Sr);
Zn.pick({
    state: !0,
    state_url: !0,
    details: !0,
    details_url: !0,
    timestamps: !0,
    assets: !0,
    party: !0,
    secrets: !0,
    instance: !0,
    type: !0
}).extend({
    type: Zn.shape.type.optional(),
    instance: Zn.shape.instance.optional()
}).nullable();
const sa = e => zr(e, Rn.SET_ACTIVITY, Lr)
  , oa = e => zr(e, Rn.SET_CONFIG, Pr);
const la = e => ({
    lock_state: e.lock_state,
    picture_in_picture_lock_state: e.picture_in_picture_lock_state
})
  , ua = e => function({sendCommand: e, cmd: t, response: n, fallbackTransform: r, transferTransform: a= () => {}
}) {
    const i = Cn.extend({
        cmd: Tt(t),
        data: n
    });
    return async n => {
        try {
            const r = await e({
                cmd: t,
                args: n,
                transfer: a(n)
            });
            return i.parse(r).data
        } catch (s) {
            if (s.code === Xt.INVALID_PAYLOAD) {
                const s = r(n)
                  , o = await e({
                    cmd: t,
                    args: s,
                    transfer: a(s)
                });
                return i.parse(o).data
            }
            throw s
        }
    }
}({
    sendCommand: e,
    cmd: Rn.SET_ORIENTATION_LOCK_STATE,
    response: Sr,
    fallbackTransform: la
})
  , ca = e => zr(e, Rn.START_PURCHASE, Mr)
  , da = e => zr(e, Rn.USER_SETTINGS_GET_LOCALE, jr)
  , pa = Yr(In.AUTHENTICATE)
  , ha = Yr(In.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS)
  , fa = Yr(In.GET_QUEST_ENROLLMENT_STATUS)
  , ma = Yr(In.GET_RELATIONSHIPS)
  , _a = Yr(In.GET_USER)
  , ga = Yr(In.INITIATE_IMAGE_UPLOAD)
  , va = Yr(In.INVITE_USER_EMBEDDED)
  , ya = Yr(In.OPEN_SHARE_MOMENT_DIALOG)
  , Ea = Yr(In.QUEST_START_TIMER)
  , Ta = Yr(In.SHARE_INTERACTION)
  , ba = Yr(In.SHARE_LINK);
class Sa extends Error {
    constructor(e, t="") {
        super(t),
        this.code = e,
        this.message = t,
        this.name = "Discord SDK Error"
    }
}
const Ia = ["log", "warn", "debug", "info", "error"];
var Aa = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
};
let Na;
const wa = new Uint8Array(16);
const Oa = [];
for (let wi = 0; wi < 256; ++wi)
    Oa.push((wi + 256).toString(16).slice(1));
function Ra(e, t, n) {
    if (Aa.randomUUID && !e)
        return Aa.randomUUID();
    const r = (e = e || {}).random ?? e.rng?.() ?? function() {
        if (!Na) {
            if ("undefined" == typeof crypto || !crypto.getRandomValues)
                throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
            Na = crypto.getRandomValues.bind(crypto)
        }
        return Na(wa)
    }();
    if (r.length < 16)
        throw new Error("Random bytes length must be >= 16");
    return r[6] = 15 & r[6] | 64,
    r[8] = 63 & r[8] | 128,
    function(e, t=0) {
        return (Oa[e[t + 0]] + Oa[e[t + 1]] + Oa[e[t + 2]] + Oa[e[t + 3]] + "-" + Oa[e[t + 4]] + Oa[e[t + 5]] + "-" + Oa[e[t + 6]] + Oa[e[t + 7]] + "-" + Oa[e[t + 8]] + Oa[e[t + 9]] + "-" + Oa[e[t + 10]] + Oa[e[t + 11]] + Oa[e[t + 12]] + Oa[e[t + 13]] + Oa[e[t + 14]] + Oa[e[t + 15]]).toLowerCase()
    }(r)
}
var Da, Ca;
(Ca = Da || (Da = {}))[Ca.HANDSHAKE = 0] = "HANDSHAKE",
Ca[Ca.FRAME = 1] = "FRAME",
Ca[Ca.CLOSE = 2] = "CLOSE",
Ca[Ca.HELLO = 3] = "HELLO";
const ka = new Set("undefined" == typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
class La {
    getTransfer(e) {
        var t;
        switch (e.cmd) {
        case Rn.SUBSCRIBE:
        case Rn.UNSUBSCRIBE:
            return;
        default:
            return null !== (t = e.transfer) && void 0 !== t ? t : void 0
        }
    }
    constructor(e, t) {
        var n;
        if (this.sdkVersion = "2.4.0",
        this.mobileAppVersion = null,
        this.source = null,
        this.sourceOrigin = "",
        this.eventBus = new h,
        this.pendingCommands = new Map,
        this.sendCommand = e => {
            var t;
            if (null == this.source)
                throw new Error("Attempting to send message before initialization");
            const n = Ra();
            null === (t = this.source) || void 0 === t || t.postMessage([Da.FRAME, Object.assign(Object.assign({}, e), {
                nonce: n
            })], this.sourceOrigin, this.getTransfer(e));
            return new Promise( (e, t) => {
                this.pendingCommands.set(n, {
                    resolve: e,
                    reject: t
                })
            }
            )
        }
        ,
        this.commands = (n = this.sendCommand,
        {
            authorize: Wr(n),
            captureLog: Xr(n),
            encourageHardwareAcceleration: Jr(n),
            getChannel: Qr(n),
            getChannelPermissions: na(n),
            getEntitlements: ea(n),
            getPlatformBehaviors: ra(n),
            getSkus: ta(n),
            openExternalLink: aa(n),
            openInviteDialog: ia(n),
            setActivity: sa(n),
            setConfig: oa(n),
            setOrientationLockState: ua(n),
            startPurchase: ca(n),
            userSettingsGetLocale: da(n),
            getInstanceConnectedParticipants: ha(n),
            authenticate: pa(n),
            getActivityInstanceConnectedParticipants: ha(n),
            getQuestEnrollmentStatus: fa(n),
            getRelationships: ma(n),
            getUser: _a(n),
            initiateImageUpload: ga(n),
            inviteUserEmbedded: va(n),
            openShareMomentDialog: ya(n),
            questStartTimer: Ea(n),
            shareInteraction: Ta(n),
            shareLink: ba(n)
        }),
        this.handleMessage = e => {
            if (!ka.has(e.origin))
                return;
            const t = e.data;
            if (!Array.isArray(t))
                return;
            const [n,r] = t;
            switch (n) {
            case Da.HELLO:
                return;
            case Da.CLOSE:
                return this.handleClose(r);
            case Da.HANDSHAKE:
                return this.handleHandshake();
            case Da.FRAME:
                return this.handleFrame(r);
            default:
                throw new Error("Invalid message format")
            }
        }
        ,
        this.isReady = !1,
        this.clientId = e,
        this.configuration = null != t ? t : {
            disableConsoleLogOverride: !1
        },
        "undefined" != typeof window && window.addEventListener("message", this.handleMessage),
        "undefined" == typeof window)
            return this.frameId = "",
            this.instanceId = "",
            this.customId = null,
            this.referrerId = null,
            this.platform = tn.DESKTOP,
            this.guildId = null,
            this.channelId = null,
            void (this.locationId = null);
        const r = new URLSearchParams(this._getSearch())
          , a = r.get("frame_id");
        if (!a)
            throw new Error("frame_id query param is not defined");
        this.frameId = a;
        const i = r.get("instance_id");
        if (!i)
            throw new Error("instance_id query param is not defined");
        this.instanceId = i;
        const s = r.get("platform");
        if (!s)
            throw new Error("platform query param is not defined");
        if (s !== tn.DESKTOP && s !== tn.MOBILE)
            throw new Error(`Invalid query param "platform" of "${s}". Valid values are "${tn.DESKTOP}" or "${tn.MOBILE}"`);
        var o;
        this.platform = s,
        this.customId = r.get("custom_id"),
        this.referrerId = r.get("referrer_id"),
        this.guildId = r.get("guild_id"),
        this.channelId = r.get("channel_id"),
        this.locationId = r.get("location_id"),
        this.mobileAppVersion = r.get("mobile_app_version"),
        [this.source,this.sourceOrigin] = [null !== (o = window.parent.opener) && void 0 !== o ? o : window.parent, document.referrer ? document.referrer : "*"],
        this.addOnReadyListener(),
        this.handshake()
    }
    close(e, t) {
        var n;
        window.removeEventListener("message", this.handleMessage);
        const r = Ra();
        null === (n = this.source) || void 0 === n || n.postMessage([Da.CLOSE, {
            code: e,
            message: t,
            nonce: r
        }], this.sourceOrigin)
    }
    async subscribe(e, t, ...n) {
        const [r] = n
          , a = this.eventBus.listenerCount(e)
          , i = this.eventBus.on(e, t);
        return Object.values(_r).includes(e) && e !== _r.READY && 0 === a && await this.sendCommand({
            cmd: Rn.SUBSCRIBE,
            args: r,
            evt: e
        }),
        i
    }
    async unsubscribe(e, t, ...n) {
        const [r] = n;
        return e !== _r.READY && 1 === this.eventBus.listenerCount(e) && await this.sendCommand({
            cmd: Rn.UNSUBSCRIBE,
            evt: e,
            args: r
        }),
        this.eventBus.off(e, t)
    }
    async ready() {
        this.isReady || await new Promise(e => {
            this.eventBus.once(_r.READY, e)
        }
        )
    }
    parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes("."))
            try {
                return parseInt(this.mobileAppVersion.split(".")[0])
            } catch (e) {
                return -1
            }
        return -1
    }
    handshake() {
        var e;
        const t = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
        }
          , n = this.parseMajorMobileVersion();
        (this.platform === tn.DESKTOP || n >= 250) && (t.sdk_version = this.sdkVersion),
        null === (e = this.source) || void 0 === e || e.postMessage([Da.HANDSHAKE, t], this.sourceOrigin)
    }
    addOnReadyListener() {
        this.eventBus.once(_r.READY, () => {
            this.overrideConsoleLogging(),
            this.isReady = !0
        }
        )
    }
    overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride)
            return;
        const e = (e, t) => {
            this.commands.captureLog({
                level: e,
                message: t
            })
        }
        ;
        Ia.forEach(t => {
            !function(e, t, n) {
                const r = e[t]
                  , a = e;
                r && (e[t] = function() {
                    const e = [].slice.call(arguments)
                      , i = "" + e.join(" ");
                    n(t, i),
                    r.apply(a, e)
                }
                )
            }(console, t, e)
        }
        )
    }
    handleClose(e) {
        Fr.parse(e)
    }
    handleHandshake() {}
    handleFrame(e) {
        var t, n;
        let r;
        try {
            r = qr(e)
        } catch (a) {
            return console.error("Failed to parse", e),
            void console.error(a)
        }
        if ("DISPATCH" === r.cmd)
            this.eventBus.emit(r.evt, r.data);
        else {
            if (r.evt === mr) {
                if (null != r.nonce)
                    return null === (t = this.pendingCommands.get(r.nonce)) || void 0 === t || t.reject(r.data),
                    void this.pendingCommands.delete(r.nonce);
                this.eventBus.emit("error", new Sa(r.data.code,r.data.message))
            }
            if (null == r.nonce)
                return void console.error("Missing nonce", e);
            null === (n = this.pendingCommands.get(r.nonce)) || void 0 === n || n.resolve(r),
            this.pendingCommands.delete(r.nonce)
        }
    }
    _getSearch() {
        return "undefined" == typeof window ? "" : window.location.search
    }
}
var Ua, xa = 1e9, Ma = !0, Pa = "[DecimalError] ", ja = Pa + "Invalid argument: ", Ga = Pa + "Exponent out of range: ", Za = Math.floor, Ba = Math.pow, Ha = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Va = 1e7, $a = 9007199254740991, Fa = Za(1286742750677284.5), Ka = {};
function qa(e, t) {
    var n, r, a, i, s, o, l, u, c = e.constructor, d = c.precision;
    if (!e.s || !t.s)
        return t.s || (t = new c(e)),
        Ma ? ri(t, d) : t;
    if (l = e.d,
    u = t.d,
    s = e.e,
    a = t.e,
    l = l.slice(),
    i = s - a) {
        for (i < 0 ? (r = l,
        i = -i,
        o = u.length) : (r = u,
        a = s,
        o = l.length),
        i > (o = (s = Math.ceil(d / 7)) > o ? s + 1 : o + 1) && (i = o,
        r.length = 1),
        r.reverse(); i--; )
            r.push(0);
        r.reverse()
    }
    for ((o = l.length) - (i = u.length) < 0 && (i = o,
    r = u,
    u = l,
    l = r),
    n = 0; i; )
        n = (l[--i] = l[i] + u[i] + n) / Va | 0,
        l[i] %= Va;
    for (n && (l.unshift(n),
    ++a),
    o = l.length; 0 == l[--o]; )
        l.pop();
    return t.d = l,
    t.e = a,
    Ma ? ri(t, d) : t
}
function za(e, t, n) {
    if (e !== ~~e || e < t || e > n)
        throw Error(ja + e)
}
function Ya(e) {
    var t, n, r, a = e.length - 1, i = "", s = e[0];
    if (a > 0) {
        for (i += s,
        t = 1; t < a; t++)
            (n = 7 - (r = e[t] + "").length) && (i += ei(n)),
            i += r;
        (n = 7 - (r = (s = e[t]) + "").length) && (i += ei(n))
    } else if (0 === s)
        return "0";
    for (; s % 10 == 0; )
        s /= 10;
    return i + s
}
Ka.absoluteValue = Ka.abs = function() {
    var e = new this.constructor(this);
    return e.s && (e.s = 1),
    e
}
,
Ka.comparedTo = Ka.cmp = function(e) {
    var t, n, r, a, i = this;
    if (e = new i.constructor(e),
    i.s !== e.s)
        return i.s || -e.s;
    if (i.e !== e.e)
        return i.e > e.e ^ i.s < 0 ? 1 : -1;
    for (t = 0,
    n = (r = i.d.length) < (a = e.d.length) ? r : a; t < n; ++t)
        if (i.d[t] !== e.d[t])
            return i.d[t] > e.d[t] ^ i.s < 0 ? 1 : -1;
    return r === a ? 0 : r > a ^ i.s < 0 ? 1 : -1
}
,
Ka.decimalPlaces = Ka.dp = function() {
    var e = this
      , t = e.d.length - 1
      , n = 7 * (t - e.e);
    if (t = e.d[t])
        for (; t % 10 == 0; t /= 10)
            n--;
    return n < 0 ? 0 : n
}
,
Ka.dividedBy = Ka.div = function(e) {
    return Wa(this, new this.constructor(e))
}
,
Ka.dividedToIntegerBy = Ka.idiv = function(e) {
    var t = this.constructor;
    return ri(Wa(this, new t(e), 0, 1), t.precision)
}
,
Ka.equals = Ka.eq = function(e) {
    return !this.cmp(e)
}
,
Ka.exponent = function() {
    return Ja(this)
}
,
Ka.greaterThan = Ka.gt = function(e) {
    return this.cmp(e) > 0
}
,
Ka.greaterThanOrEqualTo = Ka.gte = function(e) {
    return this.cmp(e) >= 0
}
,
Ka.isInteger = Ka.isint = function() {
    return this.e > this.d.length - 2
}
,
Ka.isNegative = Ka.isneg = function() {
    return this.s < 0
}
,
Ka.isPositive = Ka.ispos = function() {
    return this.s > 0
}
,
Ka.isZero = function() {
    return 0 === this.s
}
,
Ka.lessThan = Ka.lt = function(e) {
    return this.cmp(e) < 0
}
,
Ka.lessThanOrEqualTo = Ka.lte = function(e) {
    return this.cmp(e) < 1
}
,
Ka.logarithm = Ka.log = function(e) {
    var t, n = this, r = n.constructor, a = r.precision, i = a + 5;
    if (void 0 === e)
        e = new r(10);
    else if ((e = new r(e)).s < 1 || e.eq(Ua))
        throw Error(Pa + "NaN");
    if (n.s < 1)
        throw Error(Pa + (n.s ? "NaN" : "-Infinity"));
    return n.eq(Ua) ? new r(0) : (Ma = !1,
    t = Wa(ti(n, i), ti(e, i), i),
    Ma = !0,
    ri(t, a))
}
,
Ka.minus = Ka.sub = function(e) {
    var t = this;
    return e = new t.constructor(e),
    t.s == e.s ? ai(t, e) : qa(t, (e.s = -e.s,
    e))
}
,
Ka.modulo = Ka.mod = function(e) {
    var t, n = this, r = n.constructor, a = r.precision;
    if (!(e = new r(e)).s)
        throw Error(Pa + "NaN");
    return n.s ? (Ma = !1,
    t = Wa(n, e, 0, 1).times(e),
    Ma = !0,
    n.minus(t)) : ri(new r(n), a)
}
,
Ka.naturalExponential = Ka.exp = function() {
    return Xa(this)
}
,
Ka.naturalLogarithm = Ka.ln = function() {
    return ti(this)
}
,
Ka.negated = Ka.neg = function() {
    var e = new this.constructor(this);
    return e.s = -e.s || 0,
    e
}
,
Ka.plus = Ka.add = function(e) {
    var t = this;
    return e = new t.constructor(e),
    t.s == e.s ? qa(t, e) : ai(t, (e.s = -e.s,
    e))
}
,
Ka.precision = Ka.sd = function(e) {
    var t, n, r, a = this;
    if (void 0 !== e && e !== !!e && 1 !== e && 0 !== e)
        throw Error(ja + e);
    if (t = Ja(a) + 1,
    n = 7 * (r = a.d.length - 1) + 1,
    r = a.d[r]) {
        for (; r % 10 == 0; r /= 10)
            n--;
        for (r = a.d[0]; r >= 10; r /= 10)
            n++
    }
    return e && t > n ? t : n
}
,
Ka.squareRoot = Ka.sqrt = function() {
    var e, t, n, r, a, i, s, o = this, l = o.constructor;
    if (o.s < 1) {
        if (!o.s)
            return new l(0);
        throw Error(Pa + "NaN")
    }
    for (e = Ja(o),
    Ma = !1,
    0 == (a = Math.sqrt(+o)) || a == 1 / 0 ? (((t = Ya(o.d)).length + e) % 2 == 0 && (t += "0"),
    a = Math.sqrt(t),
    e = Za((e + 1) / 2) - (e < 0 || e % 2),
    r = new l(t = a == 1 / 0 ? "5e" + e : (t = a.toExponential()).slice(0, t.indexOf("e") + 1) + e)) : r = new l(a.toString()),
    a = s = (n = l.precision) + 3; ; )
        if (r = (i = r).plus(Wa(o, i, s + 2)).times(.5),
        Ya(i.d).slice(0, s) === (t = Ya(r.d)).slice(0, s)) {
            if (t = t.slice(s - 3, s + 1),
            a == s && "4999" == t) {
                if (ri(i, n + 1, 0),
                i.times(i).eq(o)) {
                    r = i;
                    break
                }
            } else if ("9999" != t)
                break;
            s += 4
        }
    return Ma = !0,
    ri(r, n)
}
,
Ka.times = Ka.mul = function(e) {
    var t, n, r, a, i, s, o, l, u, c = this, d = c.constructor, p = c.d, h = (e = new d(e)).d;
    if (!c.s || !e.s)
        return new d(0);
    for (e.s *= c.s,
    n = c.e + e.e,
    (l = p.length) < (u = h.length) && (i = p,
    p = h,
    h = i,
    s = l,
    l = u,
    u = s),
    i = [],
    r = s = l + u; r--; )
        i.push(0);
    for (r = u; --r >= 0; ) {
        for (t = 0,
        a = l + r; a > r; )
            o = i[a] + h[r] * p[a - r - 1] + t,
            i[a--] = o % Va | 0,
            t = o / Va | 0;
        i[a] = (i[a] + t) % Va | 0
    }
    for (; !i[--s]; )
        i.pop();
    return t ? ++n : i.shift(),
    e.d = i,
    e.e = n,
    Ma ? ri(e, d.precision) : e
}
,
Ka.toDecimalPlaces = Ka.todp = function(e, t) {
    var n = this
      , r = n.constructor;
    return n = new r(n),
    void 0 === e ? n : (za(e, 0, xa),
    void 0 === t ? t = r.rounding : za(t, 0, 8),
    ri(n, e + Ja(n) + 1, t))
}
,
Ka.toExponential = function(e, t) {
    var n, r = this, a = r.constructor;
    return void 0 === e ? n = ii(r, !0) : (za(e, 0, xa),
    void 0 === t ? t = a.rounding : za(t, 0, 8),
    n = ii(r = ri(new a(r), e + 1, t), !0, e + 1)),
    n
}
,
Ka.toFixed = function(e, t) {
    var n, r, a = this, i = a.constructor;
    return void 0 === e ? ii(a) : (za(e, 0, xa),
    void 0 === t ? t = i.rounding : za(t, 0, 8),
    n = ii((r = ri(new i(a), e + Ja(a) + 1, t)).abs(), !1, e + Ja(r) + 1),
    a.isneg() && !a.isZero() ? "-" + n : n)
}
,
Ka.toInteger = Ka.toint = function() {
    var e = this
      , t = e.constructor;
    return ri(new t(e), Ja(e) + 1, t.rounding)
}
,
Ka.toNumber = function() {
    return +this
}
,
Ka.toPower = Ka.pow = function(e) {
    var t, n, r, a, i, s, o = this, l = o.constructor, u = +(e = new l(e));
    if (!e.s)
        return new l(Ua);
    if (!(o = new l(o)).s) {
        if (e.s < 1)
            throw Error(Pa + "Infinity");
        return o
    }
    if (o.eq(Ua))
        return o;
    if (r = l.precision,
    e.eq(Ua))
        return ri(o, r);
    if (s = (t = e.e) >= (n = e.d.length - 1),
    i = o.s,
    s) {
        if ((n = u < 0 ? -u : u) <= $a) {
            for (a = new l(Ua),
            t = Math.ceil(r / 7 + 4),
            Ma = !1; n % 2 && si((a = a.times(o)).d, t),
            0 !== (n = Za(n / 2)); )
                si((o = o.times(o)).d, t);
            return Ma = !0,
            e.s < 0 ? new l(Ua).div(a) : ri(a, r)
        }
    } else if (i < 0)
        throw Error(Pa + "NaN");
    return i = i < 0 && 1 & e.d[Math.max(t, n)] ? -1 : 1,
    o.s = 1,
    Ma = !1,
    a = e.times(ti(o, r + 12)),
    Ma = !0,
    (a = Xa(a)).s = i,
    a
}
,
Ka.toPrecision = function(e, t) {
    var n, r, a = this, i = a.constructor;
    return void 0 === e ? r = ii(a, (n = Ja(a)) <= i.toExpNeg || n >= i.toExpPos) : (za(e, 1, xa),
    void 0 === t ? t = i.rounding : za(t, 0, 8),
    r = ii(a = ri(new i(a), e, t), e <= (n = Ja(a)) || n <= i.toExpNeg, e)),
    r
}
,
Ka.toSignificantDigits = Ka.tosd = function(e, t) {
    var n = this.constructor;
    return void 0 === e ? (e = n.precision,
    t = n.rounding) : (za(e, 1, xa),
    void 0 === t ? t = n.rounding : za(t, 0, 8)),
    ri(new n(this), e, t)
}
,
Ka.toString = Ka.valueOf = Ka.val = Ka.toJSON = Ka[Symbol.for("nodejs.util.inspect.custom")] = function() {
    var e = this
      , t = Ja(e)
      , n = e.constructor;
    return ii(e, t <= n.toExpNeg || t >= n.toExpPos)
}
;
var Wa = function() {
    function e(e, t) {
        var n, r = 0, a = e.length;
        for (e = e.slice(); a--; )
            n = e[a] * t + r,
            e[a] = n % Va | 0,
            r = n / Va | 0;
        return r && e.unshift(r),
        e
    }
    function t(e, t, n, r) {
        var a, i;
        if (n != r)
            i = n > r ? 1 : -1;
        else
            for (a = i = 0; a < n; a++)
                if (e[a] != t[a]) {
                    i = e[a] > t[a] ? 1 : -1;
                    break
                }
        return i
    }
    function n(e, t, n) {
        for (var r = 0; n--; )
            e[n] -= r,
            r = e[n] < t[n] ? 1 : 0,
            e[n] = r * Va + e[n] - t[n];
        for (; !e[0] && e.length > 1; )
            e.shift()
    }
    return function(r, a, i, s) {
        var o, l, u, c, d, p, h, f, m, _, g, v, y, E, T, b, S, I, A = r.constructor, N = r.s == a.s ? 1 : -1, w = r.d, O = a.d;
        if (!r.s)
            return new A(r);
        if (!a.s)
            throw Error(Pa + "Division by zero");
        for (l = r.e - a.e,
        S = O.length,
        T = w.length,
        f = (h = new A(N)).d = [],
        u = 0; O[u] == (w[u] || 0); )
            ++u;
        if (O[u] > (w[u] || 0) && --l,
        (v = null == i ? i = A.precision : s ? i + (Ja(r) - Ja(a)) + 1 : i) < 0)
            return new A(0);
        if (v = v / 7 + 2 | 0,
        u = 0,
        1 == S)
            for (c = 0,
            O = O[0],
            v++; (u < T || c) && v--; u++)
                y = c * Va + (w[u] || 0),
                f[u] = y / O | 0,
                c = y % O | 0;
        else {
            for ((c = Va / (O[0] + 1) | 0) > 1 && (O = e(O, c),
            w = e(w, c),
            S = O.length,
            T = w.length),
            E = S,
            _ = (m = w.slice(0, S)).length; _ < S; )
                m[_++] = 0;
            (I = O.slice()).unshift(0),
            b = O[0],
            O[1] >= Va / 2 && ++b;
            do {
                c = 0,
                (o = t(O, m, S, _)) < 0 ? (g = m[0],
                S != _ && (g = g * Va + (m[1] || 0)),
                (c = g / b | 0) > 1 ? (c >= Va && (c = Va - 1),
                1 == (o = t(d = e(O, c), m, p = d.length, _ = m.length)) && (c--,
                n(d, S < p ? I : O, p))) : (0 == c && (o = c = 1),
                d = O.slice()),
                (p = d.length) < _ && d.unshift(0),
                n(m, d, _),
                -1 == o && (o = t(O, m, S, _ = m.length)) < 1 && (c++,
                n(m, S < _ ? I : O, _)),
                _ = m.length) : 0 === o && (c++,
                m = [0]),
                f[u++] = c,
                o && m[0] ? m[_++] = w[E] || 0 : (m = [w[E]],
                _ = 1)
            } while ((E++ < T || void 0 !== m[0]) && v--)
        }
        return f[0] || f.shift(),
        h.e = l,
        ri(h, s ? i + Ja(h) + 1 : i)
    }
}();
function Xa(e, t) {
    var n, r, a, i, s, o = 0, l = 0, u = e.constructor, c = u.precision;
    if (Ja(e) > 16)
        throw Error(Ga + Ja(e));
    if (!e.s)
        return new u(Ua);
    for (Ma = !1,
    s = c,
    i = new u(.03125); e.abs().gte(.1); )
        e = e.times(i),
        l += 5;
    for (s += Math.log(Ba(2, l)) / Math.LN10 * 2 + 5 | 0,
    n = r = a = new u(Ua),
    u.precision = s; ; ) {
        if (r = ri(r.times(e), s),
        n = n.times(++o),
        Ya((i = a.plus(Wa(r, n, s))).d).slice(0, s) === Ya(a.d).slice(0, s)) {
            for (; l--; )
                a = ri(a.times(a), s);
            return u.precision = c,
            null == t ? (Ma = !0,
            ri(a, c)) : a
        }
        a = i
    }
}
function Ja(e) {
    for (var t = 7 * e.e, n = e.d[0]; n >= 10; n /= 10)
        t++;
    return t
}
function Qa(e, t, n) {
    if (t > e.LN10.sd())
        throw Ma = !0,
        n && (e.precision = n),
        Error(Pa + "LN10 precision limit exceeded");
    return ri(new e(e.LN10), t)
}
function ei(e) {
    for (var t = ""; e--; )
        t += "0";
    return t
}
function ti(e, t) {
    var n, r, a, i, s, o, l, u, c, d = 1, p = e, h = p.d, f = p.constructor, m = f.precision;
    if (p.s < 1)
        throw Error(Pa + (p.s ? "NaN" : "-Infinity"));
    if (p.eq(Ua))
        return new f(0);
    if (null == t ? (Ma = !1,
    u = m) : u = t,
    p.eq(10))
        return null == t && (Ma = !0),
        Qa(f, u);
    if (u += 10,
    f.precision = u,
    r = (n = Ya(h)).charAt(0),
    i = Ja(p),
    !(Math.abs(i) < 15e14))
        return l = Qa(f, u + 2, m).times(i + ""),
        p = ti(new f(r + "." + n.slice(1)), u - 10).plus(l),
        f.precision = m,
        null == t ? (Ma = !0,
        ri(p, m)) : p;
    for (; r < 7 && 1 != r || 1 == r && n.charAt(1) > 3; )
        r = (n = Ya((p = p.times(e)).d)).charAt(0),
        d++;
    for (i = Ja(p),
    r > 1 ? (p = new f("0." + n),
    i++) : p = new f(r + "." + n.slice(1)),
    o = s = p = Wa(p.minus(Ua), p.plus(Ua), u),
    c = ri(p.times(p), u),
    a = 3; ; ) {
        if (s = ri(s.times(c), u),
        Ya((l = o.plus(Wa(s, new f(a), u))).d).slice(0, u) === Ya(o.d).slice(0, u))
            return o = o.times(2),
            0 !== i && (o = o.plus(Qa(f, u + 2, m).times(i + ""))),
            o = Wa(o, new f(d), u),
            f.precision = m,
            null == t ? (Ma = !0,
            ri(o, m)) : o;
        o = l,
        a += 2
    }
}
function ni(e, t) {
    var n, r, a;
    for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
    (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r),
    n += +t.slice(r + 1),
    t = t.substring(0, r)) : n < 0 && (n = t.length),
    r = 0; 48 === t.charCodeAt(r); )
        ++r;
    for (a = t.length; 48 === t.charCodeAt(a - 1); )
        --a;
    if (t = t.slice(r, a)) {
        if (a -= r,
        n = n - r - 1,
        e.e = Za(n / 7),
        e.d = [],
        r = (n + 1) % 7,
        n < 0 && (r += 7),
        r < a) {
            for (r && e.d.push(+t.slice(0, r)),
            a -= 7; r < a; )
                e.d.push(+t.slice(r, r += 7));
            r = 7 - (t = t.slice(r)).length
        } else
            r -= a;
        for (; r--; )
            t += "0";
        if (e.d.push(+t),
        Ma && (e.e > Fa || e.e < -Fa))
            throw Error(Ga + n)
    } else
        e.s = 0,
        e.e = 0,
        e.d = [0];
    return e
}
function ri(e, t, n) {
    var r, a, i, s, o, l, u, c, d = e.d;
    for (s = 1,
    i = d[0]; i >= 10; i /= 10)
        s++;
    if ((r = t - s) < 0)
        r += 7,
        a = t,
        u = d[c = 0];
    else {
        if ((c = Math.ceil((r + 1) / 7)) >= (i = d.length))
            return e;
        for (u = i = d[c],
        s = 1; i >= 10; i /= 10)
            s++;
        a = (r %= 7) - 7 + s
    }
    if (void 0 !== n && (o = u / (i = Ba(10, s - a - 1)) % 10 | 0,
    l = t < 0 || void 0 !== d[c + 1] || u % i,
    l = n < 4 ? (o || l) && (0 == n || n == (e.s < 0 ? 3 : 2)) : o > 5 || 5 == o && (4 == n || l || 6 == n && (r > 0 ? a > 0 ? u / Ba(10, s - a) : 0 : d[c - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7))),
    t < 1 || !d[0])
        return l ? (i = Ja(e),
        d.length = 1,
        t = t - i - 1,
        d[0] = Ba(10, (7 - t % 7) % 7),
        e.e = Za(-t / 7) || 0) : (d.length = 1,
        d[0] = e.e = e.s = 0),
        e;
    if (0 == r ? (d.length = c,
    i = 1,
    c--) : (d.length = c + 1,
    i = Ba(10, 7 - r),
    d[c] = a > 0 ? (u / Ba(10, s - a) % Ba(10, a) | 0) * i : 0),
    l)
        for (; ; ) {
            if (0 == c) {
                (d[0] += i) == Va && (d[0] = 1,
                ++e.e);
                break
            }
            if (d[c] += i,
            d[c] != Va)
                break;
            d[c--] = 0,
            i = 1
        }
    for (r = d.length; 0 === d[--r]; )
        d.pop();
    if (Ma && (e.e > Fa || e.e < -Fa))
        throw Error(Ga + Ja(e));
    return e
}
function ai(e, t) {
    var n, r, a, i, s, o, l, u, c, d, p = e.constructor, h = p.precision;
    if (!e.s || !t.s)
        return t.s ? t.s = -t.s : t = new p(e),
        Ma ? ri(t, h) : t;
    if (l = e.d,
    d = t.d,
    r = t.e,
    u = e.e,
    l = l.slice(),
    s = u - r) {
        for ((c = s < 0) ? (n = l,
        s = -s,
        o = d.length) : (n = d,
        r = u,
        o = l.length),
        s > (a = Math.max(Math.ceil(h / 7), o) + 2) && (s = a,
        n.length = 1),
        n.reverse(),
        a = s; a--; )
            n.push(0);
        n.reverse()
    } else {
        for ((c = (a = l.length) < (o = d.length)) && (o = a),
        a = 0; a < o; a++)
            if (l[a] != d[a]) {
                c = l[a] < d[a];
                break
            }
        s = 0
    }
    for (c && (n = l,
    l = d,
    d = n,
    t.s = -t.s),
    o = l.length,
    a = d.length - o; a > 0; --a)
        l[o++] = 0;
    for (a = d.length; a > s; ) {
        if (l[--a] < d[a]) {
            for (i = a; i && 0 === l[--i]; )
                l[i] = Va - 1;
            --l[i],
            l[a] += Va
        }
        l[a] -= d[a]
    }
    for (; 0 === l[--o]; )
        l.pop();
    for (; 0 === l[0]; l.shift())
        --r;
    return l[0] ? (t.d = l,
    t.e = r,
    Ma ? ri(t, h) : t) : new p(0)
}
function ii(e, t, n) {
    var r, a = Ja(e), i = Ya(e.d), s = i.length;
    return t ? (n && (r = n - s) > 0 ? i = i.charAt(0) + "." + i.slice(1) + ei(r) : s > 1 && (i = i.charAt(0) + "." + i.slice(1)),
    i = i + (a < 0 ? "e" : "e+") + a) : a < 0 ? (i = "0." + ei(-a - 1) + i,
    n && (r = n - s) > 0 && (i += ei(r))) : a >= s ? (i += ei(a + 1 - s),
    n && (r = n - a - 1) > 0 && (i = i + "." + ei(r))) : ((r = a + 1) < s && (i = i.slice(0, r) + "." + i.slice(r)),
    n && (r = n - s) > 0 && (a + 1 === s && (i += "."),
    i += ei(r))),
    e.s < 0 ? "-" + i : i
}
function si(e, t) {
    if (e.length > t)
        return e.length = t,
        !0
}
function oi(e) {
    if (!e || "object" != typeof e)
        throw Error(Pa + "Object expected");
    var t, n, r, a = ["precision", 1, xa, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
    for (t = 0; t < a.length; t += 3)
        if (void 0 !== (r = e[n = a[t]])) {
            if (!(Za(r) === r && r >= a[t + 1] && r <= a[t + 2]))
                throw Error(ja + n + ": " + r);
            this[n] = r
        }
    if (void 0 !== (r = e[n = "LN10"])) {
        if (r != Math.LN10)
            throw Error(ja + n + ": " + r);
        this[n] = new this(r)
    }
    return this
}
var li, ui, ci = function e(t) {
    var n, r, a;
    function i(e) {
        var t = this;
        if (!(t instanceof i))
            return new i(e);
        if (t.constructor = i,
        e instanceof i)
            return t.s = e.s,
            t.e = e.e,
            void (t.d = (e = e.d) ? e.slice() : e);
        if ("number" == typeof e) {
            if (0 * e != 0)
                throw Error(ja + e);
            if (e > 0)
                t.s = 1;
            else {
                if (!(e < 0))
                    return t.s = 0,
                    t.e = 0,
                    void (t.d = [0]);
                e = -e,
                t.s = -1
            }
            return e === ~~e && e < 1e7 ? (t.e = 0,
            void (t.d = [e])) : ni(t, e.toString())
        }
        if ("string" != typeof e)
            throw Error(ja + e);
        if (45 === e.charCodeAt(0) ? (e = e.slice(1),
        t.s = -1) : t.s = 1,
        !Ha.test(e))
            throw Error(ja + e);
        ni(t, e)
    }
    if (i.prototype = Ka,
    i.ROUND_UP = 0,
    i.ROUND_DOWN = 1,
    i.ROUND_CEIL = 2,
    i.ROUND_FLOOR = 3,
    i.ROUND_HALF_UP = 4,
    i.ROUND_HALF_DOWN = 5,
    i.ROUND_HALF_EVEN = 6,
    i.ROUND_HALF_CEIL = 7,
    i.ROUND_HALF_FLOOR = 8,
    i.clone = e,
    i.config = i.set = oi,
    void 0 === t && (t = {}),
    t)
        for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"],
        n = 0; n < a.length; )
            t.hasOwnProperty(r = a[n++]) || (t[r] = this[r]);
    return i.config(t),
    i
}({
    precision: 20,
    rounding: 4,
    toExpNeg: -7,
    toExpPos: 21,
    LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
});
Ua = new ci(1),
(ui = li || (li = {})).AED = "aed",
ui.AFN = "afn",
ui.ALL = "all",
ui.AMD = "amd",
ui.ANG = "ang",
ui.AOA = "aoa",
ui.ARS = "ars",
ui.AUD = "aud",
ui.AWG = "awg",
ui.AZN = "azn",
ui.BAM = "bam",
ui.BBD = "bbd",
ui.BDT = "bdt",
ui.BGN = "bgn",
ui.BHD = "bhd",
ui.BIF = "bif",
ui.BMD = "bmd",
ui.BND = "bnd",
ui.BOB = "bob",
ui.BOV = "bov",
ui.BRL = "brl",
ui.BSD = "bsd",
ui.BTN = "btn",
ui.BWP = "bwp",
ui.BYN = "byn",
ui.BYR = "byr",
ui.BZD = "bzd",
ui.CAD = "cad",
ui.CDF = "cdf",
ui.CHE = "che",
ui.CHF = "chf",
ui.CHW = "chw",
ui.CLF = "clf",
ui.CLP = "clp",
ui.CNY = "cny",
ui.COP = "cop",
ui.COU = "cou",
ui.CRC = "crc",
ui.CUC = "cuc",
ui.CUP = "cup",
ui.CVE = "cve",
ui.CZK = "czk",
ui.DJF = "djf",
ui.DKK = "dkk",
ui.DOP = "dop",
ui.DZD = "dzd",
ui.EGP = "egp",
ui.ERN = "ern",
ui.ETB = "etb",
ui.EUR = "eur",
ui.FJD = "fjd",
ui.FKP = "fkp",
ui.GBP = "gbp",
ui.GEL = "gel",
ui.GHS = "ghs",
ui.GIP = "gip",
ui.GMD = "gmd",
ui.GNF = "gnf",
ui.GTQ = "gtq",
ui.GYD = "gyd",
ui.HKD = "hkd",
ui.HNL = "hnl",
ui.HRK = "hrk",
ui.HTG = "htg",
ui.HUF = "huf",
ui.IDR = "idr",
ui.ILS = "ils",
ui.INR = "inr",
ui.IQD = "iqd",
ui.IRR = "irr",
ui.ISK = "isk",
ui.JMD = "jmd",
ui.JOD = "jod",
ui.JPY = "jpy",
ui.KES = "kes",
ui.KGS = "kgs",
ui.KHR = "khr",
ui.KMF = "kmf",
ui.KPW = "kpw",
ui.KRW = "krw",
ui.KWD = "kwd",
ui.KYD = "kyd",
ui.KZT = "kzt",
ui.LAK = "lak",
ui.LBP = "lbp",
ui.LKR = "lkr",
ui.LRD = "lrd",
ui.LSL = "lsl",
ui.LTL = "ltl",
ui.LVL = "lvl",
ui.LYD = "lyd",
ui.MAD = "mad",
ui.MDL = "mdl",
ui.MGA = "mga",
ui.MKD = "mkd",
ui.MMK = "mmk",
ui.MNT = "mnt",
ui.MOP = "mop",
ui.MRO = "mro",
ui.MUR = "mur",
ui.MVR = "mvr",
ui.MWK = "mwk",
ui.MXN = "mxn",
ui.MXV = "mxv",
ui.MYR = "myr",
ui.MZN = "mzn",
ui.NAD = "nad",
ui.NGN = "ngn",
ui.NIO = "nio",
ui.NOK = "nok",
ui.NPR = "npr",
ui.NZD = "nzd",
ui.OMR = "omr",
ui.PAB = "pab",
ui.PEN = "pen",
ui.PGK = "pgk",
ui.PHP = "php",
ui.PKR = "pkr",
ui.PLN = "pln",
ui.PYG = "pyg",
ui.QAR = "qar",
ui.RON = "ron",
ui.RSD = "rsd",
ui.RUB = "rub",
ui.RWF = "rwf",
ui.SAR = "sar",
ui.SBD = "sbd",
ui.SCR = "scr",
ui.SDG = "sdg",
ui.SEK = "sek",
ui.SGD = "sgd",
ui.SHP = "shp",
ui.SLL = "sll",
ui.SOS = "sos",
ui.SRD = "srd",
ui.SSP = "ssp",
ui.STD = "std",
ui.SVC = "svc",
ui.SYP = "syp",
ui.SZL = "szl",
ui.THB = "thb",
ui.TJS = "tjs",
ui.TMT = "tmt",
ui.TND = "tnd",
ui.TOP = "top",
ui.TRY = "try",
ui.TTD = "ttd",
ui.TWD = "twd",
ui.TZS = "tzs",
ui.UAH = "uah",
ui.UGX = "ugx",
ui.USD = "usd",
ui.USN = "usn",
ui.USS = "uss",
ui.UYI = "uyi",
ui.UYU = "uyu",
ui.UZS = "uzs",
ui.VEF = "vef",
ui.VND = "vnd",
ui.VUV = "vuv",
ui.WST = "wst",
ui.XAF = "xaf",
ui.XAG = "xag",
ui.XAU = "xau",
ui.XBA = "xba",
ui.XBB = "xbb",
ui.XBC = "xbc",
ui.XBD = "xbd",
ui.XCD = "xcd",
ui.XDR = "xdr",
ui.XFU = "xfu",
ui.XOF = "xof",
ui.XPD = "xpd",
ui.XPF = "xpf",
ui.XPT = "xpt",
ui.XSU = "xsu",
ui.XTS = "xts",
ui.XUA = "xua",
ui.YER = "yer",
ui.ZAR = "zar",
ui.ZMW = "zmw",
ui.ZWL = "zwl",
li.AED,
li.AFN,
li.ALL,
li.AMD,
li.ANG,
li.AOA,
li.ARS,
li.AUD,
li.AWG,
li.AZN,
li.BAM,
li.BBD,
li.BDT,
li.BGN,
li.BHD,
li.BIF,
li.BMD,
li.BND,
li.BOB,
li.BOV,
li.BRL,
li.BSD,
li.BTN,
li.BWP,
li.BYR,
li.BYN,
li.BZD,
li.CAD,
li.CDF,
li.CHE,
li.CHF,
li.CHW,
li.CLF,
li.CLP,
li.CNY,
li.COP,
li.COU,
li.CRC,
li.CUC,
li.CUP,
li.CVE,
li.CZK,
li.DJF,
li.DKK,
li.DOP,
li.DZD,
li.EGP,
li.ERN,
li.ETB,
li.EUR,
li.FJD,
li.FKP,
li.GBP,
li.GEL,
li.GHS,
li.GIP,
li.GMD,
li.GNF,
li.GTQ,
li.GYD,
li.HKD,
li.HNL,
li.HRK,
li.HTG,
li.HUF,
li.IDR,
li.ILS,
li.INR,
li.IQD,
li.IRR,
li.ISK,
li.JMD,
li.JOD,
li.JPY,
li.KES,
li.KGS,
li.KHR,
li.KMF,
li.KPW,
li.KRW,
li.KWD,
li.KYD,
li.KZT,
li.LAK,
li.LBP,
li.LKR,
li.LRD,
li.LSL,
li.LTL,
li.LVL,
li.LYD,
li.MAD,
li.MDL,
li.MGA,
li.MKD,
li.MMK,
li.MNT,
li.MOP,
li.MRO,
li.MUR,
li.MVR,
li.MWK,
li.MXN,
li.MXV,
li.MYR,
li.MZN,
li.NAD,
li.NGN,
li.NIO,
li.NOK,
li.NPR,
li.NZD,
li.OMR,
li.PAB,
li.PEN,
li.PGK,
li.PHP,
li.PKR,
li.PLN,
li.PYG,
li.QAR,
li.RON,
li.RSD,
li.RUB,
li.RWF,
li.SAR,
li.SBD,
li.SCR,
li.SDG,
li.SEK,
li.SGD,
li.SHP,
li.SLL,
li.SOS,
li.SRD,
li.SSP,
li.STD,
li.SVC,
li.SYP,
li.SZL,
li.THB,
li.TJS,
li.TMT,
li.TND,
li.TOP,
li.TRY,
li.TTD,
li.TWD,
li.TZS,
li.UAH,
li.UGX,
li.USD,
li.USN,
li.USS,
li.UYI,
li.UYU,
li.UZS,
li.VEF,
li.VND,
li.VUV,
li.WST,
li.XAF,
li.XAG,
li.XAU,
li.XBA,
li.XBB,
li.XBC,
li.XBD,
li.XCD,
li.XDR,
li.XFU,
li.XOF,
li.XPD,
li.XPF,
li.XPT,
li.XSU,
li.XTS,
li.XUA,
li.YER,
li.ZAR,
li.ZMW,
li.ZWL;
var di, pi = {
    exports: {}
};
di || (di = 1,
function(e, t) {
    var n = "__lodash_hash_undefined__"
      , r = 9007199254740991
      , a = "[object Arguments]"
      , s = "[object Array]"
      , o = "[object Boolean]"
      , l = "[object Date]"
      , u = "[object Error]"
      , c = "[object Function]"
      , d = "[object Map]"
      , p = "[object Number]"
      , h = "[object Object]"
      , f = "[object Promise]"
      , m = "[object RegExp]"
      , _ = "[object Set]"
      , g = "[object String]"
      , v = "[object Symbol]"
      , y = "[object WeakMap]"
      , E = "[object ArrayBuffer]"
      , T = "[object DataView]"
      , b = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/
      , S = /^\w*$/
      , I = /^\./
      , A = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g
      , N = /\\(\\)?/g
      , w = /^\[object .+?Constructor\]$/
      , O = /^(?:0|[1-9]\d*)$/
      , R = {};
    R["[object Float32Array]"] = R["[object Float64Array]"] = R["[object Int8Array]"] = R["[object Int16Array]"] = R["[object Int32Array]"] = R["[object Uint8Array]"] = R["[object Uint8ClampedArray]"] = R["[object Uint16Array]"] = R["[object Uint32Array]"] = !0,
    R[a] = R[s] = R[E] = R[o] = R[T] = R[l] = R[u] = R[c] = R[d] = R[p] = R[h] = R[m] = R[_] = R[g] = R[y] = !1;
    var D = "object" == typeof i && i && i.Object === Object && i
      , C = "object" == typeof self && self && self.Object === Object && self
      , k = D || C || Function("return this")()
      , L = t && !t.nodeType && t
      , U = L && e && !e.nodeType && e
      , x = U && U.exports === L && D.process
      , M = function() {
        try {
            return x && x.binding("util")
        } catch (e) {}
    }()
      , P = M && M.isTypedArray;
    function j(e, t) {
        for (var n = -1, r = e ? e.length : 0; ++n < r && !1 !== t(e[n], n, e); )
            ;
        return e
    }
    function G(e, t) {
        for (var n = -1, r = e ? e.length : 0; ++n < r; )
            if (t(e[n], n, e))
                return !0;
        return !1
    }
    function Z(e) {
        var t = !1;
        if (null != e && "function" != typeof e.toString)
            try {
                t = !!(e + "")
            } catch (n) {}
        return t
    }
    function B(e) {
        var t = -1
          , n = Array(e.size);
        return e.forEach(function(e, r) {
            n[++t] = [r, e]
        }),
        n
    }
    function H(e, t) {
        return function(n) {
            return e(t(n))
        }
    }
    function V(e) {
        var t = -1
          , n = Array(e.size);
        return e.forEach(function(e) {
            n[++t] = e
        }),
        n
    }
    var $, F = Array.prototype, K = Function.prototype, q = Object.prototype, z = k["__core-js_shared__"], Y = ($ = /[^.]+$/.exec(z && z.keys && z.keys.IE_PROTO || "")) ? "Symbol(src)_1." + $ : "", W = K.toString, X = q.hasOwnProperty, J = q.toString, Q = RegExp("^" + W.call(X).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"), ee = k.Symbol, te = k.Uint8Array, ne = H(Object.getPrototypeOf, Object), re = Object.create, ae = q.propertyIsEnumerable, ie = F.splice, se = H(Object.keys, Object), oe = Ge(k, "DataView"), le = Ge(k, "Map"), ue = Ge(k, "Promise"), ce = Ge(k, "Set"), de = Ge(k, "WeakMap"), pe = Ge(Object, "create"), he = qe(oe), fe = qe(le), me = qe(ue), _e = qe(ce), ge = qe(de), ve = ee ? ee.prototype : void 0, ye = ve ? ve.valueOf : void 0, Ee = ve ? ve.toString : void 0;
    function Te(e) {
        var t = -1
          , n = e ? e.length : 0;
        for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1])
        }
    }
    function be(e) {
        var t = -1
          , n = e ? e.length : 0;
        for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1])
        }
    }
    function Se(e) {
        var t = -1
          , n = e ? e.length : 0;
        for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1])
        }
    }
    function Ie(e) {
        var t = -1
          , n = e ? e.length : 0;
        for (this.__data__ = new Se; ++t < n; )
            this.add(e[t])
    }
    function Ae(e) {
        this.__data__ = new be(e)
    }
    function Ne(e, t) {
        var n = Xe(e) || We(e) ? function(e, t) {
            for (var n = -1, r = Array(e); ++n < e; )
                r[n] = t(n);
            return r
        }(e.length, String) : []
          , r = n.length
          , a = !!r;
        for (var i in e)
            !X.call(e, i) || a && ("length" == i || Be(i, r)) || n.push(i);
        return n
    }
    function we(e, t) {
        for (var n = e.length; n--; )
            if (Ye(e[n][0], t))
                return n;
        return -1
    }
    Te.prototype.clear = function() {
        this.__data__ = pe ? pe(null) : {}
    }
    ,
    Te.prototype.delete = function(e) {
        return this.has(e) && delete this.__data__[e]
    }
    ,
    Te.prototype.get = function(e) {
        var t = this.__data__;
        if (pe) {
            var r = t[e];
            return r === n ? void 0 : r
        }
        return X.call(t, e) ? t[e] : void 0
    }
    ,
    Te.prototype.has = function(e) {
        var t = this.__data__;
        return pe ? void 0 !== t[e] : X.call(t, e)
    }
    ,
    Te.prototype.set = function(e, t) {
        return this.__data__[e] = pe && void 0 === t ? n : t,
        this
    }
    ,
    be.prototype.clear = function() {
        this.__data__ = []
    }
    ,
    be.prototype.delete = function(e) {
        var t = this.__data__
          , n = we(t, e);
        return !(n < 0 || (n == t.length - 1 ? t.pop() : ie.call(t, n, 1),
        0))
    }
    ,
    be.prototype.get = function(e) {
        var t = this.__data__
          , n = we(t, e);
        return n < 0 ? void 0 : t[n][1]
    }
    ,
    be.prototype.has = function(e) {
        return we(this.__data__, e) > -1
    }
    ,
    be.prototype.set = function(e, t) {
        var n = this.__data__
          , r = we(n, e);
        return r < 0 ? n.push([e, t]) : n[r][1] = t,
        this
    }
    ,
    Se.prototype.clear = function() {
        this.__data__ = {
            hash: new Te,
            map: new (le || be),
            string: new Te
        }
    }
    ,
    Se.prototype.delete = function(e) {
        return je(this, e).delete(e)
    }
    ,
    Se.prototype.get = function(e) {
        return je(this, e).get(e)
    }
    ,
    Se.prototype.has = function(e) {
        return je(this, e).has(e)
    }
    ,
    Se.prototype.set = function(e, t) {
        return je(this, e).set(e, t),
        this
    }
    ,
    Ie.prototype.add = Ie.prototype.push = function(e) {
        return this.__data__.set(e, n),
        this
    }
    ,
    Ie.prototype.has = function(e) {
        return this.__data__.has(e)
    }
    ,
    Ae.prototype.clear = function() {
        this.__data__ = new be
    }
    ,
    Ae.prototype.delete = function(e) {
        return this.__data__.delete(e)
    }
    ,
    Ae.prototype.get = function(e) {
        return this.__data__.get(e)
    }
    ,
    Ae.prototype.has = function(e) {
        return this.__data__.has(e)
    }
    ,
    Ae.prototype.set = function(e, t) {
        var n = this.__data__;
        if (n instanceof be) {
            var r = n.__data__;
            if (!le || r.length < 199)
                return r.push([e, t]),
                this;
            n = this.__data__ = new Se(r)
        }
        return n.set(e, t),
        this
    }
    ;
    var Oe = function(e, t, n) {
        for (var r = -1, a = Object(e), i = n(e), s = i.length; s--; ) {
            var o = i[++r];
            if (!1 === t(a[o], o, a))
                break
        }
        return e
    };
    function Re(e, t) {
        return e && Oe(e, t, st)
    }
    function De(e, t) {
        for (var n = 0, r = (t = He(t, e) ? [t] : Me(t)).length; null != e && n < r; )
            e = e[Ke(t[n++])];
        return n && n == r ? e : void 0
    }
    function Ce(e, t) {
        return null != e && t in Object(e)
    }
    function ke(e, t, n, r, i) {
        return e === t || (null == e || null == t || !tt(e) && !nt(t) ? e != e && t != t : function(e, t, n, r, i, c) {
            var f = Xe(e)
              , y = Xe(t)
              , b = s
              , S = s;
            f || (b = (b = Ze(e)) == a ? h : b),
            y || (S = (S = Ze(t)) == a ? h : S);
            var I = b == h && !Z(e)
              , A = S == h && !Z(t)
              , N = b == S;
            if (N && !I)
                return c || (c = new Ae),
                f || it(e) ? Pe(e, t, n, r, i, c) : function(e, t, n, r, a, i, s) {
                    switch (n) {
                    case T:
                        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
                            return !1;
                        e = e.buffer,
                        t = t.buffer;
                    case E:
                        return !(e.byteLength != t.byteLength || !r(new te(e), new te(t)));
                    case o:
                    case l:
                    case p:
                        return Ye(+e, +t);
                    case u:
                        return e.name == t.name && e.message == t.message;
                    case m:
                    case g:
                        return e == t + "";
                    case d:
                        var c = B;
                    case _:
                        var h = 2 & i;
                        if (c || (c = V),
                        e.size != t.size && !h)
                            return !1;
                        var f = s.get(e);
                        if (f)
                            return f == t;
                        i |= 1,
                        s.set(e, t);
                        var y = Pe(c(e), c(t), r, a, i, s);
                        return s.delete(e),
                        y;
                    case v:
                        if (ye)
                            return ye.call(e) == ye.call(t)
                    }
                    return !1
                }(e, t, b, n, r, i, c);
            if (!(2 & i)) {
                var w = I && X.call(e, "__wrapped__")
                  , O = A && X.call(t, "__wrapped__");
                if (w || O) {
                    var R = w ? e.value() : e
                      , D = O ? t.value() : t;
                    return c || (c = new Ae),
                    n(R, D, r, i, c)
                }
            }
            return !!N && (c || (c = new Ae),
            function(e, t, n, r, a, i) {
                var s = 2 & a
                  , o = st(e)
                  , l = o.length
                  , u = st(t)
                  , c = u.length;
                if (l != c && !s)
                    return !1;
                for (var d = l; d--; ) {
                    var p = o[d];
                    if (!(s ? p in t : X.call(t, p)))
                        return !1
                }
                var h = i.get(e);
                if (h && i.get(t))
                    return h == t;
                var f = !0;
                i.set(e, t),
                i.set(t, e);
                for (var m = s; ++d < l; ) {
                    var _ = e[p = o[d]]
                      , g = t[p];
                    if (r)
                        var v = s ? r(g, _, p, t, e, i) : r(_, g, p, e, t, i);
                    if (!(void 0 === v ? _ === g || n(_, g, r, a, i) : v)) {
                        f = !1;
                        break
                    }
                    m || (m = "constructor" == p)
                }
                if (f && !m) {
                    var y = e.constructor
                      , E = t.constructor;
                    y == E || !("constructor"in e) || !("constructor"in t) || "function" == typeof y && y instanceof y && "function" == typeof E && E instanceof E || (f = !1)
                }
                return i.delete(e),
                i.delete(t),
                f
            }(e, t, n, r, i, c))
        }(e, t, ke, n, r, i))
    }
    function Le(e) {
        return !(!tt(e) || (t = e,
        Y && Y in t)) && (Qe(e) || Z(e) ? Q : w).test(qe(e));
        var t
    }
    function Ue(e) {
        return "function" == typeof e ? e : null == e ? ot : "object" == typeof e ? Xe(e) ? function(e, t) {
            return He(e) && Ve(t) ? $e(Ke(e), t) : function(n) {
                var r = function(e, t, n) {
                    var r = null == e ? void 0 : De(e, t);
                    return void 0 === r ? n : r
                }(n, e);
                return void 0 === r && r === t ? function(e, t) {
                    return null != e && function(e, t, n) {
                        t = He(t, e) ? [t] : Me(t);
                        for (var r, a = -1, i = t.length; ++a < i; ) {
                            var s = Ke(t[a]);
                            if (!(r = null != e && n(e, s)))
                                break;
                            e = e[s]
                        }
                        return r || !!(i = e ? e.length : 0) && et(i) && Be(s, i) && (Xe(e) || We(e))
                    }(e, t, Ce)
                }(n, e) : ke(t, r, void 0, 3)
            }
        }(e[0], e[1]) : (n = function(e) {
            for (var t = st(e), n = t.length; n--; ) {
                var r = t[n]
                  , a = e[r];
                t[n] = [r, a, Ve(a)]
            }
            return t
        }(t = e),
        1 == n.length && n[0][2] ? $e(n[0][0], n[0][1]) : function(e) {
            return e === t || function(e, t, n, r) {
                var a = n.length
                  , i = a;
                if (null == e)
                    return !i;
                for (e = Object(e); a--; ) {
                    var s = n[a];
                    if (s[2] ? s[1] !== e[s[0]] : !(s[0]in e))
                        return !1
                }
                for (; ++a < i; ) {
                    var o = (s = n[a])[0]
                      , l = e[o]
                      , u = s[1];
                    if (s[2]) {
                        if (void 0 === l && !(o in e))
                            return !1
                    } else if (!ke(u, l, r, 3, new Ae))
                        return !1
                }
                return !0
            }(e, 0, n)
        }
        ) : He(r = e) ? (a = Ke(r),
        function(e) {
            return null == e ? void 0 : e[a]
        }
        ) : function(e) {
            return function(t) {
                return De(t, e)
            }
        }(r);
        var t, n, r, a
    }
    function xe(e) {
        if (n = (t = e) && t.constructor,
        r = "function" == typeof n && n.prototype || q,
        t !== r)
            return se(e);
        var t, n, r, a = [];
        for (var i in Object(e))
            X.call(e, i) && "constructor" != i && a.push(i);
        return a
    }
    function Me(e) {
        return Xe(e) ? e : Fe(e)
    }
    function Pe(e, t, n, r, a, i) {
        var s = 2 & a
          , o = e.length
          , l = t.length;
        if (o != l && !(s && l > o))
            return !1;
        var u = i.get(e);
        if (u && i.get(t))
            return u == t;
        var c = -1
          , d = !0
          , p = 1 & a ? new Ie : void 0;
        for (i.set(e, t),
        i.set(t, e); ++c < o; ) {
            var h = e[c]
              , f = t[c];
            if (r)
                var m = s ? r(f, h, c, t, e, i) : r(h, f, c, e, t, i);
            if (void 0 !== m) {
                if (m)
                    continue;
                d = !1;
                break
            }
            if (p) {
                if (!G(t, function(e, t) {
                    if (!p.has(t) && (h === e || n(h, e, r, a, i)))
                        return p.add(t)
                })) {
                    d = !1;
                    break
                }
            } else if (h !== f && !n(h, f, r, a, i)) {
                d = !1;
                break
            }
        }
        return i.delete(e),
        i.delete(t),
        d
    }
    function je(e, t) {
        var n, r, a = e.__data__;
        return ("string" == (r = typeof (n = t)) || "number" == r || "symbol" == r || "boolean" == r ? "__proto__" !== n : null === n) ? a["string" == typeof t ? "string" : "hash"] : a.map
    }
    function Ge(e, t) {
        var n = function(e, t) {
            return null == e ? void 0 : e[t]
        }(e, t);
        return Le(n) ? n : void 0
    }
    var Ze = function(e) {
        return J.call(e)
    };
    function Be(e, t) {
        return !!(t = null == t ? r : t) && ("number" == typeof e || O.test(e)) && e > -1 && e % 1 == 0 && e < t
    }
    function He(e, t) {
        if (Xe(e))
            return !1;
        var n = typeof e;
        return !("number" != n && "symbol" != n && "boolean" != n && null != e && !rt(e)) || S.test(e) || !b.test(e) || null != t && e in Object(t)
    }
    function Ve(e) {
        return e == e && !tt(e)
    }
    function $e(e, t) {
        return function(n) {
            return null != n && n[e] === t && (void 0 !== t || e in Object(n))
        }
    }
    (oe && Ze(new oe(new ArrayBuffer(1))) != T || le && Ze(new le) != d || ue && Ze(ue.resolve()) != f || ce && Ze(new ce) != _ || de && Ze(new de) != y) && (Ze = function(e) {
        var t = J.call(e)
          , n = t == h ? e.constructor : void 0
          , r = n ? qe(n) : void 0;
        if (r)
            switch (r) {
            case he:
                return T;
            case fe:
                return d;
            case me:
                return f;
            case _e:
                return _;
            case ge:
                return y
            }
        return t
    }
    );
    var Fe = ze(function(e) {
        var t;
        e = null == (t = e) ? "" : function(e) {
            if ("string" == typeof e)
                return e;
            if (rt(e))
                return Ee ? Ee.call(e) : "";
            var t = e + "";
            return "0" == t && 1 / e == -1 / 0 ? "-0" : t
        }(t);
        var n = [];
        return I.test(e) && n.push(""),
        e.replace(A, function(e, t, r, a) {
            n.push(r ? a.replace(N, "$1") : t || e)
        }),
        n
    });
    function Ke(e) {
        if ("string" == typeof e || rt(e))
            return e;
        var t = e + "";
        return "0" == t && 1 / e == -1 / 0 ? "-0" : t
    }
    function qe(e) {
        if (null != e) {
            try {
                return W.call(e)
            } catch (t) {}
            try {
                return e + ""
            } catch (t) {}
        }
        return ""
    }
    function ze(e, t) {
        if ("function" != typeof e || t && "function" != typeof t)
            throw new TypeError("Expected a function");
        var n = function() {
            var r = arguments
              , a = t ? t.apply(this, r) : r[0]
              , i = n.cache;
            if (i.has(a))
                return i.get(a);
            var s = e.apply(this, r);
            return n.cache = i.set(a, s),
            s
        };
        return n.cache = new (ze.Cache || Se),
        n
    }
    function Ye(e, t) {
        return e === t || e != e && t != t
    }
    function We(e) {
        return function(e) {
            return nt(e) && Je(e)
        }(e) && X.call(e, "callee") && (!ae.call(e, "callee") || J.call(e) == a)
    }
    ze.Cache = Se;
    var Xe = Array.isArray;
    function Je(e) {
        return null != e && et(e.length) && !Qe(e)
    }
    function Qe(e) {
        var t = tt(e) ? J.call(e) : "";
        return t == c || "[object GeneratorFunction]" == t
    }
    function et(e) {
        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= r
    }
    function tt(e) {
        var t = typeof e;
        return !!e && ("object" == t || "function" == t)
    }
    function nt(e) {
        return !!e && "object" == typeof e
    }
    function rt(e) {
        return "symbol" == typeof e || nt(e) && J.call(e) == v
    }
    var at, it = P ? (at = P,
    function(e) {
        return at(e)
    }
    ) : function(e) {
        return nt(e) && et(e.length) && !!R[J.call(e)]
    }
    ;
    function st(e) {
        return Je(e) ? Ne(e) : xe(e)
    }
    function ot(e) {
        return e
    }
    e.exports = function(e, t, n) {
        var r, a = Xe(e) || it(e);
        if (t = Ue(t),
        null == n)
            if (a || tt(e)) {
                var i = e.constructor;
                n = a ? Xe(e) ? new i : [] : Qe(i) && tt(r = ne(e)) ? re(r) : {}
            } else
                n = {};
        return (a ? j : Re)(e, function(e, r, a) {
            return t(n, e, r, a)
        }),
        n
    }
}(pi, pi.exports)),
"function" == typeof SuppressedError && SuppressedError;
class hi extends n {
    constructor(e) {
        super(e)
    }
    async getAccessToken(e) {
        return (await this.httpPost("/v1/token", {
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                authCode: e
            })
        })).access_token
    }
}
function fi(e, t) {
    const n = t.competition_rank
      , r = function(e) {
        switch (e) {
        case 0:
            return "icon_trophy_gold.png";
        case 1:
            return "icon_trophy_silver.png";
        case 2:
            return "icon_trophy_bronze.png";
        default:
            return
        }
    }(n)
      , a = mi(t.score / 1e3).replace(" ", "&nbsp;");
    let {dailyStreak: i, discordAvatar: s, discordUserId: o, discordUsername: l} = JSON.parse(t.extra);
    s && (s = encodeURI(s)),
    o = encodeURI(o),
    l = function(e) {
        const t = document.createElement("textarea");
        return t.innerText = e,
        t.innerHTML.replace(/<br>/g, "\n")
    }(l).replace(" ", "&nbsp;").replace("\n", "");
    const u = document.createElement("tr");
    u.innerHTML = `\n        <td class="rank ${function(e) {
        switch (e) {
        case 0:
        case 1:
        case 2:
            return `heartBeat rank${e}`;
        default:
            return ""
        }
    }(n)}">\n            ${r ? `<img draggable="false" src="${r}">` : ""}\n            <span class="headlineXSmall ${function(e) {
        switch (e) {
        case 0:
            return " trophyGold animated heartbeart";
        case 1:
            return " trophySilver animated heartbeart";
        case 2:
            return " trophyBronze";
        default:
            return ""
        }
    }(n)}">${n + 1}</span>\n        </td>\n        <td class="avatar">\n            <img draggable="false" src="${s ? `https://cdn.discordapp.com/avatars/${o}/${s}.png?size=256` : `https://cdn.discordapp.com/embed/avatars/${function(e) {
        let t = 0;
        for (const n of e)
            t += n.charCodeAt(0);
        return t % 6
    }(l)}.png`}">\n        </td>\n        <td class="name">\n            <span class="headlineXSmall ${function(e) {
        if (0 === e)
            return " goldText";
        return ""
    }(n)}">${l}</span>\n        </td>\n        <td class="sep">\n            <div></div>\n        </td>\n        <td class="time">\n            <span class="headlineXSmall">${a}</span>\n        </td>\n        <td class="dailyStreak">\n            <span class="headlineXSmall">${i.toLocaleString()}</span>\n        </td>\n    `,
    e.appendChild(u)
}
function mi(e) {
    const t = Math.floor(e / 60)
      , n = Math.floor(e % 60);
    return t < 1 ? `${n}s` : 0 === n ? `${t}m` : `${t}m ${n}s`
}
class _i {
    zdk;
    api;
    day;
    channelId;
    leaders = [];
    channelStreak = 0;
    channelStreakDate = 0;
    constructor(e, t, n, r) {
        this.zdk = e,
        this.api = t,
        this.channelId = n,
        this.day = r % 5
    }
    async retrieveChannelInfo() {
        try {
            const e = await this.api.getChannelInfo(this.channelId);
            this.channelStreak = e.streak,
            this.channelStreakDate = e.streakDate,
            console.log(`channel streak: ${this.channelStreak}`)
        } catch (e) {
            console.error(new Error("Unable to get server streak",{
                cause: e
            }))
        }
    }
    async updateChannelInfo(e) {
        try {
            const t = await this.api.updateChannelInfo(this.channelId, e);
            this.channelStreak = t.streak,
            this.channelStreakDate = t.streakDate
        } catch (t) {
            console.error(new Error("Unable to update server streak",{
                cause: t
            }))
        }
    }
    async setPlayerTime(e, t, n, r) {
        const a = `srv${this.day}---${this.channelId}`
          , i = JSON.stringify({
            dailyStreak: r,
            discordAvatar: e.avatar,
            discordUserId: e.id,
            discordUsername: t
        });
        try {
            await this.zdk.setScore(a, n, {
                extra: i
            })
        } catch (s) {
            console.error(new Error("Unable to set server leaderboard score",{
                cause: s
            }))
        }
    }
    async retrieveLeaderboard() {
        const e = `srv${this.day}---${this.channelId}`
          , t = (await this.zdk.getDataFromLeaderboard(e, {
            extra: !0,
            rank: 0,
            after: 10
        }))[e]
          , n = (await this.zdk.getDataFromLeaderboard(e, {
            extra: !0,
            period_offset: 1,
            rank: 0,
            after: 10
        }))[e];
        this.leaders = [];
        for (const r of t) {
            const e = JSON.parse(r.extra)
              , t = {
                dailyStreak: e.dailyStreak,
                discordUserId: e.discordUserId,
                discordUsername: e.discordUsername,
                discordAvatar: e.discordAvatar,
                score: r.score,
                solveTime: mi(r.score / 1e3)
            };
            this.insertPlayer(t)
        }
        for (const r of n) {
            const e = JSON.parse(r.extra)
              , t = {
                dailyStreak: e.dailyStreak,
                discordUserId: e.discordUserId,
                discordUsername: e.discordUsername,
                discordAvatar: e.discordAvatar,
                score: r.score,
                solveTime: mi(r.score / 1e3)
            };
            this.insertPlayer(t)
        }
        this.sortLeaders(),
        this.leaders.length || console.log("no current server leaders")
    }
    insertPlayer(e) {
        const t = this.leaders.findIndex(t => t.discordUserId === e.discordUserId);
        t > -1 ? e.score < this.leaders[t].score && (this.leaders[t].dailyStreak = e.dailyStreak,
        this.leaders[t].discordAvatar = e.discordAvatar,
        this.leaders[t].discordUserId = e.discordUserId,
        this.leaders[t].discordUsername = e.discordUsername,
        this.leaders[t].score = e.score,
        this.leaders[t].solveTime = e.solveTime) : this.leaders.push(e)
    }
    sortLeaders() {
        this.leaders.sort( (e, t) => e.score - t.score)
    }
    getLeaderboard() {
        return [...this.leaders]
    }
    getStreak() {
        return this.channelStreak
    }
}
const gi = {
    request: function({method: e, endpoint: t, body: n, headers: r, stringifyBody: a=!1}, i) {
        const s = {
            Authorization: `Bearer ${i}`,
            ...r
        };
        return fetch(`https://discord.com/api${t}`, {
            method: e,
            headers: s,
            body: !0 === a ? JSON.stringify(n) : n
        }).then(e => {
            if (!e.ok || e.status >= 400)
                throw console.error(`error: ${e.body}`),
                new Error(`error${e.status}`);
            return e.json()
        }
        ).catch(e => {
            throw console.error(`error: ${JSON.stringify(e)}`),
            e
        }
        )
    }
}
  , vi = [" 0th:", ":crown:", " 2nd:", " 3rd:", " 4th:", " 5th:", " 6th:", " 7th:", " 8th:", " 9th:", "10th:"];
function yi(e) {
    switch (e) {
    case "tutorial":
    case "easy":
        return "Easy";
    case "medium":
        return "Medium";
    case "hard":
        return "Hard"
    }
}
class Ei {
    api;
    clientId;
    authToken;
    #e;
    interactionToken = "";
    interactionMessageId = "";
    hasSentFollowUp = !1;
    hasSentWrapUp = !1;
    constructor(e, t, n) {
        this.api = e,
        this.clientId = t,
        this.authToken = n
    }
    get customId() {
        return this.#e
    }
    async retrieveToken() {
        let e;
        for (let n = 0; n < 3; n++)
            try {
                const {customId: e, token: t} = await this.api.getInteraction();
                return void ("" != t && "" == this.interactionToken && (this.#e = e,
                this.interactionToken = t))
            } catch (t) {
                e = t
            }
        throw console.info("unable to obtain interaction token"),
        e
    }
    async sendFollowUp(e, t, n) {
        this.hasSentFollowUp = !0,
        "" == this.interactionToken && await this.retrieveToken();
        const r = yi(t)
          , a = `/webhooks/${this.clientId}/${this.interactionToken}`
          , i = {
            username: "Webhook",
            content: `${e} is solving today's puzzle.\n${n} - ${r}`,
            components: [{
                type: 1,
                components: [{
                    type: 2,
                    label: "Play",
                    style: 1,
                    custom_id: "server_msg_button"
                }]
            }]
        };
        try {
            const e = await this.discordRequest("POST", a, i);
            e.id && (this.interactionMessageId = e.id)
        } catch (s) {}
    }
    async sendLeaderboardFollowUp(e, t, n, r, a, i) {
        this.hasSentFollowUp = !0,
        "" == this.interactionToken && await this.retrieveToken();
        const s = `/webhooks/${this.clientId}/${this.interactionToken}`
          , o = {
            username: "Webhook",
            content: `${e} completed today's puzzle in ${t}. Can you do better?\n${i} - ${yi(a)}`,
            embeds: [{
                color: 11838693,
                title: `*Your group is on a :fire: streak of ${n} ${1 == n ? "day" : "days"}!`,
                description: this.buildLeaderboard(r)
            }],
            components: [{
                type: 1,
                components: [{
                    type: 2,
                    label: "Play",
                    style: 1,
                    custom_id: "server_msg_button"
                }]
            }]
        };
        try {
            const e = await this.discordRequest("POST", s, o);
            e.id && (this.interactionMessageId = e.id)
        } catch (l) {}
    }
    async sendSingleFollowUp(e, t, n, r, a) {
        this.hasSentFollowUp = !0,
        "" == this.interactionToken && await this.retrieveToken();
        const i = yi(r)
          , s = `/webhooks/${this.clientId}/${this.interactionToken}`
          , o = {
            username: "Webhook",
            content: `${e} completed today's puzzle in ${t}. Can you do better?\n${a} - ${i}`,
            components: [{
                type: 1,
                components: [{
                    type: 2,
                    label: "Play",
                    style: 1,
                    custom_id: "server_msg_button"
                }]
            }]
        };
        try {
            const e = await this.discordRequest("POST", s, o);
            e.id && (this.interactionMessageId = e.id)
        } catch (l) {}
    }
    async sendSingleWrapUp(e, t, n, r, a) {
        if (this.hasSentWrapUp)
            return;
        if (!this.hasSentFollowUp)
            return void this.sendSingleFollowUp(e, t, n, r, a);
        if ("" == this.interactionMessageId)
            return void console.warn("Cannot send wrapup");
        const i = yi(r)
          , s = `/webhooks/${this.clientId}/${this.interactionToken}/messages/${this.interactionMessageId}`
          , o = {
            username: "Webhook",
            content: `${e} completed today's puzzle in ${t}. Can you do better?\n${a} - ${i}`
        };
        await this.discordRequest("PATCH", s, o)
    }
    async sendLeaderboardWrapUp(e, t, n, r, a, i) {
        if (this.hasSentWrapUp)
            return;
        if (!this.hasSentFollowUp)
            return void this.sendLeaderboardFollowUp(e, t, n, r, a, i);
        if ("" == this.interactionMessageId)
            return void console.warn("Cannot send wrapup");
        const s = yi(a)
          , o = `*Your group is on a :fire: streak of ${n} ${1 == n ? "day" : "days"}!`
          , l = this.buildLeaderboard(r)
          , u = `/webhooks/${this.clientId}/${this.interactionToken}/messages/${this.interactionMessageId}`
          , c = {
            username: "Webhook",
            content: `${e} completed today's puzzle in ${t}. Can you do better?\n${i} - ${s}`,
            embeds: [{
                color: 11838693,
                title: o,
                description: l
            }]
        };
        await this.discordRequest("PATCH", u, c)
    }
    buildLeaderboard(e) {
        let t = 1
          , n = "";
        for (const r of e)
            if (n += `${vi[t]} :small_blue_diamond: **${r.discordUsername}** :small_blue_diamond: :stopwatch: ${r.solveTime} :small_blue_diamond: :fire: ${r.dailyStreak}\n`,
            t++,
            t > 10)
                break;
        return n
    }
    async discordRequest(e, t, n) {
        let r;
        for (let i = 0; i < 3; i++)
            try {
                return await gi.request({
                    method: e,
                    endpoint: t,
                    body: n,
                    stringifyBody: !0,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }, this.authToken)
            } catch (a) {
                r = a
            }
        throw r
    }
}
class Ti {
    sdk;
    tokenService = new hi(t.discordBaseUrl);
    api = null;
    serverLeaderboardManager = null;
    interactionManager = null;
    auth;
    channel;
    authToken;
    guildAvatarSrc = "";
    guildNickname = "";
    constructor(e) {
        this.sdk = e
    }
    get app() {
        throw new Error("Method not implemented: app")
    }
    get customId() {
        if (this.interactionManager?.customId)
            return this.interactionManager.customId;
        const {customId: e} = this.sdk;
        return e && "undefined" !== e ? e : void 0
    }
    get version() {
        throw new Error("Method not implemented: version")
    }
    initializeAsync = async () => Promise.resolve();
    fetchToken = async () => {
        const {code: e} = await this.sdk.commands.authorize({
            client_id: t.discordClientId,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ["applications.commands", "identify", "guilds", "rpc.activities.write"]
        })
          , n = await this.tokenService.getAccessToken(e)
          , r = await this.sdk.commands.authenticate({
            access_token: n
        });
        if (null == r)
            throw new Error("Unable to authenticate",{
                cause: n
            });
        if (this.auth = r,
        this.authToken = n,
        console.log("discord: collectChannelInfo"),
        null != this.sdk.channelId && null != this.sdk.guildId && (this.channel = await this.sdk.commands.getChannel({
            channel_id: this.sdk.channelId
        }),
        null != this.channel.name && console.log(`ChannelName: ${this.channel.name}`)),
        !this.sdk.guildId) {
            const e = this.auth.user.id
              , t = this.auth.user.avatar;
            this.guildAvatarSrc = `https://cdn.discordapp.com/avatars/${e}/${t}.png?size=256`,
            console.log(`guildAvatarSrc: ${this.guildAvatarSrc}`);
            const n = parseInt(this.auth.user.discriminator);
            let r = "";
            return r = Number.isNaN(n) || 0 == n ? "" : `#${this.auth.user.discriminator}`,
            this.guildNickname = `${this.auth.user.username}${r}`,
            void console.log(`guildNickname: ${this.guildNickname}`)
        }
        const a = await fetch(`https://discord.com/api/users/@me/guilds/${this.sdk.guildId}/member`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${this.auth.access_token}`
            }
        })
          , i = await a.json()
          , s = this.auth.user.id
          , o = this.auth.user.avatar
          , l = parseInt(this.auth.user.discriminator);
        if (i?.avatar)
            this.guildAvatarSrc = `https://cdn.discordapp.com/guilds/${this.sdk.guildId}/users/${s}/avatars/${i.avatar}.png?size=256`;
        else if (o)
            this.guildAvatarSrc = `https://cdn.discordapp.com/avatars/${s}/${o}.png?size=256`;
        else {
            const e = Number.isNaN(l) ? 0 : l % 5;
            this.guildAvatarSrc = `https://cdn.discordapp.com/embed/avatars/${e}.png`
        }
        console.log(`guildAvatarSrc: ${this.guildAvatarSrc}`);
        let u = "";
        u = Number.isNaN(l) || 0 == l ? "" : `#${this.auth.user.discriminator}`,
        this.guildNickname = i?.nick ?? `${this.auth.user.username}${u}`,
        console.log(`guildNickname: ${this.guildNickname}`)
    }
    ;
    getUser() {
        return this.auth ? this.auth.user : null
    }
    getUserNickname() {
        return this.guildNickname
    }
    getUserAvatarSrc() {
        return "image.png"
    }
    getChannelName() {
        return "todo"
    }
    getUserLocale() {
        return "en-US"
    }
    getToken() {
        return this.authToken
    }
    getPlatform() {
        return this.sdk.platform
    }
    purchaseIAP(e) {
        return Promise.resolve()
    }
    getEvent() {}
    getParticipant(e) {
        return {
            username: "todo",
            nickname: "todo",
            avatar: "image.png"
        }
    }
    getContext() {
        if (this.channel) {
            return {
                name: this.channel.name,
                guild_id: this.channel.guild_id,
                type: this.channel.type,
                id: this.channel.id
            }
        }
        {
            let e = this.sdk.channelId;
            e || (e = "none");
            return {
                name: "DM_CHANNEL",
                guild_id: null,
                type: 1,
                id: e
            }
        }
    }
    openExternalLink(e) {
        this.sdk.commands.openExternalLink({
            url: e
        })
    }
    setLoadingProgress = (e, t, n) => {
        throw new Error("Method not implemented: setLoadingProgress")
    }
    ;
    loadingComplete = (e, t) => {
        throw new Error("Method not implemented: loadingComplete")
    }
    ;
    initialize = (e, t) => {
        throw new Error("Method not implemented: initialize")
    }
    ;
    fetchAuthToken = (e, t) => {
        throw new Error("Method not implemented: fetchAuthToken")
    }
    ;
    fetchAvatar2D = (e, t, n, r, a) => {
        throw new Error("Method not implemented: fetchAvatar2D")
    }
    ;
    playWithFriends = (e, t, n) => {
        throw new Error("Method not implemented: playWithFriends")
    }
    ;
    playWithStrangers = (e, t) => {
        throw new Error("Method not implemented: playWithStrangers")
    }
    ;
    getUnconsumedAds = (e, t) => {
        throw new Error("Method not implemented: getUnconsumedAds")
    }
    ;
    initializeAds = (e, t, n) => {
        throw new Error("Method not implemented: initializeAds")
    }
    ;
    isAdReady = (e, t, n) => {
        throw new Error("Method not implemented: isAdReady")
    }
    ;
    watchAd = (e, t, n, r) => {
        throw new Error("Method not implemented: watchAd")
    }
    ;
    consumeAd = (e, t, n) => {
        throw new Error("Method not implemented: consumeAd")
    }
    ;
    localStorageSetData = (e, t, n) => {
        throw new Error("Method not implemented: localStorageSetData")
    }
    ;
    localStorageGetData = (e, t, n) => {
        throw new Error("Method not implemented: localStorageGetData")
    }
    ;
    localStorageDeleteData = (e, t, n) => {
        throw new Error("Method not implemented: localStorageDeleteData")
    }
    ;
    presentLeaderboard = (e, t, n) => {
        throw new Error("Method not implemented: presentLeaderboard")
    }
    ;
    submitLeaderboardScore = (e, t, n, r) => {
        throw new Error("Method not implemented: submitLeaderboardScore")
    }
    ;
    shareMediaToSnapchat = (e, t, n) => {
        throw new Error("Method not implemented: shareMediaToSnapchat")
    }
    ;
    openInviteDialog() {
        return this.sdk.commands.openInviteDialog()
    }
    async shareLink(e, n, r) {
        let a = `I solved the Word Wheel puzzle for ${r}!\n:stopwatch: ${e}`;
        n > 1 && (a += `\n:fire: ${n}`);
        const i = await this.sdk.commands.shareLink({
            message: a,
            custom_id: "share",
            link_id: t.shareLinkID
        });
        if (!i.success)
            throw "Unsuccessful";
        if (!i.didSendMessage)
            throw "Unable to send message"
    }
    async setActivity(e, t=Date.now(), n) {
        try {
            const r = {
                type: 0,
                details: "Playing",
                name: "Daily Word Wheel",
                created_at: Date.now(),
                state: e,
                timestamps: {
                    start: t
                }
            };
            n && (r.timestamps.end = n),
            await this.sdk.commands.setActivity({
                activity: r
            })
        } catch (r) {
            console.warn("Unable to set discord activity", r)
        }
    }
    async initializeServerLeaderboards(e, n) {
        this.sdk.channelId && (this.api || (this.api = new a(t.apiBaseUrl,e.appLoadId)),
        this.serverLeaderboardManager = new _i(e,this.api,this.sdk.channelId,n),
        await this.serverLeaderboardManager.retrieveChannelInfo())
    }
    async setPlayerServerScore(e, t) {
        this.serverLeaderboardManager && this.getUser() && await this.serverLeaderboardManager.setPlayerTime(this.getUser(), this.getUserNickname(), e, t)
    }
    async retrieveLeaderboard() {
        this.serverLeaderboardManager && await this.serverLeaderboardManager.retrieveLeaderboard()
    }
    async updateChannelStreak(e) {
        this.serverLeaderboardManager && this.serverLeaderboardManager.updateChannelInfo(e)
    }
    async initializeInteractions(e, n) {
        this.api || (this.api = new a(t.apiBaseUrl,e.appLoadId)),
        this.interactionManager = new Ei(this.api,n,this.authToken),
        await this.interactionManager.retrieveToken()
    }
    async sendFollowUp(e, t) {
        this.interactionManager?.sendFollowUp(this.getUserNickname(), e, t)
    }
    async sendWrapUpInteraction(e, t, n, r) {
        if (this.serverLeaderboardManager) {
            const t = this.serverLeaderboardManager.getLeaderboard()
              , a = this.serverLeaderboardManager.getStreak();
            if (t.length > 1)
                return void this.interactionManager?.sendLeaderboardWrapUp(this.getUserNickname(), e, a, t, n, r)
        }
        this.interactionManager?.sendSingleWrapUp(this.getUserNickname(), e, t, n, r)
    }
}
let bi = null;
function Si(e, t) {
    bi ? bi(e, t) : window.location.reload()
}
function Ii() {
    Si(Yt.CLOSE_NORMAL, "Restarting")
}
function Ai() {
    Si(Yt.CLOSE_ABNORMAL, "Unhandled error")
}
const Ni = Object.freeze(Object.defineProperty({
    __proto__: null,
    closeActivity: Ii,
    closeActivityDueToBan: function() {
        Si(Yt.CLOSE_UNSUPPORTED, "You're unable to play from this location.")
    },
    closeActivityDueToError: Ai,
    initDiscord: async function() {
        {
            console.log(`DISCORD CLIENT ID: ${t.discordClientId}`);
            const e = new La(t.discordClientId);
            bi = (t, n) => e.close(t, n),
            window.discordSDK = new Ti(e),
            await e.ready(),
            e.platform === tn.DESKTOP && await e.commands.encourageHardwareAcceleration()
        }
        return window.discordSDK
    }
}, Symbol.toStringTag, {
    value: "Module"
}));
export {a as A, tn as P, fi as a, Ai as b, Ii as c, Ni as d, mi as f};
