(async ()=>{
    (function() {
        const e = document.createElement("link").relList;
        if (e && e.supports && e.supports("modulepreload")) return;
        for (const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);
        new MutationObserver((o)=>{
            for (const r of o)if (r.type === "childList") for (const a of r.addedNodes)a.tagName === "LINK" && a.rel === "modulepreload" && s(a);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function n(o) {
            const r = {};
            return o.integrity && (r.integrity = o.integrity), o.referrerPolicy && (r.referrerPolicy = o.referrerPolicy), o.crossOrigin === "use-credentials" ? r.credentials = "include" : o.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin", r;
        }
        function s(o) {
            if (o.ep) return;
            o.ep = !0;
            const r = n(o);
            fetch(o.href, r);
        }
    })();
    let c;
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
    function W() {
        return (F === null || F.byteLength === 0) && (F = new Uint8Array(c.memory.buffer)), F;
    }
    function q(t, e) {
        return t = t >>> 0, he.decode(W().subarray(t, t + e));
    }
    function Re(t, e) {
        return t = t >>> 0, W().subarray(t / 1, t / 1 + e);
    }
    function Me(t) {
        const e = c.__externref_table_alloc();
        return c.__wbindgen_export_3.set(e, t), e;
    }
    function de(t, e) {
        try {
            return t.apply(this, e);
        } catch (n) {
            const s = Me(n);
            c.__wbindgen_exn_store(s);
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
            const i = Y.encode(t), l = e(i.length, 1) >>> 0;
            return W().subarray(l, l + i.length).set(i), w = i.length, l;
        }
        let s = t.length, o = e(s, 1) >>> 0;
        const r = W();
        let a = 0;
        for(; a < s; a++){
            const i = t.charCodeAt(a);
            if (i > 127) break;
            r[o + a] = i;
        }
        if (a !== s) {
            a !== 0 && (t = t.slice(a)), o = n(o, s, s = a + t.length * 3, 1) >>> 0;
            const i = W().subarray(o + a, o + s), l = De(t, i);
            a += l.written, o = n(o, s, a, 1) >>> 0;
        }
        return w = a, o;
    }
    let S = null;
    function U() {
        return (S === null || S.buffer.detached === !0 || S.buffer.detached === void 0 && S.buffer !== c.memory.buffer) && (S = new DataView(c.memory.buffer)), S;
    }
    function Oe(t) {
        return t == null;
    }
    function ue(t, e) {
        t = t >>> 0;
        const n = U(), s = [];
        for(let o = t; o < t + 4 * e; o += 4)s.push(c.__wbindgen_export_3.get(n.getUint32(o, !0)));
        return c.__externref_drop_slice(t, e), s;
    }
    const He = Object.freeze({
        JqueryTerminal: 0,
        0: "JqueryTerminal",
        Html: 1,
        1: "Html"
    }), pe = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>c.__wbg_commandresult_free(t >>> 0, 1));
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
            c.__wbg_commandresult_free(e, 0);
        }
        get output() {
            let e, n;
            try {
                const s = c.commandresult_output(this.__wbg_ptr);
                return e = s[0], n = s[1], q(s[0], s[1]);
            } finally{
                c.__wbindgen_free(e, n, 1);
            }
        }
        get is_command() {
            return c.__wbg_get_commandresult_is_command(this.__wbg_ptr) !== 0;
        }
        set is_command(e) {
            c.__wbg_set_commandresult_is_command(this.__wbg_ptr, e);
        }
        get should_clear() {
            return c.__wbg_get_commandresult_should_clear(this.__wbg_ptr) !== 0;
        }
        set should_clear(e) {
            c.__wbg_set_commandresult_should_clear(this.__wbg_ptr, e);
        }
        get should_reset() {
            return c.__wbg_get_commandresult_should_reset(this.__wbg_ptr) !== 0;
        }
        set should_reset(e) {
            c.__wbg_set_commandresult_should_reset(this.__wbg_ptr, e);
        }
    }
    const be = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>c.__wbg_interpreteroutput_free(t >>> 0, 1));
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
            c.__wbg_interpreteroutput_free(e, 0);
        }
        get output() {
            let e, n;
            try {
                const s = c.interpreteroutput_output(this.__wbg_ptr);
                return e = s[0], n = s[1], q(s[0], s[1]);
            } finally{
                c.__wbindgen_free(e, n, 1);
            }
        }
        get is_error() {
            return c.__wbg_get_commandresult_is_command(this.__wbg_ptr) !== 0;
        }
        set is_error(e) {
            c.__wbg_set_commandresult_is_command(this.__wbg_ptr, e);
        }
    }
    const fe = typeof FinalizationRegistry > "u" ? {
        register: ()=>{},
        unregister: ()=>{}
    } : new FinalizationRegistry((t)=>c.__wbg_numbat_free(t >>> 0, 1));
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
            c.__wbg_numbat_free(e, 0);
        }
        print_info(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w;
            return c.numbat_print_info(this.__wbg_ptr, n, s);
        }
        try_run_command(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w, o = c.numbat_try_run_command(this.__wbg_ptr, n, s);
            return re.__wrap(o);
        }
        set_exchange_rates(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w;
            c.numbat_set_exchange_rates(this.__wbg_ptr, n, s);
        }
        get_completions_for(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w, o = c.numbat_get_completions_for(this.__wbg_ptr, n, s);
            var r = ue(o[0], o[1]).slice();
            return c.__wbindgen_free(o[0], o[1] * 4, 4), r;
        }
        get_unicode_completion(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w, o = c.numbat_get_unicode_completion(this.__wbg_ptr, n, s);
            var r = ue(o[0], o[1]).slice();
            return c.__wbindgen_free(o[0], o[1] * 4, 4), r;
        }
        static new(e, n, s) {
            const o = c.numbat_new(e, n, s);
            return Q.__wrap(o);
        }
        help() {
            return c.numbat_help(this.__wbg_ptr);
        }
        interpret(e) {
            const n = I(e, c.__wbindgen_malloc, c.__wbindgen_realloc), s = w, o = c.numbat_interpret(this.__wbg_ptr, n, s);
            return ce.__wrap(o);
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
            let s, o;
            try {
                s = e, o = n, console.error(q(e, n));
            } finally{
                c.__wbindgen_free(s, o, 1);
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
            const s = n.stack, o = I(s, c.__wbindgen_malloc, c.__wbindgen_realloc), r = w;
            U().setInt32(e + 4, r, !0), U().setInt32(e + 0, o, !0);
        }, t.wbg.__wbindgen_init_externref_table = function() {
            const e = c.__wbindgen_export_3, n = e.grow(4);
            e.set(0, void 0), e.set(n + 0, void 0), e.set(n + 1, null), e.set(n + 2, !0), e.set(n + 3, !1);
        }, t.wbg.__wbindgen_number_new = function(e) {
            return e;
        }, t.wbg.__wbindgen_string_get = function(e, n) {
            const s = n, o = typeof s == "string" ? s : void 0;
            var r = Oe(o) ? 0 : I(o, c.__wbindgen_malloc, c.__wbindgen_realloc), a = w;
            U().setInt32(e + 4, a, !0), U().setInt32(e + 0, r, !0);
        }, t.wbg.__wbindgen_string_new = function(e, n) {
            return q(e, n);
        }, t.wbg.__wbindgen_throw = function(e, n) {
            throw new Error(q(e, n));
        }, t;
    }
    function Ue(t, e) {
        return c = t.exports, Ee.__wbindgen_wasm_module = e, S = null, F = null, c.__wbindgen_start(), c;
    }
    async function Ee(t) {
        if (c !== void 0) return c;
        typeof t < "u" && (Object.getPrototypeOf(t) === Object.prototype ? { module_or_path: t } = t : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), typeof t > "u" && (t = new URL("/assets/numbat_wasm_bg-BTss0vKK.wasm", import.meta.url));
        const e = Fe();
        (typeof t == "string" || typeof Request == "function" && t instanceof Request || typeof URL == "function" && t instanceof URL) && (t = fetch(t));
        const { instance: n, module: s } = await Pe(await t, e);
        return Ue(n, s);
    }
    const ze = "modulepreload", We = function(t) {
        return "/" + t;
    }, ge = {}, qe = function(e, n, s) {
        let o = Promise.resolve();
        if (n && n.length > 0) {
            let a = function(m) {
                return Promise.all(m.map((d)=>Promise.resolve(d).then((p)=>({
                            status: "fulfilled",
                            value: p
                        }), (p)=>({
                            status: "rejected",
                            reason: p
                        }))));
            };
            document.getElementsByTagName("link");
            const i = document.querySelector("meta[property=csp-nonce]"), l = i?.nonce || i?.getAttribute("nonce");
            o = a(n.map((m)=>{
                if (m = We(m), m in ge) return;
                ge[m] = !0;
                const d = m.endsWith(".css"), p = d ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${m}"]${p}`)) return;
                const y = document.createElement("link");
                if (y.rel = d ? "stylesheet" : ze, d || (y.as = "script"), y.crossOrigin = "", y.href = m, l && y.setAttribute("nonce", l), document.head.appendChild(y), d) return new Promise((f, T)=>{
                    y.addEventListener("load", f), y.addEventListener("error", ()=>T(new Error(`Unable to preload CSS for ${m}`)));
                });
            }));
        }
        function r(a) {
            const i = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (i.payload = a, window.dispatchEvent(i), !i.defaultPrevented) throw a;
        }
        return o.then((a)=>{
            for (const i of a || [])i.status === "rejected" && r(i.reason);
            return e().catch(r);
        });
    };
    function Ve(t = {}) {
        const { immediate: e = !1, onNeedReload: n, onNeedRefresh: s, onOfflineReady: o, onRegistered: r, onRegisteredSW: a, onRegisterError: i } = t;
        let l, m, d;
        const p = async (f = !0)=>{
            await m, d?.();
        };
        async function y() {
            if ("serviceWorker" in navigator) {
                if (l = await qe(async ()=>{
                    const { Workbox: f } = await import("./workbox-window.prod.es5-BBnX5xw4.js");
                    return {
                        Workbox: f
                    };
                }, []).then(({ Workbox: f })=>new f("/sw.js", {
                        scope: "/",
                        type: "classic"
                    })).catch((f)=>{
                    i?.(f);
                }), !l) return;
                d = ()=>{
                    l?.messageSkipWaiting();
                };
                {
                    let f = !1;
                    const T = ()=>{
                        f = !0, l?.addEventListener("controlling", (A)=>{
                            A.isUpdate && (n ? n() : window.location.reload());
                        }), s?.();
                    };
                    l.addEventListener("installed", (A)=>{
                        typeof A.isUpdate > "u" ? typeof A.isExternal < "u" && A.isExternal ? T() : !f && o?.() : A.isUpdate || o?.();
                    }), l.addEventListener("waiting", T);
                }
                l.register({
                    immediate: e
                }).then((f)=>{
                    a ? a("/sw.js", f) : r?.(f);
                }).catch((f)=>{
                    i?.(f);
                });
            }
        }
        return m = y(), p;
    }
    function ae() {
        const t = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        document.documentElement.style.setProperty("--vh", `${t}px`), window.scrollTo(0, 0);
    }
    ae();
    window.visualViewport ? window.visualViewport.addEventListener("resize", ae) : window.addEventListener("resize", ae);
    const E = document.getElementById("output"), $e = document.getElementById("form"), u = document.getElementById("input"), ne = document.getElementById("variables-list"), H = document.getElementById("tabs-scroll"), D = document.getElementById("session-select"), je = document.getElementById("sidebar-middle"), J = document.getElementById("scripts-file-input"), we = /^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/, ve = /^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/, ke = "calcite-sessions", Ke = 10, k = new Set, C = new Map;
    let L, V = null, b, _ = -1, z = "";
    function Ce(t) {
        return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function Ze(t) {
        let e = "";
        for(; e !== t;)e = t, t = t.replace(/\[\[[^\]]*\]([\s\S]*?)\]/g, "$1");
        return t;
    }
    function Le(t) {
        return Ze(t).replace(/\n/g, "<br>");
    }
    function xe() {
        document.getElementById("variables").classList.remove("mobile-open");
    }
    const Ie = 'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    function Ge(t, e) {
        const n = Array.from(e.querySelectorAll(Ie));
        if (n.length === 0) return;
        const s = n[0], o = n[n.length - 1];
        t.shiftKey ? document.activeElement === s && (t.preventDefault(), o.focus()) : document.activeElement === o && (t.preventDefault(), s.focus());
    }
    function ee(t, e) {
        t.setAttribute("role", "button"), t.tabIndex = 0, t.addEventListener("click", e), t.addEventListener("keydown", (n)=>{
            (n.key === "Enter" || n.key === " ") && (n.preventDefault(), e());
        });
    }
    function x(t) {
        const e = u.value.length, n = document.activeElement === u, s = n ? u.selectionStart ?? e : e, o = n ? u.selectionEnd ?? e : e;
        u.setRangeText(t, s, o, "end"), u.focus();
    }
    function Z() {
        _ = -1, z = "";
    }
    function Be(t, e, n) {
        const s = document.createElement("div");
        s.className = "entry" + (n ? " error" : "");
        const o = document.createElement("div");
        o.className = "query", o.textContent = t, o.title = "Re-use this expression", ee(o, ()=>x(t));
        const r = document.createElement("div");
        r.className = "result", r.innerHTML = e, s.appendChild(o), s.appendChild(r), E.appendChild(s), E.scrollTop = E.scrollHeight;
    }
    function j() {
        if (k.size === 0) {
            ne.innerHTML = '<p class="no-vars">No variables yet</p>';
            return;
        }
        ne.innerHTML = "";
        for (const t of k)try {
            const e = L.interpret(t);
            if (!e.is_error) {
                const n = document.createElement("div");
                n.className = "var-item", n.title = `Insert "${t}"`, ee(n, ()=>{
                    x(t), xe();
                });
                const s = document.createElement("span");
                s.className = "var-name", s.textContent = t;
                const o = document.createElement("span");
                o.className = "var-value", o.innerHTML = e.output, n.appendChild(s), n.appendChild(o), ne.appendChild(n);
            }
        } catch  {}
    }
    function K() {
        const t = document.getElementById("functions-list");
        if (C.size === 0) {
            t.innerHTML = '<p class="no-vars">No functions yet</p>';
            return;
        }
        t.innerHTML = "";
        for (const [e, n] of C){
            const s = document.createElement("div");
            s.className = "fn-item", s.title = `Insert "${e}("`, ee(s, ()=>{
                x(e + "("), g("functions-popup");
            });
            const o = document.createElement("span");
            o.className = "fn-name", o.textContent = e;
            const r = document.createElement("span");
            r.className = "fn-params", r.textContent = n, s.appendChild(o), s.appendChild(r), t.appendChild(s);
        }
    }
    function X(t, e, n, s) {
        const o = document.getElementById("scripts-list"), r = o.querySelector(".no-vars");
        r && o.removeChild(r);
        const a = document.createElement("div");
        a.className = "script-item" + (s ? " error" : "");
        const i = document.createElement("span");
        i.className = "script-name", i.textContent = t;
        const l = document.createElement("span");
        if (l.className = "script-meta", s) l.textContent = "failed to load";
        else {
            const m = [];
            e > 0 && m.push(`${e} function${e !== 1 ? "s" : ""}`), n > 0 && m.push(`${n} variable${n !== 1 ? "s" : ""}`), l.textContent = m.length > 0 ? m.join(", ") : "loaded";
        }
        a.appendChild(i), a.appendChild(l), o.appendChild(a);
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
        const t = N(), e = t.findIndex((o)=>o.id === b.id);
        e >= 0 ? t[e] = b : t.unshift(b);
        let n = 0;
        const s = t.filter((o)=>o.named ? !0 : (n++, n <= Ke));
        G(s);
    }
    function O() {
        const e = [
            ...N()
        ].reverse();
        H.innerHTML = "", H.setAttribute("role", "tablist"), H.setAttribute("aria-label", "Sessions");
        for (const a of e){
            const i = a.id === b.id, l = document.createElement("div");
            l.className = "tab" + (i ? " active" : "") + (a.named ? " named" : ""), l.setAttribute("role", "tab"), l.setAttribute("aria-selected", i ? "true" : "false"), l.setAttribute("aria-controls", "output");
            const m = document.createElement("span");
            m.className = "tab-label", m.textContent = a.label, i || (m.tabIndex = 0, m.addEventListener("click", ()=>$(a.id)), m.addEventListener("keydown", (p)=>{
                (p.key === "Enter" || p.key === " ") && (p.preventDefault(), $(a.id));
            })), m.addEventListener("dblclick", (p)=>{
                p.stopPropagation(), Je(a, m);
            }), l.appendChild(m);
            const d = document.createElement("button");
            d.className = "tab-close", d.textContent = "×", d.title = "Close session", d.addEventListener("click", (p)=>{
                p.stopPropagation();
                const f = N().filter((T)=>T.id !== a.id);
                G(f), i ? (b.inputs = [], f.length > 0 ? $(f[0].id) : Ne()) : O();
            }), l.appendChild(d), H.appendChild(l);
        }
        const n = H.querySelector(".tab.active");
        n && n.scrollIntoView({
            block: "nearest",
            inline: "nearest"
        }), D.innerHTML = "";
        const s = e.filter((a)=>a.named), o = e.filter((a)=>!a.named);
        function r(a, i) {
            const l = document.createElement("option");
            l.value = String(a.id), l.textContent = a.label, l.selected = a.id === b.id, i.appendChild(l);
        }
        if (s.length > 0 && o.length > 0) {
            const a = document.createElement("optgroup");
            a.label = "Saved", s.forEach((l)=>r(l, a)), D.appendChild(a);
            const i = document.createElement("optgroup");
            i.label = "Recent", o.forEach((l)=>r(l, i)), D.appendChild(i);
        } else e.forEach((a)=>r(a, D));
    }
    function Je(t, e) {
        const n = document.createElement("input");
        n.type = "text", n.className = "tab-rename-input", n.value = t.label, e.replaceWith(n), n.focus(), n.select();
        function s() {
            const o = n.value.trim();
            if (o && o !== t.label) {
                t.label = o, t.named = !0, t.id === b.id && (b = t);
                const r = N(), a = r.findIndex((i)=>i.id === t.id);
                a >= 0 && (r[a] = t, G(r));
            }
            O();
        }
        n.addEventListener("blur", s), n.addEventListener("keydown", (o)=>{
            o.key === "Enter" && (o.preventDefault(), n.blur()), o.key === "Escape" && (n.value = t.label, n.blur());
        });
    }
    function Ne() {
        b && (b.inputs.length === 0 ? G(N().filter((t)=>t.id !== b.id)) : v()), te(), k.clear(), C.clear(), E.innerHTML = "", document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', j(), K(), b = le(), v(), O(), Z(), u.value = "", u.focus();
    }
    async function $(t) {
        const n = N().find((s)=>s.id === t);
        if (n) {
            b && (b.inputs.length === 0 ? G(N().filter((s)=>s.id !== b.id)) : v()), te(), k.clear(), C.clear(), E.innerHTML = "", document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', b = n, Z(), O();
            for (const s of n.inputs){
                let o = "", r = !1;
                try {
                    const a = L.try_run_command(s);
                    if (a.is_command) a.should_reset ? (E.innerHTML = "", k.clear(), C.clear()) : a.should_clear ? E.innerHTML = "" : o = Le(a.output ?? "(command executed)");
                    else {
                        const i = L.interpret(s);
                        if (o = i.output, r = i.is_error, !r) {
                            for (const l of s.matchAll(/^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/gm))k.add(l[1]);
                            for (const l of s.matchAll(/^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/gm))C.set(l[1], l[2]);
                        }
                    }
                } catch (a) {
                    o = Ce(a instanceof Error ? a.message : String(a)), r = !0;
                }
                o && Be(s, o, r);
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
            const o = document.createElement("div");
            o.className = "unit-chips";
            for (const r of e.units){
                const a = document.createElement("button");
                a.type = "button", a.className = "unit-chip", a.textContent = r.symbol, a.title = r.name, a.addEventListener("click", ()=>{
                    x(r.symbol), g("units-popup");
                }), o.appendChild(a);
            }
            n.appendChild(o), t.appendChild(n);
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
            const o = document.createElement("div");
            o.className = "unit-chips";
            for (const r of e.dimensions){
                const a = document.createElement("button");
                a.type = "button", a.className = "unit-chip", a.textContent = r, a.addEventListener("click", ()=>{
                    x(r), g("dimensions-popup");
                }), o.appendChild(a);
            }
            n.appendChild(o), t.appendChild(n);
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
    function st() {
        const t = document.getElementById("functions-list"), e = document.createElement("hr");
        e.className = "builtin-separator", t.appendChild(e);
        const n = document.createElement("div");
        n.id = "builtin-functions-section";
        const s = document.createElement("button");
        s.type = "button", s.className = "section-header-btn", s.id = "builtin-functions-toggle";
        const o = document.createElement("span");
        o.textContent = "Built-in functions";
        const r = document.createElement("span");
        r.className = "section-toggle-icon", r.setAttribute("aria-hidden", "true"), r.textContent = "›", s.appendChild(o), s.appendChild(r), s.addEventListener("click", ()=>n.classList.toggle("open"));
        const a = document.createElement("div");
        a.id = "builtin-functions-body", a.className = "section-body";
        for (const i of tt){
            const l = document.createElement("div");
            l.className = "unit-category";
            const m = document.createElement("h4");
            m.textContent = i.name, l.appendChild(m);
            const d = document.createElement("div");
            d.className = "unit-chips";
            for (const p of i.fns){
                const y = document.createElement("button");
                y.type = "button", y.className = "unit-chip", y.textContent = p.name, y.title = p.name + p.params, y.addEventListener("click", ()=>{
                    x(p.name + "("), g("functions-popup");
                }), d.appendChild(y);
            }
            l.appendChild(d), a.appendChild(l);
        }
        n.appendChild(s), n.appendChild(a), t.appendChild(n);
    }
    function ot() {
        const t = document.querySelector("#variables-section .section-body"), e = document.createElement("hr");
        e.className = "builtin-separator", t.appendChild(e);
        const n = document.createElement("div");
        n.id = "builtin-constants-section";
        const s = document.createElement("button");
        s.type = "button", s.className = "section-header-btn", s.id = "builtin-constants-toggle";
        const o = document.createElement("span");
        o.textContent = "Built-in constants";
        const r = document.createElement("span");
        r.className = "section-toggle-icon", r.setAttribute("aria-hidden", "true"), r.textContent = "›", s.appendChild(o), s.appendChild(r), s.addEventListener("click", ()=>n.classList.toggle("open"));
        const a = document.createElement("div");
        a.id = "builtin-constants-body", a.className = "section-body";
        for (const i of nt)try {
            const l = L.interpret(i);
            if (l.is_error) continue;
            const m = document.createElement("div");
            m.className = "var-item", m.title = `Insert "${i}"`, ee(m, ()=>{
                x(i), xe();
            });
            const d = document.createElement("span");
            d.className = "var-name", d.textContent = i;
            const p = document.createElement("span");
            p.className = "var-value", p.innerHTML = l.output, m.appendChild(d), m.appendChild(p), a.appendChild(m);
        } catch  {}
        n.appendChild(s), n.appendChild(a), t.appendChild(n);
    }
    function at() {
        const e = b.inputs.filter((a)=>!a.includes(`
`) && (we.test(a) || ve.test(a))).join(`
`), n = new Blob([
            e
        ], {
            type: "text/plain"
        }), s = URL.createObjectURL(n), o = document.createElement("a");
        o.href = s;
        const r = b.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        o.download = `${r || "session"}.nbt`, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(s);
    }
    function Se() {
        if (!V) return;
        const t = [
            ...V.matchAll(/currency='([A-Z]{3})'\s+rate='([0-9.]+)'/g)
        ];
        for (const [, e, n] of t)L.interpret(`unit ${e} : Money = (1 / ${n}) EUR`);
    }
    function te() {
        L = Q.new(!0, !0, He.Html), Se();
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
            ].map((o)=>o[1]))
        ];
        n.sort();
        const s = document.createElement("div");
        s.className = "unit-chips";
        for (const o of n){
            const r = document.createElement("button");
            r.type = "button", r.className = "unit-chip currency-chip", r.addEventListener("click", ()=>{
                x(o), g("currencies-popup");
            });
            const a = document.createElement("span");
            a.className = "chip-symbol", a.textContent = it[o] ?? o;
            const i = document.createElement("span");
            i.className = "chip-code", i.textContent = o, r.appendChild(a), r.appendChild(i), s.appendChild(r);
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
    function ye() {
        te(), E.innerHTML = "", k.clear(), C.clear(), j(), K(), document.getElementById("scripts-list").innerHTML = '<p class="no-vars">No scripts loaded</p>', b = le(), v(), O(), u.value = "", Z();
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
    function g(t) {
        document.getElementById(t).classList.remove("visible"), document.getElementById(t + "-backdrop").classList.remove("visible");
        const e = B.lastIndexOf(t);
        e >= 0 && B.splice(e, 1), B.length === 0 && (ie?.focus(), ie = null);
    }
    let me = null;
    function se(t, e, n, s = "Confirm") {
        document.getElementById("confirm-popup-title").textContent = t, document.getElementById("confirm-popup-message").textContent = e, document.getElementById("confirm-popup-ok").textContent = s, me = n, h("confirm-popup");
    }
    function P() {
        g("confirm-popup"), me = null;
    }
    function R(t, e, n) {
        document.getElementById("info-popup-title").textContent = t, document.getElementById("info-popup-message").textContent = e;
        const s = document.getElementById("info-popup-link");
        n ? (s.href = n, s.hidden = !1) : s.hidden = !0, h("info-popup");
    }
    function oe() {
        g("info-popup");
    }
    async function lt() {
        const t = document.createElement("div");
        t.className = "entry init-msg", t.textContent = "Loading…", E.appendChild(t);
        try {
            await Ee();
        } catch (a) {
            t.textContent = "Failed to load: " + (a instanceof Error ? a.message : String(a)), t.classList.add("error");
            return;
        }
        te(), E.removeChild(t), st(), ot(), await ct();
        const e = N();
        e.length > 0 ? await $(e[0].id) : (b = le(), v(), O()), Xe(), document.getElementById("units-panel-btn").addEventListener("click", ()=>h("units-popup")), document.getElementById("units-popup-close").addEventListener("click", ()=>g("units-popup")), document.getElementById("units-popup-backdrop").addEventListener("click", ()=>g("units-popup")), et(), document.getElementById("dimensions-panel-btn").addEventListener("click", ()=>h("dimensions-popup")), document.getElementById("dimensions-popup-close").addEventListener("click", ()=>g("dimensions-popup")), document.getElementById("dimensions-popup-backdrop").addEventListener("click", ()=>g("dimensions-popup")), document.getElementById("functions-panel-btn").addEventListener("click", ()=>h("functions-popup")), document.getElementById("functions-popup-close").addEventListener("click", ()=>g("functions-popup")), document.getElementById("functions-popup-backdrop").addEventListener("click", ()=>g("functions-popup")), document.getElementById("scripts-panel-btn").addEventListener("click", ()=>h("scripts-popup")), document.getElementById("scripts-popup-close").addEventListener("click", ()=>g("scripts-popup")), document.getElementById("scripts-popup-backdrop").addEventListener("click", ()=>g("scripts-popup")), document.getElementById("scripts-upload-btn").addEventListener("click", ()=>J.click()), document.getElementById("scripts-download-btn").addEventListener("click", at), J.addEventListener("change", async ()=>{
            const a = J.files?.[0];
            if (a) {
                try {
                    const i = await a.text();
                    if (L.interpret(i).is_error) X(a.name, 0, 0, !0);
                    else {
                        const m = [
                            ...i.matchAll(/^fn\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(\([^)]*\))/gm)
                        ], d = [
                            ...i.matchAll(/^let\s+([a-zA-Z_][a-zA-Z0-9_]*)/gm)
                        ];
                        for (const p of m)C.set(p[1], p[2]);
                        for (const p of d)k.add(p[1]);
                        b.inputs.push(i), b.scripts.push({
                            name: a.name,
                            fnCount: m.length,
                            letCount: d.length
                        }), v(), j(), K(), X(a.name, m.length, d.length, !1);
                    }
                } catch  {
                    X(a.name, 0, 0, !0);
                }
                J.value = "";
            }
        }), document.getElementById("currencies-panel-btn").addEventListener("click", ()=>h("currencies-popup")), document.getElementById("currencies-popup-close").addEventListener("click", ()=>g("currencies-popup")), document.getElementById("currencies-popup-backdrop").addEventListener("click", ()=>g("currencies-popup")), document.getElementById("info-popup-close").addEventListener("click", oe), document.getElementById("info-popup-backdrop").addEventListener("click", oe), document.getElementById("vars-help-btn").addEventListener("click", ()=>{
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
            const a = me;
            P(), a && a();
        }), document.getElementById("about-btn").addEventListener("click", ()=>h("about-popup")), document.getElementById("about-popup-close").addEventListener("click", ()=>g("about-popup")), document.getElementById("about-popup-backdrop").addEventListener("click", ()=>g("about-popup")), document.getElementById("about-reset-btn").addEventListener("click", ()=>{
            se("Reset app data", "This will erase all sessions, variables, and cached data. The app will reload.", dt, "Reset");
        }), document.getElementById("clear-btn").addEventListener("click", ()=>{
            se("Clear session", "Clear all output and history for this session?", _e, "Clear");
        }), document.getElementById("reset-btn").addEventListener("click", ()=>{
            se("Reset", "Clear all output, variables, and functions, and start fresh?", ye, "Reset");
        }), document.addEventListener("keydown", (a)=>{
            if (a.key === "Escape" && (P(), oe(), g("about-popup"), g("units-popup"), g("dimensions-popup"), g("functions-popup"), g("currencies-popup"), g("scripts-popup")), a.key === "Tab" && B.length > 0) {
                const i = B[B.length - 1];
                Ge(a, document.getElementById(i));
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
        const s = document.getElementById("app"), o = document.getElementById("sidebar-collapse-btn");
        o.addEventListener("click", ()=>{
            n.classList.toggle("collapsed"), s.classList.toggle("sidebar-collapsed");
            const a = n.classList.contains("collapsed");
            o.textContent = a ? "‹" : "›", o.title = a ? "Expand sidebar" : "Collapse sidebar", o.setAttribute("aria-label", a ? "Expand sidebar" : "Collapse sidebar");
        });
        function r(a) {
            const i = a.target.closest(".shortcut");
            i && x(i.dataset.insert ?? "");
        }
        document.getElementById("numpad").addEventListener("click", r), document.getElementById("shortcuts").addEventListener("click", r), document.getElementById("new-session-btn").addEventListener("click", ()=>Ne()), D.addEventListener("change", ()=>{
            $(parseInt(D.value));
        }), u.addEventListener("keydown", (a)=>{
            const i = b.inputs;
            if (a.key === "ArrowUp") {
                if (i.length === 0) return;
                a.preventDefault(), _ === -1 && (z = u.value), _ = Math.min(_ + 1, i.length - 1), u.value = i[i.length - 1 - _], u.setSelectionRange(u.value.length, u.value.length);
            } else if (a.key === "ArrowDown") {
                if (_ === -1) return;
                a.preventDefault(), _--, u.value = _ === -1 ? z : i[i.length - 1 - _], u.setSelectionRange(u.value.length, u.value.length);
            } else _ = -1;
        }), document.getElementById("history-prev").addEventListener("click", ()=>{
            const a = b.inputs;
            a.length !== 0 && (_ === -1 && (z = u.value), _ = Math.min(_ + 1, a.length - 1), u.value = a[a.length - 1 - _], u.focus(), u.setSelectionRange(u.value.length, u.value.length));
        }), document.getElementById("history-next").addEventListener("click", ()=>{
            _ !== -1 && (_--, u.value = _ === -1 ? z : b.inputs[b.inputs.length - 1 - _], u.focus(), u.setSelectionRange(u.value.length, u.value.length));
        }), $e.addEventListener("submit", (a)=>{
            a.preventDefault();
            const i = u.value.trim();
            if (!i) return;
            Z();
            let l = "", m = !1;
            try {
                const d = L.try_run_command(i);
                if (d.is_command) {
                    if (d.should_reset) {
                        ye();
                        return;
                    }
                    if (d.should_clear) {
                        _e();
                        return;
                    }
                    l = Le(d.output ?? "(command executed)"), b.inputs.push(i), v();
                } else {
                    b.inputs.push(i), v();
                    const p = L.interpret(i);
                    if (l = p.output, m = p.is_error, !m) {
                        const y = i.match(we);
                        y && (k.add(y[1]), j());
                        const f = i.match(ve);
                        f && (C.set(f[1], f[2]), K());
                    }
                }
            } catch (d) {
                l = Ce(d instanceof Error ? d.message : String(d)), m = !0;
            }
            Be(i, l, m), u.value = "";
        }), u.focus();
    }
    const M = document.getElementById("about-check-btn"), Te = document.getElementById("about-update-btn");
    document.getElementById("about-version").textContent = "0.3.6";
    let Ae = !1;
    const mt = Ve({
        onNeedRefresh () {
            Ae = !0, M.hidden = !0, Te.hidden = !1;
        }
    });
    M.addEventListener("click", async ()=>{
        M.textContent = "Checking…", M.disabled = !0, await (await navigator.serviceWorker.getRegistration())?.update(), Ae || (M.textContent = "Check for update", M.disabled = !1);
    });
    Te.addEventListener("click", ()=>{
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
})();
