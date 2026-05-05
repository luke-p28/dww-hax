const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["assets/game-Dsh5aqkV.js", "assets/three-BOTPcgey.js", "assets/tween-C9YEcV0Y.js", "assets/menu-BxGUD4AU.js", "assets/discord-Bz7aR0lX.js", "assets/ZyngaOptimize-B12jz9lR.js", "assets/confetti-CrG1Kxcs.js", "assets/error-CpHXcAce.js", "assets/debug-BnlO3N3U.js", "assets/minimized-D3Z1lyG5.js", "assets/tos-BNvSbP1t.js", "assets/user-BfjBfqpm.js", "assets/zynga-JAhZTiRn.js"]))) => i.map(i => d[i]);
import {E as t, r as e, t as o, d as a, U as n} from "./game-Dsh5aqkV.js";
import {P as r, W as i, h as s, i as c, T as d, f as l, j as g, k as p, l as u, V as m} from "./three-BOTPcgey.js";
import "./tween-C9YEcV0Y.js";
const h = {}
  , D = function(t, e, o) {
    let a = Promise.resolve();
    if (e && e.length > 0) {
        let t = function(t) {
            return Promise.all(t.map(t => Promise.resolve(t).then(t => ({
                status: "fulfilled",
                value: t
            }), t => ({
                status: "rejected",
                reason: t
            }))))
        };
        document.getElementsByTagName("link");
        const o = document.querySelector("meta[property=csp-nonce]")
          , n = o?.nonce || o?.getAttribute("nonce");
        a = t(e.map(t => {
            if ((t = function(t) {
                return "/" + t
            }(t))in h)
                return;
            h[t] = !0;
            const e = t.endsWith(".css")
              , o = e ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${t}"]${o}`))
                return;
            const a = document.createElement("link");
            return a.rel = e ? "stylesheet" : "modulepreload",
            e || (a.as = "script"),
            a.crossOrigin = "",
            a.href = t,
            n && a.setAttribute("nonce", n),
            document.head.appendChild(a),
            e ? new Promise( (e, o) => {
                a.addEventListener("load", e),
                a.addEventListener("error", () => o(new Error(`Unable to preload CSS for ${t}`)))
            }
            ) : void 0
        }
        ))
    }
    function n(t) {
        const e = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (e.payload = t,
        window.dispatchEvent(e),
        !e.defaultPrevented)
            throw t
    }
    return a.then(e => {
        for (const t of e || [])
            "rejected" === t.status && n(t.reason);
        return t().catch(n)
    }
    )
};
function E(t) {
    switch (t) {
    case 1:
        return "DM";
    case 3:
        return "GROUP_DM";
    case 0:
        return "GUILD_TEXT";
    case 2:
        return "GUILD_VOICE";
    case 4:
        return "GUILD_CATEGORY";
    case 5:
        return "GUILD_ANNOUNCEMENT";
    case 6:
        return "GUILD_STORE";
    case 10:
        return "ANNOUNCEMENT_THREAD";
    case 11:
        return "PUBLIC_THREAD";
    case 12:
        return "PRIVATE_THREAD";
    case 13:
        return "GUILD_STAGE_VOICE";
    case 14:
        return "GUILD_DIRECTORY";
    case 15:
        return "GUILD_FORUM"
    }
    return "UNHANDLED"
}
function b(t) {
    if (t >= 0) {
        const e = C[t];
        if (e)
            return e;
        console.warn(`Debug event index ${t} is out of bounds.`)
    }
    const e = new Date;
    for (const o of C) {
        const t = o.startDate + "T00:00:00.000"
          , a = new Date(t)
          , n = o.endDate + "T23:59:59.999"
          , r = new Date(n);
        if (e >= a && e <= r)
            return o
    }
    return null
}
function _() {
    return C.length
}
const C = [{
    caption: "Protect our planet 🌍",
    startDate: "2026-04-22",
    endDate: "2026-04-22",
    topColor: "#33ABE3",
    bottomColor: "#5DD89D",
    image: "background/BackgroundImage_EarthDay.png"
}, {
    caption: "Celebrate culture and fiesta 🎉",
    startDate: "2026-05-05",
    endDate: "2026-05-05",
    topColor: "#E33336",
    bottomColor: "#A6E6BB",
    image: "background/BackgroundImage_CincoDeMayo.png"
}, {
    caption: "Celebrating moms 💐",
    startDate: "2026-05-10",
    endDate: "2026-05-10",
    topColor: "#E333BD",
    bottomColor: "#BFA6E6",
    image: "background/BackgroundImage_MothersDay.png"
}, {
    caption: "Bee the change 🐝",
    startDate: "2026-05-20",
    endDate: "2026-05-20",
    topColor: "#E39D33",
    bottomColor: "#E6A6D6",
    image: "background/BackgroundImage_BeeDay.png"
}, {
    caption: "Treat yourself 🍩",
    startDate: "2026-06-05",
    endDate: "2026-06-05",
    topColor: "#A833E3",
    bottomColor: "#E6A6C6",
    image: "background/BackgroundImage_DonutDay.png"
}, {
    caption: "Celebrating dads everywhere 👔",
    startDate: "2026-06-21",
    endDate: "2026-06-21",
    topColor: "#3359E3",
    bottomColor: "#A6B5E6",
    image: "background/BackgroundImage_FathersDay.png"
}, {
    caption: "Out of this world! 🛸",
    startDate: "2026-07-02",
    endDate: "2026-07-02",
    topColor: "#01A622",
    bottomColor: "#A6BDE6",
    image: "background/BackgroundImage_UFODay.png"
}, {
    caption: "Cool off with something sweet 🍦",
    startDate: "2026-07-19",
    endDate: "2026-07-19",
    topColor: "#D733E3",
    bottomColor: "#B6E6A6",
    image: "background/BackgroundImage_IceCreamDay.png"
}, {
    caption: "Celebrate cats 🐱",
    startDate: "2026-08-08",
    endDate: "2026-08-08",
    topColor: "#B733E3",
    bottomColor: "#A6AAE6",
    image: "background/BackgroundImage_CatDay.png"
}, {
    caption: "Dress sharp 🎀",
    startDate: "2026-08-28",
    endDate: "2026-08-28",
    topColor: "#3336E3",
    bottomColor: "#A6C4E6",
    image: "background/BackgroundImage_BowTieDay.png"
}, {
    caption: "Celebrating workers 💪",
    startDate: "2026-09-07",
    endDate: "2026-09-07",
    topColor: "#3388E3",
    bottomColor: "#E6D5A6",
    image: "background/BackgroundImage_LaborDay.png"
}, {
    caption: "Ahoy, matey! ☠️",
    startDate: "2026-09-19",
    endDate: "2026-09-19",
    topColor: "#E33336",
    bottomColor: "#A6C1E6",
    image: "background/BackgroundImage_PirateDay.png"
}, {
    caption: "Celebrate the harvest 🌕",
    startDate: "2026-09-25",
    endDate: "2026-09-25",
    topColor: "#E38B33",
    bottomColor: "#A6B8E6",
    image: "background/BackgroundImage_MidAutumn.png"
}, {
    caption: "Festival of lights 🪔",
    startDate: "2026-10-09",
    endDate: "2026-10-09",
    topColor: "#7433E3",
    bottomColor: "#E6C7A6",
    image: "background/BackgroundImage_Diwali.png"
}, {
    caption: "Honor native cultures 🪶",
    startDate: "2026-10-12",
    endDate: "2026-10-12",
    topColor: "#E37433",
    bottomColor: "#E6A6A6",
    image: "background/BackgroundImage_IndigenousPeoplesDay.png"
}, {
    caption: "Trick or treat! 🎃",
    startDate: "2026-10-31",
    endDate: "2026-10-31",
    topColor: "#E37C33",
    bottomColor: "#B9A6E6",
    image: "background/BackgroundImage_Halloween.png"
}, {
    caption: "Keep it chill ✌️",
    startDate: "2026-11-13",
    endDate: "2026-11-13",
    topColor: "#7F33E3",
    bottomColor: "#A6C5E6",
    image: "background/BackgroundImage_WorldPeaceDay.png"
}, {
    caption: "Give thanks 🦃",
    startDate: "2026-11-26",
    endDate: "2026-11-26",
    topColor: "#E38E33",
    bottomColor: "#E6A6A6",
    image: "background/BackgroundImage_Thanksgiving.png"
}, {
    caption: "Seek enlightenment 🌿",
    startDate: "2026-12-08",
    endDate: "2026-12-08",
    topColor: "#E38E33",
    bottomColor: "#ACE6A6",
    image: "background/BackgroundImage_BodhiDay.png"
}, {
    caption: "Merry Christmas 🎄",
    startDate: "2026-12-25",
    endDate: "2026-12-25",
    topColor: "#E33333",
    bottomColor: "#A6E6AF",
    image: "background/BackgroundImage_Christmas.png"
}, {
    caption: "New year, new beginnings ✨",
    startDate: "2027-01-01",
    endDate: "2027-01-01",
    topColor: "#3333E3",
    bottomColor: "#E6E6A6",
    image: "background/BackgroundImage_NewYearsDay.png"
}, {
    caption: "Honor the dream ✊",
    startDate: "2027-01-18",
    endDate: "2027-01-18",
    topColor: "#333FE3",
    bottomColor: "#E6A6A7",
    image: "background/BackgroundImage_MLKDay.png"
}, {
    caption: "Happy Lunar New Year 🧧",
    startDate: "2027-02-06",
    endDate: "2027-02-06",
    topColor: "#E33336",
    bottomColor: "#E6D1A6",
    image: "background/BackgroundImage_LunarNewYear.png"
}, {
    caption: "Spread the love ❤️",
    startDate: "2027-02-14",
    endDate: "2027-02-14",
    topColor: "#E33382",
    bottomColor: "#BDA6E6",
    image: "background/BackgroundImage_ValentinesDay.png"
}, {
    caption: "Celebrating women 💜",
    startDate: "2027-03-01",
    endDate: "2027-03-01",
    topColor: "#8233E3",
    bottomColor: "#E6A6BE",
    image: "background/BackgroundImage_WomensDay.png"
}, {
    caption: "Luck of the Irish 🍀",
    startDate: "2027-03-17",
    endDate: "2027-03-17",
    topColor: "#1BC045",
    bottomColor: "#CAD173",
    image: "background/BackgroundImage_StPatricksDay.png"
}, {
    caption: "Happy Easter 🐣",
    startDate: "2027-03-28",
    endDate: "2027-03-28",
    topColor: "#C033E3",
    bottomColor: "#E6A6A6",
    image: "background/BackgroundImage_Easter.png"
}]
  , w = new r;
