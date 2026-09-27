(async ()=>{
    (function() {
        const e = document.createElement("link").relList;
        if (e && e.supports && e.supports("modulepreload")) return;
        for (const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);
        new MutationObserver((a)=>{
            for (const r of a)if (r.type === "childList") for (const o of r.addedNodes)o.tagName === "LINK" && o.rel === "modulepreload" && s(o);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function n(a) {
            const r = {};
            return a.integrity && (r.integrity = a.integrity), a.referrerPolicy && (r.referrerPolicy = a.referrerPolicy), a.crossOrigin === "use-credentials" ? r.credentials = "include" : a.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin", r;
        }
        function s(a) {
            if (a.ep) return;
            a.ep = !0;
            const r = n(a);
            fetch(a.href, r);
        }
    })();
    let l;
    const he = typeof TextDecoder < "u" ? new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
    }) : {
        decode: ()=>{
            throw Error("TextDecoder not available");
        }
    };
    typeof TextDecoder < "u" && he.decode();
    let F = null;
    function q() {
        return (F === null || F.byteLength === 0) && (F = new Uint8Array(l.memory.buffer)), F;
    }
    function W(t, e) {
        return t = t >>> 0, he.decode(q().subarray(t, t + e));
    }
    function Re(t, e) {
        return t = t >>> 0, q().subarray(t / 1, t / 1 + e);
    }
    function Me(t) {
        const e = l.__externref_table_alloc();
        return l.__wbindgen_export_3.set(e, t), e;
    }
    function de(t, e) {
        try {
            return t.apply(this, e);
        } catch (n) {
            const s = Me(n);
            l.__wbindgen_exn_store(s);
        }
    }
    let w = 0;
    const Y = typeof TextEncoder < "u" ? new TextEncoder("utf-8") : {
        encode: ()=>{
            throw Error("TextEncoder not available");
        }
    }, De = typeof Y.encodeInto == "function" ? function(t, e) {
        return Y.encodeInto(t, e);
    } : function(t, e) {
        const n = Y.encode(t);
        return e.set(n), {
            read: t.length,
            written: n.length
        };
    };
    function I(t, e, n) {
        if (n === void 0) {
            const i = Y.encode(t), c = e(i.length, 1) >>> 0;
            return q().subarray(c, c + i.length).set(i), w = i.length, c;
        }
        let s = t.length, a = e(s, 1) >>> 0;
        const r = q();
        let o = 0;
        for(; o < s; o++){
            const i = t.charCodeAt(o);
            if (i > 127) break;
            r[a + o] = i;
        }
        if (o !== s) {
            o !== 0 && (t = t.slice(o)), a = n(a, s, s = o + t.length * 3, 1) >>> 0;
            const i = q().subarray(a + o, a + s), c = De(t, i);
            o += c.written, a = n(a, s, o, 1) >>> 0;
        }
        return w = o, a;
    }
    let S = null;
    function U() {
        return (S === null || S.buffer.detached === !0 || S.buffer.detached === void 0 && S.buffer !== l.memory.buffer) && (S = new DataView(l.memory.buffer)), S;
    }
    function Oe(t) {
        return t == null;
    }
    function ue(t, e) {
        t = t >>> 0;
        const n = U(), s = [];
        for(let a = t; a < t + 4 * e; a += 4)s.push(l.__wbindgen_export_3.get(n.getUint32(a, !0)));
        return l.__externref_drop_slice(t, e), s;
    }
    const He = Object.freeze({
        JqueryTerminal: 0,
        0: "JqueryTerminal",
        Html: 1,
        1: "Html"
    }), pe = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>l.__wbg_commandresult_free(t >>> 0, 1));
    class re {
        static __wrap(e) {
            e = e >>> 0;
            const n = Object.create(re.prototype);
            return n.__wbg_ptr = e, pe.register(n, n.__wbg_ptr, n), n;
        }
        __destroy_into_raw() {
            const e = this.__wbg_ptr;
            return this.__wbg_ptr = 0, pe.unregister(this), e;
        }
        free() {
            const e = this.__destroy_into_raw();
            l.__wbg_commandresult_free(e, 0);
        }
        get output() {
            let e, n;
            try {
                const s = l.commandresult_output(this.__wbg_ptr);
                return e = s[0], n = s[1], W(s[0], s[1]);
            } finally{
                l.__wbindgen_free(e, n, 1);
            }
        }
        get is_command() {
            return l.__wbg_get_commandresult_is_command(this.__wbg_ptr) !== 0;
        }
        set is_command(e) {
            l.__wbg_set_commandresult_is_command(this.__wbg_ptr, e);
        }
        get should_clear() {
            return l.__wbg_get_commandresult_should_clear(this.__wbg_ptr) !== 0;
        }
        set should_clear(e) {
            l.__wbg_set_commandresult_should_clear(this.__wbg_ptr, e);
        }
        get should_reset() {
            return l.__wbg_get_commandresult_should_reset(this.__wbg_ptr) !== 0;
        }
        set should_reset(e) {
            l.__wbg_set_commandresult_should_reset(this.__wbg_ptr, e);
        }
    }
    const be = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>l.__wbg_interpreteroutput_free(t >>> 0, 1));
    class ce {
        static __wrap(e) {
            e = e >>> 0;
            const n = Object.create(ce.prototype);
            return n.__wbg_ptr = e, be.register(n, n.__wbg_ptr, n), n;
        }
        __destroy_into_raw() {
            const e = this.__wbg_ptr;
            return this.__wbg_ptr = 0, be.unregister(this), e;
        }
        free() {
            const e = this.__destroy_into_raw();
            l.__wbg_interpreteroutput_free(e, 0);
        }
        get output() {
            let e, n;
            try {
                const s = l.interpreteroutput_output(this.__wbg_ptr);
                return e = s[0], n = s[1], W(s[0], s[1]);
            } finally{
                l.__wbindgen_free(e, n, 1);
            }
        }
        get is_error() {
            return l.__wbg_get_commandresult_is_command(this.__wbg_ptr) !== 0;
        }
        set is_error(e) {
            l.__wbg_set_commandresult_is_command(this.__wbg_ptr, e);
        }
    }
    const fe = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>l.__wbg_numbat_free(t >>> 0, 1));
    class Q {
        static __wrap(e) {
            e = e >>> 0;
            const n = Object.create(Q.prototype);
            return n.__wbg_ptr = e, fe.register(n, n.__wbg_ptr, n), n;
        }
        __destroy_into_raw() {
            const e = this.__wbg_ptr;
            return this.__wbg_ptr = 0, fe.unregister(this), e;
        }
        free() {
            const e = this.__destroy_into_raw();
            l.__wbg_numbat_free(e, 0);
        }
        print_info(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w;
            return l.numbat_print_info(this.__wbg_ptr, n, s);
        }
        try_run_command(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w, a = l.numbat_try_run_command(this.__wbg_ptr, n, s);
            return re.__wrap(a);
        }
        set_exchange_rates(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w;
            l.numbat_set_exchange_rates(this.__wbg_ptr, n, s);
        }
        get_completions_for(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w, a = l.numbat_get_completions_for(this.__wbg_ptr, n, s);
            var r = ue(a[0], a[1]).slice();
            return l.__wbindgen_free(a[0], a[1] * 4, 4), r;
        }
        get_unicode_completion(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w, a = l.numbat_get_unicode_completion(this.__wbg_ptr, n, s);
            var r = ue(a[0], a[1]).slice();
            return l.__wbindgen_free(a[0], a[1] * 4, 4), r;
        }
        static new(e, n, s) {
            const a = l.numbat_new(e, n, s);
            return Q.__wrap(a);
        }
        help() {
            return l.numbat_help(this.__wbg_ptr);
        }
        interpret(e) {
            const n = I(e, l.__wbindgen_malloc, l.__wbindgen_realloc), s = w, a = l.numbat_interpret(this.__wbg_ptr, n, s);
            return ce.__wrap(a);
        }
    }
    async function Pe(t, e) {
        if (typeof Response == "function" && t instanceof Response) {
            if (typeof WebAssembly.instantiateStreaming == "function") try {
                return await WebAssembly.instantiateStreaming(t, e);
            } catch (s) {
                if (t.headers.get("Content-Type") != "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", s);
                else throw s;
            }
            const n = await t.arrayBuffer();
            return await WebAssembly.instantiate(n, e);
        } else {
            const n = await WebAssembly.instantiate(t, e);
            return n instanceof WebAssembly.Instance ? {
                instance: n,
                module: t
            } : n;
        }
    }
    function Fe() {
        const t = {};
        return t.wbg = {}, t.wbg.__wbg_error_7534b8e9a36f1ab4 = function(e, n) {
            let s, a;
            try {
                s = e, a = n, console.error(W(e, n));
            } finally{
                l.__wbindgen_free(s, a, 1);
            }
        }, t.wbg.__wbg_getRandomValues_3c9c0d586e575a16 = function() {
            return de(function(e, n) {
                globalThis.crypto.getRandomValues(Re(e, n));
            }, arguments);
        }, t.wbg.__wbg_getTime_46267b1c24877e30 = function(e) {
            return e.getTime();
        }, t.wbg.__wbg_get_67b2ba62fc30de12 = function() {
            return de(function(e, n) {
                return Reflect.get(e, n);
            }, arguments);
        }, t.wbg.__wbg_new0_f788a2397c7ca929 = function() {
            return new Date;
        }, t.wbg.__wbg_new_405e22f390576ce2 = function() {
            return new Object;
        }, t.wbg.__wbg_new_78feb108b6472713 = function() {
            return new Array;
        }, t.wbg.__wbg_new_8a6f238a6ece86ea = function() {
            return new Error;
        }, t.wbg.__wbg_new_a84b4fa486a621ad = function(e, n) {
            return new Intl.DateTimeFormat(e, n);
        }, t.wbg.__wbg_resolvedOptions_d495c21c27a8f865 = function(e) {
            return e.resolvedOptions();
        }, t.wbg.__wbg_stack_0ed75d68575b0f3c = function(e, n) {
            const s = n.stack, a = I(s, l.__wbindgen_malloc, l.__wbindgen_realloc), r = w;
            U().setInt32(e + 4, r, !0), U().setInt32(e + 0, a, !0);
        }, t.wbg.__wbindgen_init_externref_table = function() {
            const e = l.__wbindgen_export_3, n = e.grow(4);
            e.set(0, void 0), e.set(n + 0, void 0), e.set(n + 1, null), e.set(n + 2, !0), e.set(n + 3, !1);
        }, t.wbg.__wbindgen_number_new = function(e) {
            return e;
        }, t.wbg.__wbindgen_string_get = function(e, n) {
            const s = n, a = typeof s == "string" ? s : void 0;
            var r = Oe(a) ? 0 : I(a, l.__wbindgen_malloc, l.__wbindgen_realloc), o = w;
            U().setInt32(e + 4, o, !0), U().setInt32(e + 0, r, !0);
        }, t.wbg.__wbindgen_string_new = function(e, n) {
            return W(e, n);
        }, t.wbg.__wbindgen_throw = function(e, n) {
            throw new Error(W(e, n));
        }, t;
    }
    function Ue(t, e) {
        return l = t.exports, Ee.__wbindgen_wasm_module = e, S = null, F = null, l.__wbindgen_start(), l;
    }
    async function Ee(t) {
        if (l !== void 0) return l;
        typeof t < "u" && (Object.getPrototypeOf(t) === Object.prototype ? { module_or_path: t } = t : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), typeof t > "u" && (t = new URL("/assets/numbat_wasm_bg-BTss0vKK.wasm", import.meta.url));
        const e = Fe();
        (typeof t == "string" || typeof Request == "function" && t instanceof Request || typeof URL == "function" && t instanceof URL) && (t = fetch(t));
        const { instance: n, module: s } = await Pe(await t, e);
        return Ue(n, s);
    }
    const ze = "modulepreload", qe = function(t) {
        return "/" + t;
    }, ye = {}, We = function(e, n, s) {
        let a = Promise.resolve();
        if (n && n.length > 0) {
            let o = function(m) {
                return Promise.all(m.map((d)=>Promise.resolve(d).then((p)=>({
                            status: "fulfilled",
                            value: p
                        }), (p)=>({
                            status: "rejected",
                            reason: p
                        }))));
            };
            document.getElementsByTagName("link");
            const i = document.querySelector("meta[property=csp-nonce]"), c = i?.nonce || i?.getAttribute("nonce");
            a = o(n.map((m)=>{
                if (m = qe(m), m in ye) return;
                ye[m] = !0;
                const d = m.endsWith(".css"), p = d ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${m}"]${p}`)) return;
                const g = document.createElement("link");
                if (g.rel = d ? "stylesheet" : ze, d || (g.as = "script"), g.crossOrigin = "", g.href = m, c && g.setAttribute("nonce", c), document.head.appendChild(g), d) return new Promise((f, A)=>{
                    g.addEventListener("load", f), g.addEventListener("error", ()=>A(new Error(`Unable to preload CSS for ${m}`)));
                });
            }));
        }
        function r(o) {
            const i = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (i.payload = o, window.dispatchEvent(i), !i.defaultPrevented) throw o;
        }
        return a.then((o)=>{
            for (const i of o || [])i.status === "rejected" && r(i.reason);
            return e().catch(r);
        });
    };
    function Ve(t = {}) {
        const { immediate: e = !1, onNeedReload: n, onNeedRefresh: s, onOfflineReady: a, onRegistered: r, onRegisteredSW: o, onRegisterError: i } = t;
        let c, m, d;
        const p = async (f = !0)=>{
            await m, d?.();
        };
        async function g() {
            if ("serviceWorker" in navigator) {
                if (c = await We(async ()=>{
                    const { Workbox: f } = await import("./workbox-window.prod.es5-BBnX5xw4.js");
                    return {
                        Workbox: f
                    };
                }, []).then(({ Workbox: f })=>new f("/sw.js", {
                        scope: "/",
                        type: "classic"
                    })).catch((f)=>{
                    i?.(f);
                }), !c) return;
                d = ()=>{
                    c?.messageSkipWaiting();
                };
                {
                    let f = !1;
                    const A = ()=>{
                        f = !0, c?.addEventListener("controlling", (T)=>{
                            T.isUpdate && (n ? n() : window.location.reload());
                        }), s?.();
                    };
                    c.addEventListener("installed", (T)=>{
                        typeof T.isUpdate > "u" ? typeof T.isExternal < "u" && T.isExternal ? A() : !f && a?.() : T.isUpdate || a?.();
                    }), c.addEventListener("waiting", A);
                }
                c.register({
                    immediate: e
                }).then((f)=>{
                    o ? o("/sw.js", f) : r?.(f);
                }).catch((f)=>{
                    i?.(f);
                });
            }
        }
        return m = g(), p;
    }
    function ae() {
        const t = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        document.documentElement.style.setProperty("--vh", `${t}px`), window.scrollTo(0, 0);
    }
    ae();
    window.visualViewport ? window.visualViewport.addEventListener("resize", ae) : window.addEventListener("resize", ae);
    const E = document.getElementById("output"), $e = document.getElementById("form"), u = document.getElementById("input"), ne = document.getElementById("variables-list"), H = document.getElementById("tabs-scroll"), D = document.getElementById("session-select"), je = document.getElementById("sidebar-middle"), J = document.getElementById("scripts-file-input"), we = /^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/, ve = /^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/, ke = "calcite-sessions", Ke = 10, k = new Set, L = new Map;
    let C, V = null, b, _ = -1, z = "";
    function Le(t) {
        return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function Ze(t) {
        let e = "";
        for(; e !== t;)e = t, t = t.replace(/\[\[[^\]]*\]([\s\S]*?)\]/g, "$1");
        return t;
    }
    function Ce(t) {
        return Ze(t).replace(/\n/g, "<br>");
    }
    function xe() {
        document.getElementById("variables").classList.remove("mobile-open");
    }
    const Ie = 'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    function Ge(t, e) {
        const n = Array.from(e.querySelectorAll(Ie));
        if (n.length === 0) return;
        const s = n[0], a = n[n.length - 1];
        t.shiftKey ? document.activeElement === s && (t.preventDefault(), a.focus()) : document.activeElement === a && (t.preventDefault(), s.focus());
    }
    function ee(t, e) {
        t.setAttribute("role", "button"), t.tabIndex = 0, t.addEventListener("click", e), t.addEventListener("keydown", (n)=>{
            (n.key === "Enter" || n.key === " ") && (n.preventDefault(), e());
        });
    }
    function x(t) {
        const e = u.value.length, n = document.activeElement === u, s = n ? u.selectionStart ?? e : e, a = n ? u.selectionEnd ?? e : e;
        u.setRangeText(t, s, a, "end"), u.focus();
    }
    function Z() {
        _ = -1, z = "";
    }
    function Be(t, e, n) {
        const s = document.createElement("div");
        s.className = "entry" + (n ? " error" : "");
        const a = document.createElement("div");
        a.className = "query", a.textContent = t, a.title = "Re-use this expression", ee(a, ()=>x(t));
        const r = document.createElement("div");
        r.className = "result", r.innerHTML = e, s.appendChild(a), s.appendChild(r), E.appendChild(s), E.scrollTop = E.scrollHeight;
    }
    function j() {
        if (k.size === 0) {
            ne.innerHTML = '<p class="no-vars">No variables yet</p>';
            return;
        }
        ne.innerHTML = "";
        for (const t of k)try {
            const e = C.interpret(t);
            if (!e.is_error) {
                const n = document.createElement("div");
                n.className = "var-item", n.title = `Insert "${t}"`, ee(n, ()=>{
                    x(t), xe();
                });
                const s = document.createElement("span");
                s.className = "var-name", s.textContent = t;
                const a = document.createElement("span");
                a.className = "var-value", a.innerHTML = e.output, n.appendChild(s), n.appendChild(a), ne.appendChild(n);
            }
        } catch  {}
    }
    function K() {
        const t = document.getElementById("functions-list");
        if (L.size === 0) {
            t.innerHTML = '<p class="no-vars">No functions yet</p>';
            return;
        }
        t.innerHTML = "";
        for (const [e, n] of L){
            const s = document.createElement("div");
            s.className = "fn-item", s.title = `Insert "${e}("`, ee(s, ()=>{
                x(e + "("), y("functions-popup");
            });
            const a = document.createElement("span");
            a.className = "fn-name", a.textContent = e;
            const r = document.createElement("span");
            r.className = "fn-params", r.textContent = n, s.appendChild(a), s.appendChild(r), t.appendChild(s);
        }
    }
    function X(t, e, n, s) {
        const a = document.getElementById("scripts-list"), r = a.querySelector(".no-vars");
        r && a.removeChild(r);
        const o = document.createElement("div");
        o.className = "script-item" + (s ? " error" : "");
        const i = document.createElement("span");
        i.className = "script-name", i.textContent = t;
        const c = document.createElement("span");
        if (c.className = "script-meta", s) c.textContent = "failed to load";
        else {
            const m = [];
            e > 0 && m.push(`${e} function${e !== 1 ? "s" : ""}`), n > 0 && m.push(`${n} variable${n !== 1 ? "s" : ""}`), c.textContent = m.length > 0 ? m.join(", ") : "loaded";
        }
        o.appendChild(i), o.appendChild(c), a.appendChild(o);
    }
    function N() {
        try {
            return JSON.parse(localStorage.getItem(ke) ?? "[]");
        } catch  {
            return [];
        }
    }
    function G(t) {
        localStorage.setItem(ke, JSON.stringify(t));
    }
    function le() {
        return {
            id: Date.now(),
            label: new Date().toLocaleString("en-GB", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit"
            }),
            named: !1,
            inputs: [],
            scripts: []
        };
    }
    function v() {
        const t = N(), e = t.findIndex((a)=>a.id === b.id);
        e >= 0 ? t[e] = b : t.unshift(b);
        let n = 0;
        const s = t.filter((a)=>a.named ? !0 : (n++, n <= Ke));
        G(s);
    }
    function O() {
        const e = [
            ...N()
        ].reverse();
        H.innerHTML = "", H.setAttribute("role", "tablist"), H.setAttribute("aria-label", "Sessions");
        for (const o of e){
            const i = o.id === b.id, c = document.createElement("div");
            c.className = "tab" + (i ? " active" : "") + (o.named ? " named" : ""), c.setAttribute("role", "tab"), c.setAttribute("aria-selected", i ? "true" : "false"), c.setAttribute("aria-controls", "output");
            const m = document.createElement("span");
            m.className = "tab-label", m.textContent = o.label, i || (m.tabIndex = 0, m.addEventListener("click", ()=>$(o.id)), m.addEventListener("keydown", (p)=>{
                (p.key === "Enter" || p.key === " ") && (p.preventDefault(), $(o.id));
            })), m.addEventListener("dblclick", (p)=>{
                p.stopPropagation(), Je(o, m);
            }), c.appendChild(m);
            const d = document.createElement("button");
            d.className = "tab-close", d.textContent = "×", d.title = "Close session", d.addEventListener("click", (p)=>{
                p.stopPropagation();
                const f = N().filter((A)=>A.id !== o.id);
                G(f), i ? (b.inputs = [], f.length > 0 ? $(f[0].id) : Ne()) : O();
            }), c.appendChild(d), H.appendChild(c);
        }
        const n = H.querySelector(".tab.active");
        n && n.scrollIntoView({
            block: "nearest",
            inline: "nearest"
        }), D.innerHTML = "";
        const s = e.filter((o)=>o.named), a = e.filter((o)=>!o.named);
        function r(o, i) {
            const c = document.createElement("option");
            c.value = String(o.id), c.textContent = o.label, c.selected = o.id === b.id, i.appendChild(c);
        }
        if (s.length > 0 && a.length > 0) {
            const o = document.createElement("optgroup");
            o.label = "Saved", s.forEach((c)=>r(c, o)), D.appendChild(o);
            const i = document.createElement("optgroup");
            i.label = "Recent", a.forEach((c)=>r(c, i)), D.appendChild(i);
        } else e.forEach((o)=>r(o, D));
    }
    function Je(t, e) {
        const n = document.createElement("input");
        n.type = "text", n.className = "tab-rename-input", n.value = t.label, e.replaceWith(n), n.focus(), n.select();
        function s() {
            const a = n.value.trim();
            if (a && a !== t.label) {
                t.label = a, t.named = !0, t.id === b.id && (b = t);
                const r = N(), o = r.findIndex((i)=>i.id === t.id);
                o >= 0 && (r[o] = t, G(r));
            }
            O();
        }
        n.addEventListener("blur", s), n.addEventListener("keydown", (a)=>{
            a.key === "Enter" && (a.preventDefault(), n.blur()), a.key === "Escape" && (n.value = t.label, n.blur());
        });
    }
    function Ne() {
        b && (b.inputs.length === 0 ? G(N().filter((t)=>t.id !== b.id)) : v()), te(), k.clear(), L.clear(), E.innerHTML = "", document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', j(), K(), b = le(), v(), O(), Z(), u.value = "", u.focus();
    }
    async function $(t) {
        const n = N().find((s)=>s.id === t);
        if (n) {
            b && (b.inputs.length === 0 ? G(N().filter((s)=>s.id !== b.id)) : v()), te(), k.clear(), L.clear(), E.innerHTML = "", document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', b = n, Z(), O();
            for (const s of n.inputs){
                let a = "", r = !1;
                try {
                    const o = C.try_run_command(s);
                    if (o.is_command) o.should_reset ? (E.innerHTML = "", k.clear(), L.clear()) : o.should_clear ? E.innerHTML = "" : a = Ce(o.output ?? "(command executed)");
                    else {
                        const i = C.interpret(s);
                        if (a = i.output, r = i.is_error, !r) {
                            for (const c of s.matchAll(/^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/gm))k.add(c[1]);
                            for (const c of s.matchAll(/^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/gm))L.set(c[1], c[2]);
                        }
                    }
                } catch (o) {
                    a = Le(o instanceof Error ? o.message : String(o)), r = !0;
                }
                a && Be(s, a, r);
            }
            j(), K();
            for (const s of n.scripts ?? [])X(s.name, s.fnCount, s.letCount, !1);
            u.focus();
        }
    }
    const Ye = [
        {
            name: "Length",
            units: [
                {
                    symbol: "m",
                    name: "metre"
                },
                {
                    symbol: "km",
                    name: "kilometre"
                },
                {
                    symbol: "cm",
                    name: "centimetre"
                },
                {
                    symbol: "mm",
                    name: "millimetre"
                },
                {
                    symbol: "μm",
                    name: "micrometre"
                },
                {
                    symbol: "nm",
                    name: "nanometre"
                },
                {
                    symbol: "ft",
                    name: "foot"
                },
                {
                    symbol: "in",
                    name: "inch"
                },
                {
                    symbol: "yd",
                    name: "yard"
                },
                {
                    symbol: "mi",
                    name: "mile"
                },
                {
                    symbol: "nmi",
                    name: "nautical mile"
                },
                {
                    symbol: "ly",
                    name: "light year"
                },
                {
                    symbol: "AU",
                    name: "astronomical unit"
                },
                {
                    symbol: "pc",
                    name: "parsec"
                }
            ]
        },
        {
            name: "Mass",
            units: [
                {
                    symbol: "kg",
                    name: "kilogram"
                },
                {
                    symbol: "g",
                    name: "gram"
                },
                {
                    symbol: "mg",
                    name: "milligram"
                },
                {
                    symbol: "μg",
                    name: "microgram"
                },
                {
                    symbol: "t",
                    name: "metric tonne"
                },
                {
                    symbol: "lb",
                    name: "pound"
                },
                {
                    symbol: "oz",
                    name: "ounce"
                },
                {
                    symbol: "st",
                    name: "stone"
                }
            ]
        },
        {
            name: "Time",
            units: [
                {
                    symbol: "s",
                    name: "second"
                },
                {
                    symbol: "ms",
                    name: "millisecond"
                },
                {
                    symbol: "μs",
                    name: "microsecond"
                },
                {
                    symbol: "ns",
                    name: "nanosecond"
                },
                {
                    symbol: "min",
                    name: "minute"
                },
                {
                    symbol: "h",
                    name: "hour"
                },
                {
                    symbol: "day",
                    name: "day"
                },
                {
                    symbol: "week",
                    name: "week"
                },
                {
                    symbol: "month",
                    name: "month"
                },
                {
                    symbol: "year",
                    name: "year"
                }
            ]
        },
        {
            name: "Temperature",
            units: [
                {
                    symbol: "K",
                    name: "kelvin"
                },
                {
                    symbol: "celsius",
                    name: "degrees Celsius (°C)"
                },
                {
                    symbol: "fahrenheit",
                    name: "degrees Fahrenheit (°F)"
                }
            ]
        },
        {
            name: "Area",
            units: [
                {
                    symbol: "m²",
                    name: "square metre"
                },
                {
                    symbol: "km²",
                    name: "square kilometre"
                },
                {
                    symbol: "cm²",
                    name: "square centimetre"
                },
                {
                    symbol: "ft²",
                    name: "square foot"
                },
                {
                    symbol: "in²",
                    name: "square inch"
                },
                {
                    symbol: "ha",
                    name: "hectare"
                },
                {
                    symbol: "acre",
                    name: "acre"
                }
            ]
        },
        {
            name: "Volume",
            units: [
                {
                    symbol: "m³",
                    name: "cubic metre"
                },
                {
                    symbol: "L",
                    name: "litre"
                },
                {
                    symbol: "mL",
                    name: "millilitre"
                },
                {
                    symbol: "μL",
                    name: "microlitre"
                },
                {
                    symbol: "gal",
                    name: "gallon"
                },
                {
                    symbol: "qt",
                    name: "quart"
                },
                {
                    symbol: "pt",
                    name: "pint"
                },
                {
                    symbol: "cup",
                    name: "cup"
                },
                {
                    symbol: "floz",
                    name: "fluid ounce"
                }
            ]
        },
        {
            name: "Speed",
            units: [
                {
                    symbol: "km/h",
                    name: "kilometre per hour"
                },
                {
                    symbol: "mph",
                    name: "mile per hour"
                },
                {
                    symbol: "knot",
                    name: "knot"
                },
                {
                    symbol: "c",
                    name: "speed of light"
                }
            ]
        },
        {
            name: "Force",
            units: [
                {
                    symbol: "N",
                    name: "newton"
                },
                {
                    symbol: "kN",
                    name: "kilonewton"
                },
                {
                    symbol: "MN",
                    name: "meganewton"
                },
                {
                    symbol: "lbf",
                    name: "pound-force"
                }
            ]
        },
        {
            name: "Energy",
            units: [
                {
                    symbol: "J",
                    name: "joule"
                },
                {
                    symbol: "kJ",
                    name: "kilojoule"
                },
                {
                    symbol: "MJ",
                    name: "megajoule"
                },
                {
                    symbol: "cal",
                    name: "calorie"
                },
                {
                    symbol: "kcal",
                    name: "kilocalorie"
                },
                {
                    symbol: "Wh",
                    name: "watt-hour"
                },
                {
                    symbol: "kWh",
                    name: "kilowatt-hour"
                },
                {
                    symbol: "eV",
                    name: "electronvolt"
                },
                {
                    symbol: "BTU",
                    name: "British thermal unit"
                }
            ]
        },
        {
            name: "Power",
            units: [
                {
                    symbol: "mW",
                    name: "milliwatt"
                },
                {
                    symbol: "W",
                    name: "watt"
                },
                {
                    symbol: "kW",
                    name: "kilowatt"
                },
                {
                    symbol: "MW",
                    name: "megawatt"
                },
                {
                    symbol: "GW",
                    name: "gigawatt"
                },
                {
                    symbol: "hp",
                    name: "horsepower"
                }
            ]
        },
        {
            name: "Pressure",
            units: [
                {
                    symbol: "Pa",
                    name: "pascal"
                },
                {
                    symbol: "kPa",
                    name: "kilopascal"
                },
                {
                    symbol: "MPa",
                    name: "megapascal"
                },
                {
                    symbol: "bar",
                    name: "bar"
                },
                {
                    symbol: "mbar",
                    name: "millibar"
                },
                {
                    symbol: "atm",
                    name: "atmosphere"
                },
                {
                    symbol: "psi",
                    name: "pounds per square inch"
                },
                {
                    symbol: "mmHg",
                    name: "millimetre of mercury"
                }
            ]
        },
        {
            name: "Electrical",
            units: [
                {
                    symbol: "V",
                    name: "volt"
                },
                {
                    symbol: "mV",
                    name: "millivolt"
                },
                {
                    symbol: "kV",
                    name: "kilovolt"
                },
                {
                    symbol: "A",
                    name: "ampere"
                },
                {
                    symbol: "mA",
                    name: "milliampere"
                },
                {
                    symbol: "Ω",
                    name: "ohm"
                },
                {
                    symbol: "kΩ",
                    name: "kiloohm"
                },
                {
                    symbol: "MΩ",
                    name: "megaohm"
                },
                {
                    symbol: "F",
                    name: "farad"
                },
                {
                    symbol: "μF",
                    name: "microfarad"
                },
                {
                    symbol: "nF",
                    name: "nanofarad"
                },
                {
                    symbol: "H",
                    name: "henry"
                },
                {
                    symbol: "T",
                    name: "tesla"
                },
                {
                    symbol: "C",
                    name: "coulomb"
                }
            ]
        },
        {
            name: "Digital",
            units: [
                {
                    symbol: "bit",
                    name: "bit"
                },
                {
                    symbol: "B",
                    name: "byte"
                },
                {
                    symbol: "kB",
                    name: "kilobyte"
                },
                {
                    symbol: "MB",
                    name: "megabyte"
                },
                {
                    symbol: "GB",
                    name: "gigabyte"
                },
                {
                    symbol: "TB",
                    name: "terabyte"
                },
                {
                    symbol: "KiB",
                    name: "kibibyte"
                },
                {
                    symbol: "MiB",
                    name: "mebibyte"
                },
                {
                    symbol: "GiB",
                    name: "gibibyte"
                },
                {
                    symbol: "TiB",
                    name: "tebibyte"
                }
            ]
        },
        {
            name: "Frequency",
            units: [
                {
                    symbol: "Hz",
                    name: "hertz"
                },
                {
                    symbol: "kHz",
                    name: "kilohertz"
                },
                {
                    symbol: "MHz",
                    name: "megahertz"
                },
                {
                    symbol: "GHz",
                    name: "gigahertz"
                },
                {
                    symbol: "THz",
                    name: "terahertz"
                },
                {
                    symbol: "rpm",
                    name: "revolutions per minute"
                }
            ]
        },
        {
            name: "Angle",
            units: [
                {
                    symbol: "rad",
                    name: "radian"
                },
                {
                    symbol: "degree",
                    name: "degree (°)"
                },
                {
                    symbol: "arcmin",
                    name: "arcminute"
                },
                {
                    symbol: "arcsec",
                    name: "arcsecond"
                }
            ]
        },
        {
            name: "Luminosity",
            units: [
                {
                    symbol: "cd",
                    name: "candela"
                },
                {
                    symbol: "lm",
                    name: "lumen"
                },
                {
                    symbol: "lx",
                    name: "lux"
                }
            ]
        }
    ];
    function Xe() {
        const t = document.getElementById("units-section-body");
        for (const e of Ye){
            const n = document.createElement("div");
            n.className = "unit-category";
            const s = document.createElement("h4");
            s.textContent = e.name, n.appendChild(s);
            const a = document.createElement("div");
            a.className = "unit-chips";
            for (const r of e.units){
                const o = document.createElement("button");
                o.type = "button", o.className = "unit-chip", o.textContent = r.symbol, o.title = r.name, o.addEventListener("click", ()=>{
                    x(r.symbol), y("units-popup");
                }), a.appendChild(o);
            }
            n.appendChild(a), t.appendChild(n);
        }
    }
    const Qe = [
        {
            name: "Base",
            dimensions: [
                "Length",
                "Mass",
                "Time",
                "ElectricCurrent",
                "Temperature",
                "AmountOfSubstance",
                "LuminousIntensity"
            ]
        },
        {
            name: "Geometry",
            dimensions: [
                "Area",
                "Volume",
                "Angle",
                "SolidAngle",
                "Wavenumber"
            ]
        },
        {
            name: "Mechanics",
            dimensions: [
                "Velocity",
                "Acceleration",
                "Jerk",
                "Frequency",
                "Force",
                "Pressure",
                "Energy",
                "Power",
                "Momentum",
                "Torque",
                "Action",
                "SurfaceTension",
                "DynamicViscosity",
                "KinematicViscosity"
            ]
        },
        {
            name: "Electricity & Magnetism",
            dimensions: [
                "ElectricCharge",
                "ElectricPotential",
                "ElectricResistance",
                "ElectricConductance",
                "ElectricCapacitance",
                "ElectricInductance",
                "MagneticFlux",
                "MagneticFluxDensity"
            ]
        },
        {
            name: "Thermodynamics",
            dimensions: [
                "Entropy",
                "HeatCapacity",
                "SpecificHeatCapacity",
                "ThermalConductivity",
                "Irradiance"
            ]
        },
        {
            name: "Light",
            dimensions: [
                "LuminousFlux",
                "Illuminance",
                "Luminance"
            ]
        },
        {
            name: "Chemistry",
            dimensions: [
                "MolarMass",
                "MolarEnergy",
                "MolarHeatCapacity",
                "MolarConcentration",
                "MolarVolume",
                "CatalyticActivity"
            ]
        },
        {
            name: "Radiation",
            dimensions: [
                "AbsorbedDose",
                "EquivalentDose",
                "Radioactivity"
            ]
        },
        {
            name: "Other",
            dimensions: [
                "Density",
                "Information",
                "Money"
            ]
        }
    ];
    function et() {
        const t = document.getElementById("dimensions-section-body");
        for (const e of Qe){
            const n = document.createElement("div");
            n.className = "unit-category";
            const s = document.createElement("h4");
            s.textContent = e.name, n.appendChild(s);
            const a = document.createElement("div");
            a.className = "unit-chips";
            for (const r of e.dimensions){
                const o = document.createElement("button");
                o.type = "button", o.className = "unit-chip", o.textContent = r, o.addEventListener("click", ()=>{
                    x(r), y("dimensions-popup");
                }), a.appendChild(o);
            }
            n.appendChild(a), t.appendChild(n);
        }
    }
    const tt = [
        {
            name: "Trigonometry",
            fns: [
                {
                    name: "sin",
                    params: "(x)"
                },
                {
                    name: "cos",
                    params: "(x)"
                },
                {
                    name: "tan",
                    params: "(x)"
                },
                {
                    name: "asin",
                    params: "(x)"
                },
                {
                    name: "acos",
                    params: "(x)"
                },
                {
                    name: "atan",
                    params: "(x)"
                },
                {
                    name: "atan2",
                    params: "(y, x)"
                },
                {
                    name: "sinh",
                    params: "(x)"
                },
                {
                    name: "cosh",
                    params: "(x)"
                },
                {
                    name: "tanh",
                    params: "(x)"
                },
                {
                    name: "asinh",
                    params: "(x)"
                },
                {
                    name: "acosh",
                    params: "(x)"
                },
                {
                    name: "atanh",
                    params: "(x)"
                }
            ]
        },
        {
            name: "Numeric",
            fns: [
                {
                    name: "abs",
                    params: "(x)"
                },
                {
                    name: "round",
                    params: "(x)"
                },
                {
                    name: "floor",
                    params: "(x)"
                },
                {
                    name: "ceil",
                    params: "(x)"
                },
                {
                    name: "sqrt",
                    params: "(x)"
                },
                {
                    name: "cbrt",
                    params: "(x)"
                },
                {
                    name: "sqr",
                    params: "(x)"
                },
                {
                    name: "mod",
                    params: "(x, y)"
                },
                {
                    name: "gcd",
                    params: "(x, y)"
                },
                {
                    name: "lcm",
                    params: "(x, y)"
                }
            ]
        },
        {
            name: "Exponential",
            fns: [
                {
                    name: "exp",
                    params: "(x)"
                },
                {
                    name: "ln",
                    params: "(x)"
                },
                {
                    name: "log",
                    params: "(x)"
                },
                {
                    name: "log2",
                    params: "(x)"
                },
                {
                    name: "log10",
                    params: "(x)"
                },
                {
                    name: "pow",
                    params: "(base, exp)"
                }
            ]
        }
    ], nt = [
        "pi",
        "tau",
        "e",
        "c",
        "g",
        "G",
        "k_B",
        "N_A"
    ];
    function ot() {
        const t = document.getElementById("functions-list"), e = document.createElement("hr");
        e.className = "builtin-separator", t.appendChild(e);
        const n = document.createElement("div");
        n.id = "builtin-functions-section";
        const s = document.createElement("button");
        s.type = "button", s.className = "section-header-btn", s.id = "builtin-functions-toggle";
        const a = document.createElement("span");
        a.textContent = "Built-in functions";
        const r = document.createElement("span");
        r.className = "section-toggle-icon", r.setAttribute("aria-hidden", "true"), r.textContent = "›", s.appendChild(a), s.appendChild(r), s.addEventListener("click", ()=>n.classList.toggle("open"));
        const o = document.createElement("div");
        o.id = "builtin-functions-body", o.className = "section-body";
        for (const i of tt){
            const c = document.createElement("div");
            c.className = "unit-category";
            const m = document.createElement("h4");
            m.textContent = i.name, c.appendChild(m);
            const d = document.createElement("div");
            d.className = "unit-chips";
            for (const p of i.fns){
                const g = document.createElement("button");
                g.type = "button", g.className = "unit-chip", g.textContent = p.name, g.title = p.name + p.params, g.addEventListener("click", ()=>{
                    x(p.name + "("), y("functions-popup");
                }), d.appendChild(g);
            }
            c.appendChild(d), o.appendChild(c);
        }
        n.appendChild(s), n.appendChild(o), t.appendChild(n);
    }
    function st() {
        const t = document.querySelector("#variables-section .section-body"), e = document.createElement("hr");
        e.className = "builtin-separator", t.appendChild(e);
        const n = document.createElement("div");
        n.id = "builtin-constants-section";
        const s = document.createElement("button");
        s.type = "button", s.className = "section-header-btn", s.id = "builtin-constants-toggle";
        const a = document.createElement("span");
        a.textContent = "Built-in constants";
        const r = document.createElement("span");
        r.className = "section-toggle-icon", r.setAttribute("aria-hidden", "true"), r.textContent = "›", s.appendChild(a), s.appendChild(r), s.addEventListener("click", ()=>n.classList.toggle("open"));
        const o = document.createElement("div");
        o.id = "builtin-constants-body", o.className = "section-body";
        for (const i of nt)try {
            const c = C.interpret(i);
            if (c.is_error) continue;
            const m = document.createElement("div");
            m.className = "var-item", m.title = `Insert "${i}"`, ee(m, ()=>{
                x(i), xe();
            });
            const d = document.createElement("span");
            d.className = "var-name", d.textContent = i;
            const p = document.createElement("span");
            p.className = "var-value", p.innerHTML = c.output, m.appendChild(d), m.appendChild(p), o.appendChild(m);
        } catch  {}
        n.appendChild(s), n.appendChild(o), t.appendChild(n);
    }
    function at() {
        const e = b.inputs.filter((o)=>!o.includes(`
`) && (we.test(o) || ve.test(o))).join(`
`), n = new Blob([
            e
        ], {
            type: "text/plain"
        }), s = URL.createObjectURL(n), a = document.createElement("a");
        a.href = s;
        const r = b.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        a.download = `${r || "session"}.nbt`, document.body.appendChild(a), a.click(), document.body.removeChild(a), URL.revokeObjectURL(s);
    }
    function Se() {
        if (!V) return;
        const t = [
            ...V.matchAll(/currency='([A-Z]{3})'\s+rate='([0-9.]+)'/g)
        ];
        for (const [, e, n] of t)C.interpret(`unit ${e} : Money = (1 / ${n}) EUR`);
    }
    function te() {
        C = Q.new(!0, !0, He.Html), Se();
    }
    const it = {
        AUD: "A$",
        BGN: "лв",
        BRL: "R$",
        CAD: "C$",
        CHF: "Fr",
        CNY: "¥",
        CZK: "Kč",
        DKK: "kr",
        EUR: "€",
        GBP: "£",
        HKD: "HK$",
        HUF: "Ft",
        IDR: "Rp",
        ILS: "₪",
        INR: "₹",
        ISK: "kr",
        JPY: "¥",
        KRW: "₩",
        MXN: "$",
        MYR: "RM",
        NOK: "kr",
        NZD: "NZ$",
        PHP: "₱",
        PLN: "zł",
        RON: "lei",
        SEK: "kr",
        SGD: "S$",
        THB: "฿",
        TRY: "₺",
        USD: "$",
        ZAR: "R"
    };
    function rt(t) {
        const e = document.getElementById("currencies-list");
        e.innerHTML = "";
        const n = [
            "EUR",
            ...new Set([
                ...t.matchAll(/currency='([A-Z]{3})'/g)
            ].map((a)=>a[1]))
        ];
        n.sort();
        const s = document.createElement("div");
        s.className = "unit-chips";
        for (const a of n){
            const r = document.createElement("button");
            r.type = "button", r.className = "unit-chip currency-chip", r.addEventListener("click", ()=>{
                x(a), y("currencies-popup");
            });
            const o = document.createElement("span");
            o.className = "chip-symbol", o.textContent = it[a] ?? a;
            const i = document.createElement("span");
            i.className = "chip-code", i.textContent = a, r.appendChild(o), r.appendChild(i), s.appendChild(r);
        }
        e.appendChild(s);
    }
    async function ct() {
        const t = document.getElementById("currencies-status");
        t.textContent = "Loading…", t.className = "currencies-loading";
        try {
            const e = await fetch("/ecb-rates.xml");
            if (!e.ok) throw new Error(`HTTP ${e.status}`);
            V = await e.text(), Se();
            const n = V.match(/time='(\d{4}-\d{2}-\d{2})'/), s = n ? new Date(n[1]).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            }) : "unknown date";
            t.textContent = `European Central Bank rates · ${s}`, t.className = "", rt(V);
        } catch  {
            t.textContent = "Unavailable", t.className = "currencies-error";
        }
    }
    function ge() {
        te(), E.innerHTML = "", k.clear(), L.clear(), j(), K(), document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', b = le(), v(), O(), u.value = "", Z();
    }
    function _e() {
        E.innerHTML = "", b.inputs = [], v(), u.value = "", Z();
    }
    let ie = null;
    const B = [];
    function h(t) {
        B.length === 0 && (ie = document.activeElement), B.push(t);
        const e = document.getElementById(t);
        e.classList.add("visible"), document.getElementById(t + "-backdrop").classList.add("visible"), e.querySelector(Ie)?.focus();
    }
    function y(t) {
        document.getElementById(t).classList.remove("visible"), document.getElementById(t + "-backdrop").classList.remove("visible");
        const e = B.lastIndexOf(t);
        e >= 0 && B.splice(e, 1), B.length === 0 && (ie?.focus(), ie = null);
    }
    let me = null;
    function oe(t, e, n, s = "Confirm") {
        document.getElementById("confirm-popup-title").textContent = t, document.getElementById("confirm-popup-message").textContent = e, document.getElementById("confirm-popup-ok").textContent = s, me = n, h("confirm-popup");
    }
    function P() {
        y("confirm-popup"), me = null;
    }
    function R(t, e, n) {
        document.getElementById("info-popup-title").textContent = t, document.getElementById("info-popup-message").textContent = e;
        const s = document.getElementById("info-popup-link");
        n ? (s.href = n, s.hidden = !1) : s.hidden = !0, h("info-popup");
    }
    function se() {
        y("info-popup");
    }
    async function lt() {
        const t = document.createElement("div");
        t.className = "entry init-msg", t.textContent = "Loading…", E.appendChild(t);
        try {
            await Ee();
        } catch (o) {
            t.textContent = "Failed to load: " + (o instanceof Error ? o.message : String(o)), t.classList.add("error");
            return;
        }
        te(), E.removeChild(t), ot(), st(), await ct();
        const e = N();
        e.length > 0 ? await $(e[0].id) : (b = le(), v(), O()), Xe(), document.getElementById("units-panel-btn").addEventListener("click", ()=>h("units-popup")), document.getElementById("units-popup-close").addEventListener("click", ()=>y("units-popup")), document.getElementById("units-popup-backdrop").addEventListener("click", ()=>y("units-popup")), et(), document.getElementById("dimensions-panel-btn").addEventListener("click", ()=>h("dimensions-popup")), document.getElementById("dimensions-popup-close").addEventListener("click", ()=>y("dimensions-popup")), document.getElementById("dimensions-popup-backdrop").addEventListener("click", ()=>y("dimensions-popup")), document.getElementById("functions-panel-btn").addEventListener("click", ()=>h("functions-popup")), document.getElementById("functions-popup-close").addEventListener("click", ()=>y("functions-popup")), document.getElementById("functions-popup-backdrop").addEventListener("click", ()=>y("functions-popup")), document.getElementById("scripts-panel-btn").addEventListener("click", ()=>h("scripts-popup")), document.getElementById("scripts-popup-close").addEventListener("click", ()=>y("scripts-popup")), document.getElementById("scripts-popup-backdrop").addEventListener("click", ()=>y("scripts-popup")), document.getElementById("scripts-upload-btn").addEventListener("click", ()=>J.click()), document.getElementById("scripts-download-btn").addEventListener("click", at), J.addEventListener("change", async ()=>{
            const o = J.files?.[0];
            if (o) {
                try {
                    const i = await o.text();
                    if (C.interpret(i).is_error) X(o.name, 0, 0, !0);
                    else {
                        const m = [
                            ...i.matchAll(/^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/gm)
                        ], d = [
                            ...i.matchAll(/^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/gm)
                        ];
                        for (const p of m)L.set(p[1], p[2]);
                        for (const p of d)k.add(p[1]);
                        b.inputs.push(i), b.scripts.push({
                            name: o.name,
                            fnCount: m.length,
                            letCount: d.length
                        }), v(), j(), K(), X(o.name, m.length, d.length, !1);
                    }
                } catch  {
                    X(o.name, 0, 0, !0);
                }
                J.value = "";
            }
        }), document.getElementById("currencies-panel-btn").addEventListener("click", ()=>h("currencies-popup")), document.getElementById("currencies-popup-close").addEventListener("click", ()=>y("currencies-popup")), document.getElementById("currencies-popup-backdrop").addEventListener("click", ()=>y("currencies-popup")), document.getElementById("info-popup-close").addEventListener("click", se), document.getElementById("info-popup-backdrop").addEventListener("click", se), document.getElementById("vars-help-btn").addEventListener("click", ()=>{
            R("Variables", "Define variables with let name = expression to store a value for reuse. Tap a variable to insert it into your expression.", "https://numbat.dev/docs/basics/variables/");
        }), document.getElementById("functions-help-btn").addEventListener("click", ()=>{
            R("Functions", "Define functions with fn name(params) = expression. Tap a function to insert it at the cursor.", "https://numbat.dev/docs/basics/functions/");
        }), document.getElementById("currencies-help-btn").addEventListener("click", ()=>{
            R("Currencies", 'Exchange rates are loaded from the European Central Bank (updated daily). Use currency codes in expressions — for example "100 USD to EUR" or "50 GBP + 30 CHF to EUR".');
        }), document.getElementById("units-help-btn").addEventListener("click", ()=>{
            R("Units", 'Units can be used in expressions and conversions — for example "1 km to mi" or "9.81 m/s^2 * 80 kg to N". Tap any unit to insert it at the cursor.', "https://numbat.dev/docs/prelude/list-units/");
        }), document.getElementById("dimensions-help-btn").addEventListener("click", ()=>{
            R("Dimensions", 'Dimensions are physical quantity types used in type annotations — for example "let x: Length = 5 m" or "fn speed(d: Length, t: Time) -> Velocity = d / t". Tap a dimension to insert it at the cursor.', "https://numbat.dev/docs/advanced/dimension-definitions/");
        }), document.getElementById("scripts-help-btn").addEventListener("click", ()=>{
            R("Scripts", "Upload Numbat script files (.nbt) to load function and variable definitions into the current session. Uploaded scripts appear here; their functions appear in the Functions panel.", "https://numbat.dev/docs/examples/example-numbat_syntax/");
        }), document.getElementById("confirm-popup-close").addEventListener("click", P), document.getElementById("confirm-popup-backdrop").addEventListener("click", P), document.getElementById("confirm-popup-cancel").addEventListener("click", P), document.getElementById("confirm-popup-ok").addEventListener("click", ()=>{
            const o = me;
            P(), o && o();
        }), document.getElementById("about-btn").addEventListener("click", ()=>h("about-popup")), document.getElementById("about-popup-close").addEventListener("click", ()=>y("about-popup")), document.getElementById("about-popup-backdrop").addEventListener("click", ()=>y("about-popup")), document.getElementById("about-reset-btn").addEventListener("click", ()=>{
            oe("Reset app data", "This will erase all sessions, variables, and cached data. The app will reload.", dt, "Reset");
        }), document.getElementById("clear-btn").addEventListener("click", ()=>{
            oe("Clear session", "Clear all output and history for this session?", _e, "Clear");
        }), document.getElementById("reset-btn").addEventListener("click", ()=>{
            oe("Reset", "Clear all output, variables, and functions, and start fresh?", ge, "Reset");
        }), document.addEventListener("keydown", (o)=>{
            if (o.key === "Escape" && (P(), se(), y("about-popup"), y("units-popup"), y("dimensions-popup"), y("functions-popup"), y("currencies-popup"), y("scripts-popup")), o.key === "Tab" && B.length > 0) {
                const i = B[B.length - 1];
                Ge(o, document.getElementById(i));
            }
        });
        const n = document.getElementById("variables");
        document.getElementById("mobile-vars-btn").addEventListener("click", ()=>{
            n.classList.add("mobile-open"), je.scrollTop = 0;
        }), document.getElementById("mobile-units-btn").addEventListener("click", ()=>{
            h("units-popup");
        }), document.getElementById("mobile-dimensions-btn").addEventListener("click", ()=>{
            h("dimensions-popup");
        }), document.getElementById("mobile-functions-btn").addEventListener("click", ()=>{
            h("functions-popup");
        }), document.getElementById("mobile-scripts-btn").addEventListener("click", ()=>{
            h("scripts-popup");
        }), document.getElementById("mobile-currencies-btn").addEventListener("click", ()=>{
            h("currencies-popup");
        }), document.getElementById("mobile-sidebar-close").addEventListener("click", ()=>{
            n.classList.remove("mobile-open");
        });
        const s = document.getElementById("app"), a = document.getElementById("sidebar-collapse-btn");
        a.addEventListener("click", ()=>{
            n.classList.toggle("collapsed"), s.classList.toggle("sidebar-collapsed");
            const o = n.classList.contains("collapsed");
            a.textContent = o ? "‹" : "›", a.title = o ? "Expand sidebar" : "Collapse sidebar", a.setAttribute("aria-label", o ? "Expand sidebar" : "Collapse sidebar");
        });
        function r(o) {
            const i = o.target.closest(".shortcut");
            i && x(i.dataset.insert ?? "");
        }
        document.getElementById("keys").addEventListener("click", r), ut(), document.getElementById("new-session-btn").addEventListener("click", ()=>Ne()), D.addEventListener("change", ()=>{
            $(parseInt(D.value));
        }), u.addEventListener("keydown", (o)=>{
            const i = b.inputs;
            if (o.key === "ArrowUp") {
                if (i.length === 0) return;
                o.preventDefault(), _ === -1 && (z = u.value), _ = Math.min(_ + 1, i.length - 1), u.value = i[i.length - 1 - _], u.setSelectionRange(u.value.length, u.value.length);
            } else if (o.key === "ArrowDown") {
                if (_ === -1) return;
                o.preventDefault(), _--, u.value = _ === -1 ? z : i[i.length - 1 - _], u.setSelectionRange(u.value.length, u.value.length);
            } else _ = -1;
        }), document.getElementById("history-prev").addEventListener("click", ()=>{
            const o = b.inputs;
            o.length !== 0 && (_ === -1 && (z = u.value), _ = Math.min(_ + 1, o.length - 1), u.value = o[o.length - 1 - _], u.focus(), u.setSelectionRange(u.value.length, u.value.length));
        }), document.getElementById("history-next").addEventListener("click", ()=>{
            _ !== -1 && (_--, u.value = _ === -1 ? z : b.inputs[b.inputs.length - 1 - _], u.focus(), u.setSelectionRange(u.value.length, u.value.length));
        }), $e.addEventListener("submit", (o)=>{
            o.preventDefault();
            const i = u.value.trim();
            if (!i) return;
            Z();
            let c = "", m = !1;
            try {
                const d = C.try_run_command(i);
                if (d.is_command) {
                    if (d.should_reset) {
                        ge();
                        return;
                    }
                    if (d.should_clear) {
                        _e();
                        return;
                    }
                    c = Ce(d.output ?? "(command executed)"), b.inputs.push(i), v();
                } else {
                    b.inputs.push(i), v();
                    const p = C.interpret(i);
                    if (c = p.output, m = p.is_error, !m) {
                        const g = i.match(we);
                        g && (k.add(g[1]), j());
                        const f = i.match(ve);
                        f && (L.set(f[1], f[2]), K());
                    }
                }
            } catch (d) {
                c = Le(d instanceof Error ? d.message : String(d)), m = !0;
            }
            Be(i, c, m), u.value = "";
        }), u.focus();
    }
    const M = document.getElementById("about-check-btn"), Ae = document.getElementById("about-update-btn");
    document.getElementById("about-version").textContent = "0.3.7";
    let Te = !1;
    const mt = Ve({
        onNeedRefresh () {
            Te = !0, M.hidden = !0, Ae.hidden = !1;
        }
    });
    M.addEventListener("click", async ()=>{
        M.textContent = "Checking…", M.disabled = !0, await (await navigator.serviceWorker.getRegistration())?.update(), Te || (M.textContent = "Check for update", M.disabled = !1);
    });
    Ae.addEventListener("click", ()=>{
        mt(!0);
    });
    function dt() {
        (async ()=>{
            localStorage.clear();
            const t = await navigator.serviceWorker.getRegistrations();
            await Promise.all(t.map((n)=>n.unregister()));
            const e = await caches.keys();
            await Promise.all(e.map((n)=>caches.delete(n))), location.reload();
        })();
    }
    lt();
    function ut() {
        const t = "calcite-keyset", e = Array.from(document.querySelectorAll('#keyset-tabs [role="tab"]')), n = Array.from(document.querySelectorAll("#keys .keyset"));
        function s(r, o = !1) {
            for (const i of e){
                const c = i.dataset.set === r;
                i.setAttribute("aria-selected", String(c)), i.tabIndex = c ? 0 : -1, c && o && i.focus();
            }
            for (const i of n)i.hidden = i.dataset.set !== r;
            try {
                localStorage.setItem(t, r);
            } catch  {}
        }
        for (const r of e)r.addEventListener("click", ()=>s(r.dataset.set)), r.addEventListener("keydown", (o)=>{
            const i = e.indexOf(r), c = o.key === "ArrowRight" ? e[(i + 1) % e.length] : o.key === "ArrowLeft" ? e[(i - 1 + e.length) % e.length] : o.key === "Home" ? e[0] : o.key === "End" ? e[e.length - 1] : null;
            c && (o.preventDefault(), s(c.dataset.set, !0));
        });
        for (const r of n){
            const o = Array.from(r.querySelectorAll(".shortcut"));
            o.forEach((i, c)=>{
                i.tabIndex = c === 0 ? 0 : -1;
            }), r.addEventListener("keydown", (i)=>{
                const c = o.indexOf(i.target);
                if (c < 0) return;
                const m = i.key === "ArrowRight" || i.key === "ArrowDown" ? o[Math.min(c + 1, o.length - 1)] : i.key === "ArrowLeft" || i.key === "ArrowUp" ? o[Math.max(c - 1, 0)] : i.key === "Home" ? o[0] : i.key === "End" ? o[o.length - 1] : null;
                m && (i.preventDefault(), o[c].tabIndex = -1, m.tabIndex = 0, m.focus());
            });
        }
        let a = null;
        try {
            a = localStorage.getItem(t);
        } catch  {}
        s(e.some((r)=>r.dataset.set === a) ? a : "numbers");
    }
})();
