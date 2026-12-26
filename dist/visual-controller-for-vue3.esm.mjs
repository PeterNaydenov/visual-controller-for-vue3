import e from "ask-for-promise";
import { createApp as t, createSSRApp as n } from "vue";
// src/main.js
function r(r = {}) {
	let i = {}, a = {}, o = (
	// src/dim.js
	function() {
		let e = {}, t = {};
		return {
			set: function(n, ...r) {
				let i = document.createTextNode(""), a = document.createTextNode(""), o = n({
					start: i,
					end: a
				}, ...r);
				if (!i.parentNode || !a.parentNode) throw Error("dim.set: callback must attach both \"start\" and \"end\" markers to the DOM");
				let s = document.createRange();
				s.setStartAfter(i), s.setEndBefore(a);
				let c = {
					isEmpty() {
						return !i.isConnected || !a.isConnected || (s.setStartAfter(i), s.setEndBefore(a), s.collapsed);
					},
					getContext() {
						return i.isConnected && a.isConnected ? s.commonAncestorContainer : null;
					},
					destroy() {
						i.isConnected && i.parentNode.removeChild(i), a.isConnected && a.parentNode.removeChild(a);
					}
				};
				o && (t[o] = c), e[Object.keys(e).length] = c;
			},
			get: function(n) {
				if (typeof n == "string" || Array.isArray(n)) return typeof n == "string" && n.includes(",") && (n = n.split(",").map((e) => e.trim())), Array.isArray(n) ? n.map((n) => t[n] || e[n]) : t[n] || e[n];
			},
			reset: function() {
				let n = /* @__PURE__ */ new Set();
				for (let t of Object.values(e)) n.add(t);
				for (let e of Object.values(t)) n.add(e);
				for (let e of n) e.destroy();
				for (let t of Object.keys(e)) delete e[t];
				for (let e of Object.keys(t)) delete t[e];
			},
			aliases: function() {
				return Object.keys(t);
			}
		};
	})(), s = {
		...r,
		createApp: t
	};
	function c(e) {
		if (e === void 0) {
			let e = 0;
			for (let t of Object.keys(i)) c(t), e++;
			return e;
		}
		if (Array.isArray(e)) {
			let t = 0;
			for (let n of e) typeof n == "string" && i[n] && (c(n), t++);
			return t;
		}
		if (typeof e != "string") return console.error("Error: destroy() expects a string alias or an array of strings"), !1;
		let t = i[e];
		return t ? (t.app.unmount(), t.mountSpan.parentNode && t.mountSpan.parentNode.removeChild(t.mountSpan), delete i[e], !0) : !1;
	}
	return {
		set: function(e, ...t) {
			let n = null, r = null;
			o.set((t, ...i) => {
				r = t;
				let a = e(t, ...i);
				return typeof a == "string" && (n = a), a;
			}, ...t), n && (a[n] = r);
		},
		publish: function(r, o, l = {}, u = {}) {
			let d = e();
			if (!o) return console.error("Error: Component is undefined"), d.done(!1), d.promise;
			if (!r || typeof r != "string") return console.error("Error: Alias is missing or invalid"), d.done(!1), d.promise;
			let f = a[r];
			if (!f || !f.start.isConnected || !f.end.isConnected) return console.error(`Error: Region "${r}" was not defined or its markers are orphaned. Call html.set(...) first.`), d.done(!1), d.promise;
			i[r] && c(r);
			let { isCustomElement: p } = l, m = [], h = f.start.nextSibling;
			for (; h && h !== f.end;) m.push(h), h = h.nextSibling;
			let g, _ = !1;
			if (m.length === 0) g = document.createElement("span"), g.style.display = "contents", f.end.parentNode.insertBefore(g, f.end), _ = !1;
			else if (m.length === 1 && m[0].nodeType === 1) g = m[0], _ = !0;
			else {
				let e = document.createElement("span");
				e.style.display = "contents", f.end.parentNode.insertBefore(e, f.end), m.forEach((t) => e.appendChild(t)), g = e, _ = !0;
			}
			let v = _ ? n(o, l) : t(o, l), y = {
				app: v,
				mountSpan: g,
				setupUpdates: {}
			};
			i[r] = y;
			let b = (e) => {
				y.setupUpdates = e;
			};
			return v.provide("dependencies", {
				...s,
				setupUpdates: b
			}), p && (v.config.compilerOptions = v.config.compilerOptions || {}, v.config.compilerOptions.isCustomElement = (e) => p), v.mount(g), d.done(y.setupUpdates), d.promise;
		},
		destroy: c,
		has: function(e) {
			return !!i[e];
		},
		getApp: function(e) {
			let t = i[e];
			return t ? t.setupUpdates : (console.error(`App with alias: "${e}" was not found.`), !1);
		},
		isEmpty: function(e) {
			if (!e || typeof e != "string") {
				console.error("Error: Alias is missing or invalid");
				return;
			}
			let t = o.get(e);
			if (!t) console.error(`Region "${e}" was not defined. Call html.set(...) first.`);
			else return t.isEmpty();
		},
		list: function() {
			return o.aliases();
		},
		reset: function() {
			for (let e of Object.keys(i)) c(e);
			for (let e of Object.keys(a)) delete a[e];
			o.reset();
		}
	};
}
export { e as askForPromise, r as default };