w.near = 9e3,
w.far = 10100,
w.position.setZ(-1e4);
const k = {
    alpha: !0,
    antialias: !0
};
class y {
    div;
    gl;
    clock;
    scene;
    sprites = [];
    constructor(t, e) {
        this.div = t,
        this.gl = new i(k),
        this.clock = new s,
        this.scene = new c;
        const o = this.gl.domElement;
        this.div.prepend(o),
        this.gl.setAnimationLoop(this.#t),
        this.gl.setPixelRatio(window.devicePixelRatio);
        const a = new d
          , n = b(e);
        if (n) {
            const t = a.load(n.image)
              , e = a.load(n.image)
              , o = a.load(n.image)
              , r = a.load(n.image);
            this.addSprite(t, 0, v(.02, .06)),
            this.addSprite(e, 1, v(.02, .06)),
            this.addSprite(o, 2, v(.02, .06)),
            this.addSprite(r, 3, v(.02, .06)),
            this.addSprite(t, 4, v(.02, .06)),
            this.addSprite(e, 5, v(.02, .06)),
            this.addSprite(o, 6, v(.02, .06)),
            this.addSprite(r, 7, v(.02, .06))
        } else {
            const t = a.load("background/rectangle_1.png")
              , e = a.load("background/rectangle_2.png")
              , o = a.load("background/rectangle_3.png")
              , n = a.load("background/rectangle_4.png");
            this.addSprite(t, 0, v(.75, 1)),
            this.addSprite(e, 1, v(.75, 1)),
            this.addSprite(o, 2, v(.75, 1)),
            this.addSprite(n, 3, v(.75, 1)),
            this.addSprite(t, 4, v(.75, 1)),
            this.addSprite(e, 5, v(.75, 1)),
            this.addSprite(o, 6, v(.75, 1)),
            this.addSprite(n, 7, v(.75, 1))
        }
        window.addEventListener("resize", this.#e),
        setTimeout(this.#e, 1)
    }
    addSprite(t, e, o=.75) {
        const a = new I(t,e,o);
        this.scene.add(a.init()),
        this.sprites.push(a)
    }
    #t = t => {
        this.draw(t)
    }
    ;
    #e = () => {
        this.resize()
    }
    ;
    draw(t) {
        const e = this.clock.getDelta();
        for (const o of this.sprites)
            o.update(e);
        this.gl.render(this.scene, w)
    }
    resize() {
        const {clientWidth: t, clientHeight: e} = this.div
          , o = t
          , a = e;
        this.gl.setPixelRatio(window.devicePixelRatio),
        this.gl.setSize(o, a);
        const n = o / a
          , r = o / 2
          , i = a / 2;
        w.aspect = n,
        w.position.setX(r),
        w.position.setY(i),
        w.lookAt(new l(r,i,0)),
        w.fov = 2 * g.radToDeg(Math.atan(i / w.position.z)),
        w.updateProjectionMatrix();
        for (const s of this.sprites)
            s.resize(t, e)
    }
}
const A = 400;
class I {
    initialSpawn = !0;
    material;
    sprite;
    baseScale = 1;
    rotVel = 0;
    centerX = 0;
    centerY = 0;
    dX = 0;
    dY = 0;
    time = 0;
    initialDelay = 0;
    index = 0;
    maxExtents = 0;
    constructor(t, e, o) {
        this.material = new p({
            map: t,
            color: 16777215,
            transparent: !0,
            opacity: o
        }),
        this.index = e,
        this.sprite = new u(this.material)
    }
    init() {
        return this.rotVel = Math.sign(Math.random() - .5) * v(.1, .3),
        this.sprite
    }
    spawn() {
        let t = this.maxExtents;
        this.initialSpawn && (this.initialSpawn = !1,
        this.index < 2 ? this.initialDelay = 0 : this.index < 6 ? this.initialDelay = v(10, 20) : this.initialDelay = v(20, 30),
        console.log(`initialDelay: ${this.initialDelay}`));
        let e = new m(t,0);
        const o = v(0, 2 * Math.PI);
        e.rotateAround(new m(0,0), o),
        this.sprite.position.set(this.centerX + e.x, this.centerY + e.y, -this.index),
        e.normalize(),
        e.multiplyScalar(v(20, 80)),
        e.negate();
        const a = v(.33, .9);
        this.sprite.scale.set(A * this.baseScale * a, A * this.baseScale * a, 1);
        const n = v(-Math.PI / 8, Math.PI / 8);
        e.rotateAround(new m(0,0), n),
        this.dX = e.x,
        this.dY = e.y
    }
    resize(t, e) {
        this.centerX = .5 * t,
        this.centerY = .5 * e;
        const o = t / 1280
          , a = e / 720;
        this.baseScale = Math.min(o, a);
        const n = t / 2 + A
          , r = e / 2 + A;
        this.maxExtents = Math.max(n, r),
        this.initialSpawn && this.spawn()
    }
    update(t) {
        if (this.initialDelay > 0)
            return void (this.initialDelay -= t);
        const e = new m(this.centerX,this.centerY);
        new m(this.sprite.position.x,this.sprite.position.y).distanceToSquared(e) > this.maxExtents * this.maxExtents && this.spawn();
        const o = this.sprite.position.x + this.dX * t
          , a = this.sprite.position.y + this.dY * t;
        this.sprite.position.set(o, a, -this.index);
        let n = this.material.rotation;
        n += this.rotVel * t,
        this.material.rotation = n,
        this.time += t
    }
}
function v(t=0, e=1) {
    return Math.random() * (e - t) + t
}
const f = 6e4;
!async function() {
    console.log(`BUILD: ${t.buildNumber} (${t.type})`),
    console.log(`APP ID: ${t.zyngaAppId}`);
    const [{SplashControl: r},{MenuControl: i},{DebugControl: s},{ErrorControl: c},{MinimizedControl: d},{TermsOfServiceControl: l},g,{isXPromoMap: p, UserBlob: u},m,{setMusic: h}] = await Promise.all([D( () => import("./game-Dsh5aqkV.js").then(t => t.G), __vite__mapDeps([0, 1, 2])), D( () => import("./menu-BxGUD4AU.js"), __vite__mapDeps([3, 0, 1, 2, 4, 5, 6, 7, 8])), D( () => import("./debug-BnlO3N3U.js"), __vite__mapDeps([8, 0, 1, 2, 4, 5])), D( () => import("./error-CpHXcAce.js"), __vite__mapDeps([7, 0, 1, 2, 4, 5])), D( () => import("./minimized-D3Z1lyG5.js"), __vite__mapDeps([9, 0, 1, 2])), D( () => import("./tos-BNvSbP1t.js"), __vite__mapDeps([10, 0, 1, 2])), D( () => import("./discord-Bz7aR0lX.js").then(t => t.d), __vite__mapDeps([4, 0, 1, 2, 5])), D( () => import("./user-BfjBfqpm.js"), __vite__mapDeps([11, 0, 1, 2])), D( () => import("./zynga-JAhZTiRn.js"), __vite__mapDeps([12, 5, 0, 1, 2])), D( () => import("./game-Dsh5aqkV.js").then(t => t.F), __vite__mapDeps([0, 1, 2]))])
      , b = new r;
    let _, C, w;
    b.show();
    try {
        _ = await e( () => o(g.initDiscord(), f))
    } catch (B) {
        const t = "Unable to initialize Discord";
        return console.error(new Error(t,{
            cause: B
        })),
        void c.show({
            cause: B,
            message: t
        })
    }
    try {
        C = await e( () => o(m.initZynga(), f))
    } catch (B) {
        const t = "Unable to initialize platform";
        return console.error(new Error(t,{
            cause: B
        })),
        void c.show({
            cause: B,
            message: t
        })
    }
    try {
        w = await e( () => o(u.init(C), f))
        window.w = w;
    } catch (B) {
        const t = "Unable to initialize storage";
        return console.error(new Error(t,{
            cause: B
        })),
        void c.show({
            cause: B,
            message: t
        })
    }
    if (async function(t=!0, e=-1) {
        let o = document.querySelector("body>div.animatedBackground");
        t && o || (t ? (o = document.createElement("div"),
        o.classList.add("animatedBackground"),
        document.body.prepend(o),
        new y(o,e)) : o && o.remove())
    }(!0, w.debugEvent),
    w.debugVignette)
        for (const t of document.body.querySelectorAll(".gradientPop"))
            t.classList.remove("gradientPop");
    a(w.debugDayOffset);
    const k = n + w.debugDayOffset;
    await _.initializeServerLeaderboards(C, k),
    await _.initializeInteractions(C, t.discordClientId);
    const {zid: A} = C.account.getDetails();
    b.playerId = A,
    console.log(`PLAYER ID: ${A}`);
    const I = () => s.enable(C, w);
    switch ("dev" === t.type ? I() : C.addExperimentListener("debug_menu", t => {
        "control" === t.variant && I()
    }
    ),
    C.complianceStatus) {
    case "blocked":
        return void c.show({
            message: "Player is blocked",
            title: "Daily Word Wheel",
            zdk: C
        });
    case "deleted":
        return void c.show({
            message: "Player is deleted",
            title: "Daily Word Wheel",
            zdk: C
        });
    case "pending-delete":
        let t;
        try {
            t = (await C.retrieveComplianceData()).url
        } catch (B) {
            const t = "Unable to load player";
            return console.error(new Error(t,{
                cause: B
            })),
            void c.show({
                cause: B,
                message: t,
                zdk: C
            })
        }
        return void c.show({
            messageHTML: `<p>Player deletion pending</p><p><a href="${t}">Player Request Portal</a>`,
            title: "Daily Word Wheel",
            zdk: C
        });
    case "suspended":
        return void c.show({
            messageHTML: `<p>Player is suspended</p><p><a href="${C.supportUrl}">Support</a>`,
            title: "Daily Word Wheel",
            zdk: C
        })
    }
    C.showTermsOfService && new l(_,C).show();
    try {
        await o(b.waitUntilLoaded(), 3e4)
    } catch (B) {
        const t = "Unable to load";
        return console.error(new Error(t,{
            cause: B
        })),
        void c.show({
            cause: B,
            message: t,
            zdk: C
        })
    }
    C.logCount({
        counter: "loading_screen_duration",
        value: b.elapsed / 1e3
    }),
    h(w),
    b.hide(),
    C.logCount({
        counter: "session_start_info",
        kingdom: E(_.getContext().type),
        phylum: t.buildNumber,
        class: w.currentStreak.toString(),
        family: w.bestStreak.toString(),
        genus: w.totalCompletedDates.toString(),
        value: 1
    }),
    _.customId && C.logCount({
        counter: "session_start_info2",
        kingdom: _.customId,
        value: 1
    });
    try {
        p(w.xPromo.variables) || (w.xPromo.variables = {});
        await C.validateCountry() || g.closeActivityDueToBan();
        const t = new i(_,C,w);
        t.show(),
        C.addExperimentListener("xpromo", e => {
            e && p(e.variables) && (w.xPromo = {
                variables: e.variables,
                variant: e.variant
            },
            t.updateXPromo())
        }
        )
    } catch (B) {
        const t = "Unable to show menu";
        return console.error(new Error(t,{
            cause: B
        })),
        void c.show({
            cause: B,
            message: t,
            zdk: C
        })
    }
    const v = () => {
        const {body: t} = document
          , {clientWidth: e, clientHeight: o} = t
          , a = e >= o;
        t.classList.toggle("landscape", a),
        t.classList.toggle("portrait", !a),
        console.info(`Screen: ${e} x ${o} pixelRatio: ${window.devicePixelRatio}`),
        e > 0 && e <= 320 || o > 0 && o <= 180 ? d.show() : d.hide()
    }
    ;
    window.addEventListener("resize", v),
    v(),
    _.setActivity("Starting game", Date.now())
}();
export {_ as a, E as b, b as g};
