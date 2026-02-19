typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
const Nc = 1, Sc = 2, oa = 4, Cc = 8, Mc = 16, Ic = 1, Pc = 2, Oc = 4, Ac = 8, Tc = 16, ia = 1, Dc = 2, Pe = /* @__PURE__ */ Symbol(), zc = "http://www.w3.org/1999/xhtml", Rc = "@attach", Vo = !1;
var uo = Array.isArray, Lc = Array.prototype.indexOf, Vn = Array.prototype.includes, fo = Array.from, Hc = Object.defineProperty, en = Object.getOwnPropertyDescriptor, sa = Object.getOwnPropertyDescriptors, aa = Object.prototype, Vc = Array.prototype, ho = Object.getPrototypeOf, os = Object.isExtensible;
function er(e) {
  return typeof e == "function";
}
const qn = () => {
};
function Fc(e) {
  return e();
}
function Fo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function la() {
  var e, t, n = new Promise((r, o) => {
    e = r, t = o;
  });
  return { promise: n, resolve: e, reject: t };
}
function Ve(e, t, n = !1) {
  return e === void 0 ? n ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function mr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const n = [];
  for (const r of e)
    if (n.push(r), n.length === t) break;
  return n;
}
const De = 2, Xr = 4, yr = 8, ui = 1 << 24, Zt = 16, wt = 32, an = 64, di = 128, rt = 512, Ae = 1024, ze = 2048, yt = 4096, Qe = 8192, Bt = 16384, fi = 32768, on = 65536, is = 1 << 17, ca = 1 << 18, kn = 1 << 19, ua = 1 << 20, Ht = 1 << 25, pn = 32768, Bo = 1 << 21, hi = 1 << 22, tn = 1 << 23, Mt = /* @__PURE__ */ Symbol("$state"), da = /* @__PURE__ */ Symbol("legacy props"), Bc = /* @__PURE__ */ Symbol(""), Tn = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
function gi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function jc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Kc(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Yc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Zc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Wc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Xc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Gc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function qc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Uc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Qc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Jc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
function $c() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function eu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function fa(e) {
  return e === this.v;
}
function ha(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ga(e) {
  return !ha(e, this.v);
}
let Un = !1, tu = !1;
function nu() {
  Un = !0;
}
const ru = [];
function va(e, t = !1, n = !1) {
  return Fr(e, /* @__PURE__ */ new Map(), "", ru, null, n);
}
function Fr(e, t, n, r, o = null, i = !1) {
  if (typeof e == "object" && e !== null) {
    var s = t.get(e);
    if (s !== void 0) return s;
    if (e instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(e)
    );
    if (e instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(e)
    );
    if (uo(e)) {
      var a = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, a), o !== null && t.set(o, a);
      for (var l = 0; l < e.length; l += 1) {
        var c = e[l];
        l in e && (a[l] = Fr(c, t, n, r, null, i));
      }
      return a;
    }
    if (ho(e) === aa) {
      a = {}, t.set(e, a), o !== null && t.set(o, a);
      for (var u in e)
        a[u] = Fr(
          // @ts-expect-error
          e[u],
          t,
          n,
          r,
          null,
          i
        );
      return a;
    }
    if (e instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(e)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    e.toJSON == "function" && !i)
      return Fr(
        /** @type {T & { toJSON(): any } } */
        e.toJSON(),
        t,
        n,
        r,
        // Associate the instance with the toJSON clone
        e
      );
  }
  if (e instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      e
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(e)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      e
    );
  }
}
let Ee = null;
function Fn(e) {
  Ee = e;
}
function vi(e) {
  return (
    /** @type {T} */
    pi().get(e)
  );
}
function pa(e, t) {
  return pi().set(e, t), t;
}
function ou(e) {
  return pi().has(e);
}
function ve(e, t = !1, n) {
  Ee = {
    p: Ee,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    l: Un && !t ? { s: null, u: null, $: [] } : null
  };
}
function pe(e) {
  var t = (
    /** @type {ComponentContext} */
    Ee
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      Da(r);
  }
  return t.i = !0, Ee = t.p, /** @type {T} */
  {};
}
function _r() {
  return !Un || Ee !== null && Ee.l === null;
}
function pi(e) {
  return Ee === null && gi(), Ee.c ??= new Map(iu(Ee) || void 0);
}
function iu(e) {
  let t = e.p;
  for (; t !== null; ) {
    const n = t.c;
    if (n !== null)
      return n;
    t = t.p;
  }
  return null;
}
let Dn = [];
function su() {
  var e = Dn;
  Dn = [], Fo(e);
}
function It(e) {
  if (Dn.length === 0) {
    var t = Dn;
    queueMicrotask(() => {
      t === Dn && su();
    });
  }
  Dn.push(e);
}
function ma(e) {
  var t = _e;
  if (t === null)
    return ge.f |= tn, e;
  if ((t.f & fi) === 0) {
    if ((t.f & di) === 0)
      throw e;
    t.b.error(e);
  } else
    Bn(e, t);
}
function Bn(e, t) {
  for (; t !== null; ) {
    if ((t.f & di) !== 0)
      try {
        t.b.error(e);
        return;
      } catch (n) {
        e = n;
      }
    t = t.parent;
  }
  throw e;
}
const au = -7169;
function Se(e, t) {
  e.f = e.f & au | t;
}
function mi(e) {
  (e.f & rt) !== 0 || e.deps === null ? Se(e, Ae) : Se(e, yt);
}
function ya(e) {
  if (e !== null)
    for (const t of e)
      (t.f & De) === 0 || (t.f & pn) === 0 || (t.f ^= pn, ya(
        /** @type {Derived} */
        t.deps
      ));
}
function _a(e, t, n) {
  (e.f & ze) !== 0 ? t.add(e) : (e.f & yt) !== 0 && n.add(e), ya(e.deps), Se(e, Ae);
}
const Or = /* @__PURE__ */ new Set();
let Ne = null, ft = null, nt = [], yi = null, jo = !1;
class jt {
  committed = !1;
  /**
   * The current values of any sources that are updated in this batch
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Source, any>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any sources that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Source, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<() => void>}
   */
  #e = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #n = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #t = 0;
  /**
   * The number of async effects that are currently in flight, _not_ inside a pending boundary
   */
  #o = 0;
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #a = null;
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #i = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #s = /* @__PURE__ */ new Map();
  is_fork = !1;
  #l = !1;
  is_deferred() {
    return this.is_fork || this.#o > 0;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#s.has(t) || this.#s.set(t, { d: [], m: [] });
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var n = this.#s.get(t);
    if (n) {
      this.#s.delete(t);
      for (var r of n.d)
        Se(r, ze), vt(r);
      for (r of n.m)
        Se(r, yt), vt(r);
    }
  }
  /**
   *
   * @param {Effect[]} root_effects
   */
  process(t) {
    nt = [], this.apply();
    var n = [], r = [];
    for (const o of t)
      this.#c(o, n, r);
    if (this.is_deferred()) {
      this.#u(r), this.#u(n);
      for (const [o, i] of this.#s)
        xa(o, i);
    } else {
      for (const o of this.#e) o();
      this.#e.clear(), this.#t === 0 && this.#d(), Ne = null, ss(r), ss(n), this.#a?.resolve();
    }
    ft = null;
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #c(t, n, r) {
    t.f ^= Ae;
    for (var o = t.first, i = null; o !== null; ) {
      var s = o.f, a = (s & (wt | an)) !== 0, l = a && (s & Ae) !== 0, c = l || (s & Qe) !== 0 || this.#s.has(o);
      if (!c && o.fn !== null) {
        a ? o.f ^= Ae : i !== null && (s & (Xr | yr | ui)) !== 0 ? i.b.defer_effect(o) : (s & Xr) !== 0 ? n.push(o) : kr(o) && ((s & Zt) !== 0 && this.#r.add(o), ur(o));
        var u = o.first;
        if (u !== null) {
          o = u;
          continue;
        }
      }
      var h = o.parent;
      for (o = o.next; o === null && h !== null; )
        h === i && (i = null), o = h.next, h = h.parent;
    }
  }
  /**
   * @param {Effect[]} effects
   */
  #u(t) {
    for (var n = 0; n < t.length; n += 1)
      _a(t[n], this.#i, this.#r);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Source} source
   * @param {any} value
   */
  capture(t, n) {
    n !== Pe && !this.previous.has(t) && this.previous.set(t, n), (t.f & tn) === 0 && (this.current.set(t, t.v), ft?.set(t, t.v));
  }
  activate() {
    Ne = this, this.apply();
  }
  deactivate() {
    Ne === this && (Ne = null, ft = null);
  }
  flush() {
    if (this.activate(), nt.length > 0) {
      if (lu(), Ne !== null && Ne !== this)
        return;
    } else this.#t === 0 && this.process([]);
    this.deactivate();
  }
  discard() {
    for (const t of this.#n) t(this);
    this.#n.clear();
  }
  #d() {
    if (Or.size > 1) {
      this.previous.clear();
      var t = ft, n = !0;
      for (const o of Or) {
        if (o === this) {
          n = !1;
          continue;
        }
        const i = [];
        for (const [a, l] of this.current) {
          if (o.current.has(a))
            if (n && l !== o.current.get(a))
              o.current.set(a, l);
            else
              continue;
          i.push(a);
        }
        if (i.length === 0)
          continue;
        const s = [...o.current.keys()].filter((a) => !this.current.has(a));
        if (s.length > 0) {
          var r = nt;
          nt = [];
          const a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
          for (const c of i)
            wa(c, s, a, l);
          if (nt.length > 0) {
            Ne = o, o.apply();
            for (const c of nt)
              o.#c(c, [], []);
            o.deactivate();
          }
          nt = r;
        }
      }
      Ne = null, ft = t;
    }
    this.committed = !0, Or.delete(this);
  }
  /**
   *
   * @param {boolean} blocking
   */
  increment(t) {
    this.#t += 1, t && (this.#o += 1);
  }
  /**
   *
   * @param {boolean} blocking
   */
  decrement(t) {
    this.#t -= 1, t && (this.#o -= 1), !this.#l && (this.#l = !0, It(() => {
      this.#l = !1, this.is_deferred() ? nt.length > 0 && this.flush() : this.revive();
    }));
  }
  revive() {
    for (const t of this.#i)
      this.#r.delete(t), Se(t, ze), vt(t);
    for (const t of this.#r)
      Se(t, yt), vt(t);
    this.flush();
  }
  /** @param {() => void} fn */
  oncommit(t) {
    this.#e.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#n.add(t);
  }
  settled() {
    return (this.#a ??= la()).promise;
  }
  static ensure() {
    if (Ne === null) {
      const t = Ne = new jt();
      Or.add(Ne), It(() => {
        Ne === t && t.flush();
      });
    }
    return Ne;
  }
  apply() {
  }
}
function lu() {
  jo = !0;
  var e = null;
  try {
    for (var t = 0; nt.length > 0; ) {
      var n = jt.ensure();
      if (t++ > 1e3) {
        var r, o;
        cu();
      }
      n.process(nt), nn.clear();
    }
  } finally {
    nt = [], jo = !1, yi = null;
  }
}
function cu() {
  try {
    Xc();
  } catch (e) {
    Bn(e, yi);
  }
}
let Rt = null;
function ss(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var r = e[n++];
      if ((r.f & (Bt | Qe)) === 0 && kr(r) && (Rt = /* @__PURE__ */ new Set(), ur(r), r.deps === null && r.first === null && r.nodes === null && (r.teardown === null && r.ac === null ? Ba(r) : r.fn = null), Rt?.size > 0)) {
        nn.clear();
        for (const o of Rt) {
          if ((o.f & (Bt | Qe)) !== 0) continue;
          const i = [o];
          let s = o.parent;
          for (; s !== null; )
            Rt.has(s) && (Rt.delete(s), i.push(s)), s = s.parent;
          for (let a = i.length - 1; a >= 0; a--) {
            const l = i[a];
            (l.f & (Bt | Qe)) === 0 && ur(l);
          }
        }
        Rt.clear();
      }
    }
    Rt = null;
  }
}
function wa(e, t, n, r) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const o of e.reactions) {
      const i = o.f;
      (i & De) !== 0 ? wa(
        /** @type {Derived} */
        o,
        t,
        n,
        r
      ) : (i & (hi | Zt)) !== 0 && (i & ze) === 0 && ba(o, t, r) && (Se(o, ze), vt(
        /** @type {Effect} */
        o
      ));
    }
}
function ba(e, t, n) {
  const r = n.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const o of e.deps) {
      if (Vn.call(t, o))
        return !0;
      if ((o.f & De) !== 0 && ba(
        /** @type {Derived} */
        o,
        t,
        n
      ))
        return n.set(
          /** @type {Derived} */
          o,
          !0
        ), !0;
    }
  return n.set(e, !1), !1;
}
function vt(e) {
  for (var t = yi = e; t.parent !== null; ) {
    t = t.parent;
    var n = t.f;
    if (jo && t === _e && (n & Zt) !== 0 && (n & ca) === 0)
      return;
    if ((n & (an | wt)) !== 0) {
      if ((n & Ae) === 0) return;
      t.f ^= Ae;
    }
  }
  nt.push(t);
}
function xa(e, t) {
  if (!((e.f & wt) !== 0 && (e.f & Ae) !== 0)) {
    (e.f & ze) !== 0 ? t.d.push(e) : (e.f & yt) !== 0 && t.m.push(e), Se(e, Ae);
    for (var n = e.first; n !== null; )
      xa(n, t), n = n.next;
  }
}
function Ea(e) {
  let t = 0, n = mn(0), r;
  return () => {
    xi() && (f(n), ki(() => (t === 0 && (r = We(() => e(() => lr(n)))), t += 1, () => {
      It(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, lr(n));
      });
    })));
  };
}
var uu = on | kn | di;
function du(e, t, n) {
  new fu(e, t, n);
}
class fu {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #o;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #i = null;
  /** @type {Effect | null} */
  #r = null;
  /** @type {Effect | null} */
  #s = null;
  /** @type {DocumentFragment | null} */
  #l = null;
  /** @type {TemplateNode | null} */
  #c = null;
  #u = 0;
  #d = 0;
  #g = !1;
  #h = !1;
  /** @type {Set<Effect>} */
  #v = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #f = null;
  #b = Ea(() => (this.#f = mn(this.#u), () => {
    this.#f = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   */
  constructor(t, n, r) {
    this.#e = t, this.#t = n, this.#o = r, this.parent = /** @type {Effect} */
    _e.b, this.is_pending = !!this.#t.pending, this.#a = Er(() => {
      _e.b = this;
      {
        var o = this.#_();
        try {
          this.#i = Ze(() => r(o));
        } catch (i) {
          this.error(i);
        }
        this.#d > 0 ? this.#y() : this.is_pending = !1;
      }
      return () => {
        this.#c?.remove();
      };
    }, uu);
  }
  #x() {
    try {
      this.#i = Ze(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  #E() {
    const t = this.#t.pending;
    t && (this.#r = Ze(() => t(this.#e)), It(() => {
      var n = this.#_();
      this.#i = this.#m(() => (jt.ensure(), Ze(() => this.#o(n)))), this.#d > 0 ? this.#y() : (hn(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.is_pending = !1);
    }));
  }
  #_() {
    var t = this.#e;
    return this.is_pending && (this.#c = Kt(), this.#e.before(this.#c), t = this.#c), t;
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    _a(t, this.#v, this.#p);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @param {() => Effect | null} fn
   */
  #m(t) {
    var n = _e, r = ge, o = Ee;
    Ot(this.#a), st(this.#a), Fn(this.#a.ctx);
    try {
      return t();
    } catch (i) {
      return ma(i), null;
    } finally {
      Ot(n), st(r), Fn(o);
    }
  }
  #y() {
    const t = (
      /** @type {(anchor: Node) => void} */
      this.#t.pending
    );
    this.#i !== null && (this.#l = document.createDocumentFragment(), this.#l.append(
      /** @type {TemplateNode} */
      this.#c
    ), Ya(this.#i, this.#l)), this.#r === null && (this.#r = Ze(() => t(this.#e)));
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   */
  #w(t) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#w(t);
      return;
    }
    if (this.#d += t, this.#d === 0) {
      this.is_pending = !1;
      for (const n of this.#v)
        Se(n, ze), vt(n);
      for (const n of this.#p)
        Se(n, yt), vt(n);
      this.#v.clear(), this.#p.clear(), this.#r && hn(this.#r, () => {
        this.#r = null;
      }), this.#l && (this.#e.before(this.#l), this.#l = null);
    }
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_pending_count(t) {
    this.#w(t), this.#u += t, !(!this.#f || this.#g) && (this.#g = !0, It(() => {
      this.#g = !1, this.#f && jn(this.#f, this.#u);
    }));
  }
  get_effect_pending() {
    return this.#b(), f(
      /** @type {Source<number>} */
      this.#f
    );
  }
  /** @param {unknown} error */
  error(t) {
    var n = this.#t.onerror;
    let r = this.#t.failed;
    if (this.#h || !n && !r)
      throw t;
    this.#i && (Te(this.#i), this.#i = null), this.#r && (Te(this.#r), this.#r = null), this.#s && (Te(this.#s), this.#s = null);
    var o = !1, i = !1;
    const s = () => {
      if (o) {
        eu();
        return;
      }
      o = !0, i && Jc(), jt.ensure(), this.#u = 0, this.#s !== null && hn(this.#s, () => {
        this.#s = null;
      }), this.is_pending = this.has_pending_snippet(), this.#i = this.#m(() => (this.#h = !1, Ze(() => this.#o(this.#e)))), this.#d > 0 ? this.#y() : this.is_pending = !1;
    };
    It(() => {
      try {
        i = !0, n?.(t, s), i = !1;
      } catch (a) {
        Bn(a, this.#a && this.#a.parent);
      }
      r && (this.#s = this.#m(() => {
        jt.ensure(), this.#h = !0;
        try {
          return Ze(() => {
            r(
              this.#e,
              () => t,
              () => s
            );
          });
        } catch (a) {
          return Bn(
            a,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        } finally {
          this.#h = !1;
        }
      }));
    });
  }
}
function ka(e, t, n, r) {
  const o = _r() ? wr : _i;
  var i = e.filter((d) => !d.settled);
  if (n.length === 0 && i.length === 0) {
    r(t.map(o));
    return;
  }
  var s = Ne, a = (
    /** @type {Effect} */
    _e
  ), l = hu(), c = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((d) => d.promise)) : null;
  function u(d) {
    l();
    try {
      r(d);
    } catch (g) {
      (a.f & Bt) === 0 && Bn(g, a);
    }
    s?.deactivate(), Ko();
  }
  if (n.length === 0) {
    c.then(() => u(t.map(o)));
    return;
  }
  function h() {
    l(), Promise.all(n.map((d) => /* @__PURE__ */ gu(d))).then((d) => u([...t.map(o), ...d])).catch((d) => Bn(d, a));
  }
  c ? c.then(h) : h();
}
function hu() {
  var e = _e, t = ge, n = Ee, r = Ne;
  return function(i = !0) {
    Ot(e), st(t), Fn(n), i && r?.activate();
  };
}
function Ko() {
  Ot(null), st(null), Fn(null);
}
// @__NO_SIDE_EFFECTS__
function wr(e) {
  var t = De | ze, n = ge !== null && (ge.f & De) !== 0 ? (
    /** @type {Derived} */
    ge
  ) : null;
  return _e !== null && (_e.f |= kn), {
    ctx: Ee,
    deps: null,
    effects: null,
    equals: fa,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Pe
    ),
    wv: 0,
    parent: n ?? _e,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function gu(e, t, n) {
  let r = (
    /** @type {Effect | null} */
    _e
  );
  r === null && jc();
  var o = (
    /** @type {Boundary} */
    r.b
  ), i = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), s = mn(
    /** @type {V} */
    Pe
  ), a = !ge, l = /* @__PURE__ */ new Map();
  return ku(() => {
    var c = la();
    i = c.promise;
    try {
      Promise.resolve(e()).then(c.resolve, c.reject).then(() => {
        u === Ne && u.committed && u.deactivate(), Ko();
      });
    } catch (g) {
      c.reject(g), Ko();
    }
    var u = (
      /** @type {Batch} */
      Ne
    );
    if (a) {
      var h = o.is_rendered();
      o.update_pending_count(1), u.increment(h), l.get(u)?.reject(Tn), l.delete(u), l.set(u, c);
    }
    const d = (g, v = void 0) => {
      if (u.activate(), v)
        v !== Tn && (s.f |= tn, jn(s, v));
      else {
        (s.f & tn) !== 0 && (s.f ^= tn), jn(s, g);
        for (const [_, b] of l) {
          if (l.delete(_), _ === u) break;
          b.reject(Tn);
        }
      }
      a && (o.update_pending_count(-1), u.decrement(h));
    };
    c.promise.then(d, (g) => d(null, g || "unknown"));
  }), Ei(() => {
    for (const c of l.values())
      c.reject(Tn);
  }), new Promise((c) => {
    function u(h) {
      function d() {
        h === i ? c(s) : u(i);
      }
      h.then(d, d);
    }
    u(i);
  });
}
// @__NO_SIDE_EFFECTS__
function A(e) {
  const t = /* @__PURE__ */ wr(e);
  return Za(t), t;
}
// @__NO_SIDE_EFFECTS__
function _i(e) {
  const t = /* @__PURE__ */ wr(e);
  return t.equals = ga, t;
}
function Na(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      Te(
        /** @type {Effect} */
        t[n]
      );
  }
}
function vu(e) {
  for (var t = e.parent; t !== null; ) {
    if ((t.f & De) === 0)
      return (t.f & Bt) === 0 ? (
        /** @type {Effect} */
        t
      ) : null;
    t = t.parent;
  }
  return null;
}
function wi(e) {
  var t, n = _e;
  Ot(vu(e));
  try {
    e.f &= ~pn, Na(e), t = qa(e);
  } finally {
    Ot(n);
  }
  return t;
}
function Sa(e) {
  var t = wi(e);
  if (!e.equals(t) && (e.wv = Xa(), (!Ne?.is_fork || e.deps === null) && (e.v = t, e.deps === null))) {
    Se(e, Ae);
    return;
  }
  sn || (ft !== null ? (xi() || Ne?.is_fork) && ft.set(e, t) : mi(e));
}
let Yo = /* @__PURE__ */ new Set();
const nn = /* @__PURE__ */ new Map();
let Ca = !1;
function mn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: fa,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ue(e, t) {
  const n = mn(e);
  return Za(n), n;
}
// @__NO_SIDE_EFFECTS__
function pu(e, t = !1, n = !0) {
  const r = mn(e);
  return t || (r.equals = ga), Un && n && Ee !== null && Ee.l !== null && (Ee.l.s ??= []).push(r), r;
}
function G(e, t, n = !1) {
  ge !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!pt || (ge.f & is) !== 0) && _r() && (ge.f & (De | Zt | hi | is)) !== 0 && (ot === null || !Vn.call(ot, e)) && Qc();
  let r = n ? Ct(t) : t;
  return jn(e, r);
}
function jn(e, t) {
  if (!e.equals(t)) {
    var n = e.v;
    sn ? nn.set(e, t) : nn.set(e, n), e.v = t;
    var r = jt.ensure();
    if (r.capture(e, n), (e.f & De) !== 0) {
      const o = (
        /** @type {Derived} */
        e
      );
      (e.f & ze) !== 0 && wi(o), mi(o);
    }
    e.wv = Xa(), Ma(e, ze), _r() && _e !== null && (_e.f & Ae) !== 0 && (_e.f & (wt | an)) === 0 && (tt === null ? Su([e]) : tt.push(e)), !r.is_fork && Yo.size > 0 && !Ca && mu();
  }
  return t;
}
function mu() {
  Ca = !1;
  for (const e of Yo)
    (e.f & Ae) !== 0 && Se(e, yt), kr(e) && ur(e);
  Yo.clear();
}
function lr(e) {
  G(e, e.v + 1);
}
function Ma(e, t) {
  var n = e.reactions;
  if (n !== null)
    for (var r = _r(), o = n.length, i = 0; i < o; i++) {
      var s = n[i], a = s.f;
      if (!(!r && s === _e)) {
        var l = (a & ze) === 0;
        if (l && Se(s, t), (a & De) !== 0) {
          var c = (
            /** @type {Derived} */
            s
          );
          ft?.delete(c), (a & pn) === 0 && (a & rt && (s.f |= pn), Ma(c, yt));
        } else l && ((a & Zt) !== 0 && Rt !== null && Rt.add(
          /** @type {Effect} */
          s
        ), vt(
          /** @type {Effect} */
          s
        ));
      }
    }
}
function Ct(e) {
  if (typeof e != "object" || e === null || Mt in e)
    return e;
  const t = ho(e);
  if (t !== aa && t !== Vc)
    return e;
  var n = /* @__PURE__ */ new Map(), r = uo(e), o = /* @__PURE__ */ ue(0), i = gn, s = (a) => {
    if (gn === i)
      return a();
    var l = ge, c = gn;
    st(null), cs(i);
    var u = a();
    return st(l), cs(c), u;
  };
  return r && n.set("length", /* @__PURE__ */ ue(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(a, l, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && qc();
        var u = n.get(l);
        return u === void 0 ? u = s(() => {
          var h = /* @__PURE__ */ ue(c.value);
          return n.set(l, h), h;
        }) : G(u, c.value, !0), !0;
      },
      deleteProperty(a, l) {
        var c = n.get(l);
        if (c === void 0) {
          if (l in a) {
            const u = s(() => /* @__PURE__ */ ue(Pe));
            n.set(l, u), lr(o);
          }
        } else
          G(c, Pe), lr(o);
        return !0;
      },
      get(a, l, c) {
        if (l === Mt)
          return e;
        var u = n.get(l), h = l in a;
        if (u === void 0 && (!h || en(a, l)?.writable) && (u = s(() => {
          var g = Ct(h ? a[l] : Pe), v = /* @__PURE__ */ ue(g);
          return v;
        }), n.set(l, u)), u !== void 0) {
          var d = f(u);
          return d === Pe ? void 0 : d;
        }
        return Reflect.get(a, l, c);
      },
      getOwnPropertyDescriptor(a, l) {
        var c = Reflect.getOwnPropertyDescriptor(a, l);
        if (c && "value" in c) {
          var u = n.get(l);
          u && (c.value = f(u));
        } else if (c === void 0) {
          var h = n.get(l), d = h?.v;
          if (h !== void 0 && d !== Pe)
            return {
              enumerable: !0,
              configurable: !0,
              value: d,
              writable: !0
            };
        }
        return c;
      },
      has(a, l) {
        if (l === Mt)
          return !0;
        var c = n.get(l), u = c !== void 0 && c.v !== Pe || Reflect.has(a, l);
        if (c !== void 0 || _e !== null && (!u || en(a, l)?.writable)) {
          c === void 0 && (c = s(() => {
            var d = u ? Ct(a[l]) : Pe, g = /* @__PURE__ */ ue(d);
            return g;
          }), n.set(l, c));
          var h = f(c);
          if (h === Pe)
            return !1;
        }
        return u;
      },
      set(a, l, c, u) {
        var h = n.get(l), d = l in a;
        if (r && l === "length")
          for (var g = c; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var v = n.get(g + "");
            v !== void 0 ? G(v, Pe) : g in a && (v = s(() => /* @__PURE__ */ ue(Pe)), n.set(g + "", v));
          }
        if (h === void 0)
          (!d || en(a, l)?.writable) && (h = s(() => /* @__PURE__ */ ue(void 0)), G(h, Ct(c)), n.set(l, h));
        else {
          d = h.v !== Pe;
          var _ = s(() => Ct(c));
          G(h, _);
        }
        var b = Reflect.getOwnPropertyDescriptor(a, l);
        if (b?.set && b.set.call(u, c), !d) {
          if (r && typeof l == "string") {
            var M = (
              /** @type {Source<number>} */
              n.get("length")
            ), I = Number(l);
            Number.isInteger(I) && I >= M.v && G(M, I + 1);
          }
          lr(o);
        }
        return !0;
      },
      ownKeys(a) {
        f(o);
        var l = Reflect.ownKeys(a).filter((h) => {
          var d = n.get(h);
          return d === void 0 || d.v !== Pe;
        });
        for (var [c, u] of n)
          u.v !== Pe && !(c in a) && l.push(c);
        return l;
      },
      setPrototypeOf() {
        Uc();
      }
    }
  );
}
function as(e) {
  try {
    if (e !== null && typeof e == "object" && Mt in e)
      return e[Mt];
  } catch {
  }
  return e;
}
function yu(e, t) {
  return Object.is(as(e), as(t));
}
var je, Ia, Pa, Oa;
function _u() {
  if (je === void 0) {
    je = window, Ia = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Pa = en(t, "firstChild").get, Oa = en(t, "nextSibling").get, os(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), os(n) && (n.__t = void 0);
  }
}
function Kt(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return (
    /** @type {TemplateNode | null} */
    Pa.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function br(e) {
  return (
    /** @type {TemplateNode | null} */
    Oa.call(e)
  );
}
function te(e, t) {
  return /* @__PURE__ */ Ue(e);
}
function ie(e, t = !1) {
  {
    var n = /* @__PURE__ */ Ue(e);
    return n instanceof Comment && n.data === "" ? /* @__PURE__ */ br(n) : n;
  }
}
function J(e, t = 1, n = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ br(r);
  return r;
}
function wu(e) {
  e.textContent = "";
}
function Aa() {
  return !1;
}
function bu(e, t) {
  if (t) {
    const n = document.body;
    e.autofocus = !0, It(() => {
      document.activeElement === n && e.focus();
    });
  }
}
function bi(e) {
  var t = ge, n = _e;
  st(null), Ot(null);
  try {
    return e();
  } finally {
    st(t), Ot(n);
  }
}
function Ta(e) {
  _e === null && (ge === null && Wc(), Zc()), sn && Yc();
}
function xu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lt(e, t, n) {
  var r = _e;
  r !== null && (r.f & Qe) !== 0 && (e |= Qe);
  var o = {
    ctx: Ee,
    deps: null,
    nodes: null,
    f: e | ze | rt,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  if (n)
    try {
      ur(o), o.f |= fi;
    } catch (a) {
      throw Te(o), a;
    }
  else t !== null && vt(o);
  var i = o;
  if (n && i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
  (i.f & kn) === 0 && (i = i.first, (e & Zt) !== 0 && (e & on) !== 0 && i !== null && (i.f |= on)), i !== null && (i.parent = r, r !== null && xu(i, r), ge !== null && (ge.f & De) !== 0 && (e & an) === 0)) {
    var s = (
      /** @type {Derived} */
      ge
    );
    (s.effects ??= []).push(i);
  }
  return o;
}
function xi() {
  return ge !== null && !pt;
}
function Ei(e) {
  const t = lt(yr, null, !1);
  return Se(t, Ae), t.teardown = e, t;
}
function Je(e) {
  Ta();
  var t = (
    /** @type {Effect} */
    _e.f
  ), n = !ge && (t & wt) !== 0 && (t & fi) === 0;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      Ee
    );
    (r.e ??= []).push(e);
  } else
    return Da(e);
}
function Da(e) {
  return lt(Xr | ua, e, !1);
}
function za(e) {
  return Ta(), lt(yr | ua, e, !0);
}
function Ra(e) {
  jt.ensure();
  const t = lt(an | kn, e, !0);
  return () => {
    Te(t);
  };
}
function Eu(e) {
  jt.ensure();
  const t = lt(an | kn, e, !0);
  return (n = {}) => new Promise((r) => {
    n.outro ? hn(t, () => {
      Te(t), r(void 0);
    }) : (Te(t), r(void 0));
  });
}
function xr(e) {
  return lt(Xr, e, !1);
}
function ku(e) {
  return lt(hi | kn, e, !0);
}
function ki(e, t = 0) {
  return lt(yr | t, e, !0);
}
function se(e, t = [], n = [], r = []) {
  ka(r, t, n, (o) => {
    lt(yr, () => e(...o.map(f)), !0);
  });
}
function Er(e, t = 0) {
  var n = lt(Zt | t, e, !0);
  return n;
}
function La(e, t = 0) {
  var n = lt(ui | t, e, !0);
  return n;
}
function Ze(e) {
  return lt(wt | kn, e, !0);
}
function Ha(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = sn, r = ge;
    ls(!0), st(null);
    try {
      t.call(null);
    } finally {
      ls(n), st(r);
    }
  }
}
function Va(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const o = n.ac;
    o !== null && bi(() => {
      o.abort(Tn);
    });
    var r = n.next;
    (n.f & an) !== 0 ? n.parent = null : Te(n, t), n = r;
  }
}
function Nu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & wt) === 0 && Te(t), t = n;
  }
}
function Te(e, t = !0) {
  var n = !1;
  (t || (e.f & ca) !== 0) && e.nodes !== null && e.nodes.end !== null && (Fa(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), Va(e, t && !n), Gr(e, 0), Se(e, Bt);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const i of r)
      i.stop();
  Ha(e);
  var o = e.parent;
  o !== null && o.first !== null && Ba(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = null;
}
function Fa(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ br(e);
    e.remove(), e = n;
  }
}
function Ba(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function hn(e, t, n = !0) {
  var r = [];
  ja(e, r, !0);
  var o = () => {
    n && Te(e), t && t();
  }, i = r.length;
  if (i > 0) {
    var s = () => --i || o();
    for (var a of r)
      a.out(s);
  } else
    o();
}
function ja(e, t, n) {
  if ((e.f & Qe) === 0) {
    e.f ^= Qe;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r)
        (a.is_global || n) && t.push(a);
    for (var o = e.first; o !== null; ) {
      var i = o.next, s = (o.f & on) !== 0 || // If this is a branch effect without a block effect parent,
      // it means the parent block effect was pruned. In that case,
      // transparency information was transferred to the branch effect.
      (o.f & wt) !== 0 && (e.f & Zt) !== 0;
      ja(o, t, s ? n : !1), o = i;
    }
  }
}
function Ni(e) {
  Ka(e, !0);
}
function Ka(e, t) {
  if ((e.f & Qe) !== 0) {
    e.f ^= Qe, (e.f & Ae) === 0 && (Se(e, ze), vt(e));
    for (var n = e.first; n !== null; ) {
      var r = n.next, o = (n.f & on) !== 0 || (n.f & wt) !== 0;
      Ka(n, o ? t : !1), n = r;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const s of i)
        (s.is_global || t) && s.in();
  }
}
function Ya(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var o = n === r ? null : /* @__PURE__ */ br(n);
      t.append(n), n = o;
    }
}
let Br = !1, sn = !1;
function ls(e) {
  sn = e;
}
let ge = null, pt = !1;
function st(e) {
  ge = e;
}
let _e = null;
function Ot(e) {
  _e = e;
}
let ot = null;
function Za(e) {
  ge !== null && (ot === null ? ot = [e] : ot.push(e));
}
let Ye = null, qe = 0, tt = null;
function Su(e) {
  tt = e;
}
let Wa = 1, dn = 0, gn = dn;
function cs(e) {
  gn = e;
}
function Xa() {
  return ++Wa;
}
function kr(e) {
  var t = e.f;
  if ((t & ze) !== 0)
    return !0;
  if (t & De && (e.f &= ~pn), (t & yt) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), r = n.length, o = 0; o < r; o++) {
      var i = n[o];
      if (kr(
        /** @type {Derived} */
        i
      ) && Sa(
        /** @type {Derived} */
        i
      ), i.wv > e.wv)
        return !0;
    }
    (t & rt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ft === null && Se(e, Ae);
  }
  return !1;
}
function Ga(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(ot !== null && Vn.call(ot, e)))
    for (var o = 0; o < r.length; o++) {
      var i = r[o];
      (i.f & De) !== 0 ? Ga(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (n ? Se(i, ze) : (i.f & Ae) !== 0 && Se(i, yt), vt(
        /** @type {Effect} */
        i
      ));
    }
}
function qa(e) {
  var t = Ye, n = qe, r = tt, o = ge, i = ot, s = Ee, a = pt, l = gn, c = e.f;
  Ye = /** @type {null | Value[]} */
  null, qe = 0, tt = null, ge = (c & (wt | an)) === 0 ? e : null, ot = null, Fn(e.ctx), pt = !1, gn = ++dn, e.ac !== null && (bi(() => {
    e.ac.abort(Tn);
  }), e.ac = null);
  try {
    e.f |= Bo;
    var u = (
      /** @type {Function} */
      e.fn
    ), h = u(), d = e.deps, g = Ne?.is_fork;
    if (Ye !== null) {
      var v;
      if (g || Gr(e, qe), d !== null && qe > 0)
        for (d.length = qe + Ye.length, v = 0; v < Ye.length; v++)
          d[qe + v] = Ye[v];
      else
        e.deps = d = Ye;
      if (xi() && (e.f & rt) !== 0)
        for (v = qe; v < d.length; v++)
          (d[v].reactions ??= []).push(e);
    } else !g && d !== null && qe < d.length && (Gr(e, qe), d.length = qe);
    if (_r() && tt !== null && !pt && d !== null && (e.f & (De | yt | ze)) === 0)
      for (v = 0; v < /** @type {Source[]} */
      tt.length; v++)
        Ga(
          tt[v],
          /** @type {Effect} */
          e
        );
    if (o !== null && o !== e) {
      if (dn++, o.deps !== null)
        for (let _ = 0; _ < n; _ += 1)
          o.deps[_].rv = dn;
      if (t !== null)
        for (const _ of t)
          _.rv = dn;
      tt !== null && (r === null ? r = tt : r.push(.../** @type {Source[]} */
      tt));
    }
    return (e.f & tn) !== 0 && (e.f ^= tn), h;
  } catch (_) {
    return ma(_);
  } finally {
    e.f ^= Bo, Ye = t, qe = n, tt = r, ge = o, ot = i, Fn(s), pt = a, gn = l;
  }
}
function Cu(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Lc.call(n, e);
    if (r !== -1) {
      var o = n.length - 1;
      o === 0 ? n = t.reactions = null : (n[r] = n[o], n.pop());
    }
  }
  if (n === null && (t.f & De) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ye === null || !Vn.call(Ye, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & rt) !== 0 && (i.f ^= rt, i.f &= ~pn), mi(i), Na(i), Gr(i, 0);
  }
}
function Gr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var r = t; r < n.length; r++)
      Cu(e, n[r]);
}
function ur(e) {
  var t = e.f;
  if ((t & Bt) === 0) {
    Se(e, Ae);
    var n = _e, r = Br;
    _e = e, Br = !0;
    try {
      (t & (Zt | ui)) !== 0 ? Nu(e) : Va(e), Ha(e);
      var o = qa(e);
      e.teardown = typeof o == "function" ? o : null, e.wv = Wa;
      var i;
      Vo && tu && (e.f & ze) !== 0 && e.deps;
    } finally {
      Br = r, _e = n;
    }
  }
}
function f(e) {
  var t = e.f, n = (t & De) !== 0;
  if (ge !== null && !pt) {
    var r = _e !== null && (_e.f & Bt) !== 0;
    if (!r && (ot === null || !Vn.call(ot, e))) {
      var o = ge.deps;
      if ((ge.f & Bo) !== 0)
        e.rv < dn && (e.rv = dn, Ye === null && o !== null && o[qe] === e ? qe++ : Ye === null ? Ye = [e] : Ye.push(e));
      else {
        (ge.deps ??= []).push(e);
        var i = e.reactions;
        i === null ? e.reactions = [ge] : Vn.call(i, ge) || i.push(ge);
      }
    }
  }
  if (sn && nn.has(e))
    return nn.get(e);
  if (n) {
    var s = (
      /** @type {Derived} */
      e
    );
    if (sn) {
      var a = s.v;
      return ((s.f & Ae) === 0 && s.reactions !== null || Qa(s)) && (a = wi(s)), nn.set(s, a), a;
    }
    var l = (s.f & rt) === 0 && !pt && ge !== null && (Br || (ge.f & rt) !== 0), c = s.deps === null;
    kr(s) && (l && (s.f |= rt), Sa(s)), l && !c && Ua(s);
  }
  if (ft?.has(e))
    return ft.get(e);
  if ((e.f & tn) !== 0)
    throw e.v;
  return e.v;
}
function Ua(e) {
  if (e.deps !== null) {
    e.f |= rt;
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & De) !== 0 && (t.f & rt) === 0 && Ua(
        /** @type {Derived} */
        t
      );
  }
}
function Qa(e) {
  if (e.v === Pe) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (nn.has(t) || (t.f & De) !== 0 && Qa(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function We(e) {
  var t = pt;
  try {
    return pt = !0, e();
  } finally {
    pt = t;
  }
}
function Mu(e, t) {
  var n = {};
  for (var r in e)
    t.includes(r) || (n[r] = e[r]);
  for (var o of Object.getOwnPropertySymbols(e))
    Object.propertyIsEnumerable.call(e, o) && !t.includes(o) && (n[o] = e[o]);
  return n;
}
function Ja(e) {
  if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
    if (Mt in e)
      Zo(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        const n = e[t];
        typeof n == "object" && n && Mt in n && Zo(n);
      }
  }
}
function Zo(e, t = /* @__PURE__ */ new Set()) {
  if (typeof e == "object" && e !== null && // We don't want to traverse DOM elements
  !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime();
    for (let r in e)
      try {
        Zo(e[r], t);
      } catch {
      }
    const n = ho(e);
    if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
      const r = sa(n);
      for (let o in r) {
        const i = r[o].get;
        if (i)
          try {
            i.call(e);
          } catch {
          }
      }
    }
  }
}
const $a = /* @__PURE__ */ new Set(), Wo = /* @__PURE__ */ new Set();
function Si(e, t, n, r = {}) {
  function o(i) {
    if (r.capture || or.call(t, i), !i.cancelBubble)
      return bi(() => n?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? It(() => {
    t.addEventListener(e, o, r);
  }) : t.addEventListener(e, o, r), o;
}
function Xo(e, t, n, r = {}) {
  var o = Si(t, e, n, r);
  return () => {
    e.removeEventListener(t, o, r);
  };
}
function qr(e, t, n, r, o) {
  var i = { capture: r, passive: o }, s = Si(e, t, n, i);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ei(() => {
    t.removeEventListener(e, s, i);
  });
}
function go(e) {
  for (var t = 0; t < e.length; t++)
    $a.add(e[t]);
  for (var n of Wo)
    n(e);
}
let us = null;
function or(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, o = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  );
  us = e;
  var s = 0, a = us === e && e.__root;
  if (a) {
    var l = o.indexOf(a);
    if (l !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e.__root = t;
      return;
    }
    var c = o.indexOf(t);
    if (c === -1)
      return;
    l <= c && (s = l);
  }
  if (i = /** @type {Element} */
  o[s] || e.target, i !== t) {
    Hc(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || n;
      }
    });
    var u = ge, h = _e;
    st(null), Ot(null);
    try {
      for (var d, g = []; i !== null; ) {
        var v = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var _ = i["__" + r];
          _ != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i) && _.call(i, e);
        } catch (b) {
          d ? g.push(b) : d = b;
        }
        if (e.cancelBubble || v === t || v === null)
          break;
        i = v;
      }
      if (d) {
        for (let b of g)
          queueMicrotask(() => {
            throw b;
          });
        throw d;
      }
    } finally {
      e.__root = t, delete e.currentTarget, st(u), Ot(h);
    }
  }
}
function Ci(e) {
  var t = document.createElement("template");
  return t.innerHTML = e.replaceAll("<!>", "<!---->"), t.content;
}
function yn(e, t) {
  var n = (
    /** @type {Effect} */
    _e
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  var n = (t & ia) !== 0, r = (t & Dc) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    o === void 0 && (o = Ci(i ? e : "<!>" + e), n || (o = /** @type {TemplateNode} */
    /* @__PURE__ */ Ue(o)));
    var s = (
      /** @type {TemplateNode} */
      r || Ia ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (n) {
      var a = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ue(s)
      ), l = (
        /** @type {TemplateNode} */
        s.lastChild
      );
      yn(a, l);
    } else
      yn(s, s);
    return s;
  };
}
// @__NO_SIDE_EFFECTS__
function Iu(e, t, n = "svg") {
  var r = !e.startsWith("<!>"), o = (t & ia) !== 0, i = `<${n}>${r ? e : "<!>" + e}</${n}>`, s;
  return () => {
    if (!s) {
      var a = (
        /** @type {DocumentFragment} */
        Ci(i)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ Ue(a)
      );
      if (o)
        for (s = document.createDocumentFragment(); /* @__PURE__ */ Ue(l); )
          s.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ue(l)
          );
      else
        s = /** @type {Element} */
        /* @__PURE__ */ Ue(l);
    }
    var c = (
      /** @type {TemplateNode} */
      s.cloneNode(!0)
    );
    if (o) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ue(c)
      ), h = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      yn(u, h);
    } else
      yn(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Re(e, t) {
  return /* @__PURE__ */ Iu(e, t, "svg");
}
function Pu(e = "") {
  {
    var t = Kt(e + "");
    return yn(t, t), t;
  }
}
function Oe() {
  var e = document.createDocumentFragment(), t = document.createComment(""), n = Kt();
  return e.append(t, n), yn(t, n), e;
}
function q(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function Ou(e) {
  return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
const Au = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart"
];
function Tu(e) {
  return Au.includes(e);
}
const Du = {
  // no `class: 'className'` because we handle that separately
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback"
};
function zu(e) {
  return e = e.toLowerCase(), Du[e] ?? e;
}
const Ru = ["touchstart", "touchmove"];
function Lu(e) {
  return Ru.includes(e);
}
function le(e, t) {
  var n = t == null ? "" : typeof t == "object" ? t + "" : t;
  n !== (e.__t ??= e.nodeValue) && (e.__t = n, e.nodeValue = n + "");
}
function Hu(e, t) {
  return Vu(e, t);
}
const Pn = /* @__PURE__ */ new Map();
function Vu(e, { target: t, anchor: n, props: r = {}, events: o, context: i, intro: s = !0 }) {
  _u();
  var a = /* @__PURE__ */ new Set(), l = (h) => {
    for (var d = 0; d < h.length; d++) {
      var g = h[d];
      if (!a.has(g)) {
        a.add(g);
        var v = Lu(g);
        t.addEventListener(g, or, { passive: v });
        var _ = Pn.get(g);
        _ === void 0 ? (document.addEventListener(g, or, { passive: v }), Pn.set(g, 1)) : Pn.set(g, _ + 1);
      }
    }
  };
  l(fo($a)), Wo.add(l);
  var c = void 0, u = Eu(() => {
    var h = n ?? t.appendChild(Kt());
    return du(
      /** @type {TemplateNode} */
      h,
      {
        pending: () => {
        }
      },
      (d) => {
        ve({});
        var g = (
          /** @type {ComponentContext} */
          Ee
        );
        i && (g.c = i), o && (r.$$events = o), c = e(d, r) || {}, pe();
      }
    ), () => {
      for (var d of a) {
        t.removeEventListener(d, or);
        var g = (
          /** @type {number} */
          Pn.get(d)
        );
        --g === 0 ? (document.removeEventListener(d, or), Pn.delete(d)) : Pn.set(d, g);
      }
      Wo.delete(l), h !== n && h.parentNode?.removeChild(h);
    };
  });
  return Go.set(c, u), c;
}
let Go = /* @__PURE__ */ new WeakMap();
function Fu(e, t) {
  const n = Go.get(e);
  return n ? (Go.delete(e), n(t)) : Promise.resolve();
}
class Mi {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #o = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    this.anchor = t, this.#a = n;
  }
  #i = () => {
    var t = (
      /** @type {Batch} */
      Ne
    );
    if (this.#e.has(t)) {
      var n = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(n);
      if (r)
        Ni(r), this.#o.delete(n);
      else {
        var o = this.#t.get(n);
        o && (this.#n.set(n, o.effect), this.#t.delete(n), o.fragment.lastChild.remove(), this.anchor.before(o.fragment), r = o.effect);
      }
      for (const [i, s] of this.#e) {
        if (this.#e.delete(i), i === t)
          break;
        const a = this.#t.get(s);
        a && (Te(a.effect), this.#t.delete(s));
      }
      for (const [i, s] of this.#n) {
        if (i === n || this.#o.has(i)) continue;
        const a = () => {
          if (Array.from(this.#e.values()).includes(i)) {
            var c = document.createDocumentFragment();
            Ya(s, c), c.append(Kt()), this.#t.set(i, { effect: s, fragment: c });
          } else
            Te(s);
          this.#o.delete(i), this.#n.delete(i);
        };
        this.#a || !r ? (this.#o.add(i), hn(s, a, !1)) : a();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (t) => {
    this.#e.delete(t);
    const n = Array.from(this.#e.values());
    for (const [r, o] of this.#t)
      n.includes(r) || (Te(o.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var r = (
      /** @type {Batch} */
      Ne
    ), o = Aa();
    if (n && !this.#n.has(t) && !this.#t.has(t))
      if (o) {
        var i = document.createDocumentFragment(), s = Kt();
        i.append(s), this.#t.set(t, {
          effect: Ze(() => n(s)),
          fragment: i
        });
      } else
        this.#n.set(
          t,
          Ze(() => n(this.anchor))
        );
    if (this.#e.set(r, t), o) {
      for (const [a, l] of this.#n)
        a === t ? r.unskip_effect(l) : r.skip_effect(l);
      for (const [a, l] of this.#t)
        a === t ? r.unskip_effect(l.effect) : r.skip_effect(l.effect);
      r.oncommit(this.#i), r.ondiscard(this.#r);
    } else
      this.#i();
  }
}
function it(e, t, ...n) {
  var r = new Mi(e);
  Er(() => {
    const o = t() ?? null;
    r.ensure(o, o && ((i) => o(i, ...n)));
  }, on);
}
function Bu(e) {
  Ee === null && gi(), Un && Ee.l !== null ? ju(Ee).m.push(e) : Je(() => {
    const t = We(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Ii(e) {
  Ee === null && gi(), Bu(() => () => We(e));
}
function ju(e) {
  var t = (
    /** @type {ComponentContextLegacy} */
    e.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
function oe(e, t, n = !1) {
  var r = new Mi(e), o = n ? on : 0;
  function i(s, a) {
    r.ensure(s, a);
  }
  Er(() => {
    var s = !1;
    t((a, l = !0) => {
      s = !0, i(l, a);
    }), s || i(!1, null);
  }, o);
}
function Ku(e, t) {
  return t;
}
function Yu(e, t, n) {
  for (var r = [], o = t.length, i, s = t.length, a = 0; a < o; a++) {
    let h = t[a];
    hn(
      h,
      () => {
        if (i) {
          if (i.pending.delete(h), i.done.add(h), i.pending.size === 0) {
            var d = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            qo(fo(i.done)), d.delete(i), d.size === 0 && (e.outrogroups = null);
          }
        } else
          s -= 1;
      },
      !1
    );
  }
  if (s === 0) {
    var l = r.length === 0 && n !== null;
    if (l) {
      var c = (
        /** @type {Element} */
        n
      ), u = (
        /** @type {Element} */
        c.parentNode
      );
      wu(u), u.append(c), e.items.clear();
    }
    qo(t, !l);
  } else
    i = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(i);
}
function qo(e, t = !0) {
  for (var n = 0; n < e.length; n++)
    Te(e[n], t);
}
var ds;
function vo(e, t, n, r, o, i = null) {
  var s = e, a = /* @__PURE__ */ new Map(), l = (t & oa) !== 0;
  if (l) {
    var c = (
      /** @type {Element} */
      e
    );
    s = c.appendChild(Kt());
  }
  var u = null, h = /* @__PURE__ */ _i(() => {
    var M = n();
    return uo(M) ? M : M == null ? [] : fo(M);
  }), d, g = !0;
  function v() {
    b.fallback = u, Zu(b, d, s, t, r), u !== null && (d.length === 0 ? (u.f & Ht) === 0 ? Ni(u) : (u.f ^= Ht, ir(u, null, s)) : hn(u, () => {
      u = null;
    }));
  }
  var _ = Er(() => {
    d = /** @type {V[]} */
    f(h);
    for (var M = d.length, I = /* @__PURE__ */ new Set(), P = (
      /** @type {Batch} */
      Ne
    ), y = Aa(), T = 0; T < M; T += 1) {
      var D = d[T], K = r(D, T), V = g ? null : a.get(K);
      V ? (V.v && jn(V.v, D), V.i && jn(V.i, T), y && P.unskip_effect(V.e)) : (V = Wu(
        a,
        g ? s : ds ??= Kt(),
        D,
        K,
        T,
        o,
        t,
        n
      ), g || (V.e.f |= Ht), a.set(K, V)), I.add(K);
    }
    if (M === 0 && i && !u && (g ? u = Ze(() => i(s)) : (u = Ze(() => i(ds ??= Kt())), u.f |= Ht)), M > I.size && Kc(), !g)
      if (y) {
        for (const [W, H] of a)
          I.has(W) || P.skip_effect(H.e);
        P.oncommit(v), P.ondiscard(() => {
        });
      } else
        v();
    f(h);
  }), b = { effect: _, items: a, outrogroups: null, fallback: u };
  g = !1;
}
function tr(e) {
  for (; e !== null && (e.f & wt) === 0; )
    e = e.next;
  return e;
}
function Zu(e, t, n, r, o) {
  var i = (r & Cc) !== 0, s = t.length, a = e.items, l = tr(e.effect.first), c, u = null, h, d = [], g = [], v, _, b, M;
  if (i)
    for (M = 0; M < s; M += 1)
      v = t[M], _ = o(v, M), b = /** @type {EachItem} */
      a.get(_).e, (b.f & Ht) === 0 && (b.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(b));
  for (M = 0; M < s; M += 1) {
    if (v = t[M], _ = o(v, M), b = /** @type {EachItem} */
    a.get(_).e, e.outrogroups !== null)
      for (const H of e.outrogroups)
        H.pending.delete(b), H.done.delete(b);
    if ((b.f & Ht) !== 0)
      if (b.f ^= Ht, b === l)
        ir(b, null, n);
      else {
        var I = u ? u.next : l;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), Qt(e, u, b), Qt(e, b, I), ir(b, I, n), u = b, d = [], g = [], l = tr(u.next);
        continue;
      }
    if ((b.f & Qe) !== 0 && (Ni(b), i && (b.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(b))), b !== l) {
      if (c !== void 0 && c.has(b)) {
        if (d.length < g.length) {
          var P = g[0], y;
          u = P.prev;
          var T = d[0], D = d[d.length - 1];
          for (y = 0; y < d.length; y += 1)
            ir(d[y], P, n);
          for (y = 0; y < g.length; y += 1)
            c.delete(g[y]);
          Qt(e, T.prev, D.next), Qt(e, u, T), Qt(e, D, P), l = P, u = D, M -= 1, d = [], g = [];
        } else
          c.delete(b), ir(b, l, n), Qt(e, b.prev, b.next), Qt(e, b, u === null ? e.effect.first : u.next), Qt(e, u, b), u = b;
        continue;
      }
      for (d = [], g = []; l !== null && l !== b; )
        (c ??= /* @__PURE__ */ new Set()).add(l), g.push(l), l = tr(l.next);
      if (l === null)
        continue;
    }
    (b.f & Ht) === 0 && d.push(b), u = b, l = tr(b.next);
  }
  if (e.outrogroups !== null) {
    for (const H of e.outrogroups)
      H.pending.size === 0 && (qo(fo(H.done)), e.outrogroups?.delete(H));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var K = [];
    if (c !== void 0)
      for (b of c)
        (b.f & Qe) === 0 && K.push(b);
    for (; l !== null; )
      (l.f & Qe) === 0 && l !== e.fallback && K.push(l), l = tr(l.next);
    var V = K.length;
    if (V > 0) {
      var W = (r & oa) !== 0 && s === 0 ? n : null;
      if (i) {
        for (M = 0; M < V; M += 1)
          K[M].nodes?.a?.measure();
        for (M = 0; M < V; M += 1)
          K[M].nodes?.a?.fix();
      }
      Yu(e, K, W);
    }
  }
  i && It(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function Wu(e, t, n, r, o, i, s, a) {
  var l = (s & Nc) !== 0 ? (s & Mc) === 0 ? /* @__PURE__ */ pu(n, !1, !1) : mn(n) : null, c = (s & Sc) !== 0 ? mn(o) : null;
  return {
    v: l,
    i: c,
    e: Ze(() => (i(t, l ?? n, c ?? o, a), () => {
      e.delete(r);
    }))
  };
}
function ir(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, o = e.nodes.end, i = t && (t.f & Ht) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ br(r)
      );
      if (i.before(r), r === o)
        return;
      r = s;
    }
}
function Qt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Pi(e, t, n = !1, r = !1, o = !1) {
  var i = e, s = "";
  se(() => {
    var a = (
      /** @type {Effect} */
      _e
    );
    if (s !== (s = t() ?? "") && (a.nodes !== null && (Fa(
      a.nodes.start,
      /** @type {TemplateNode} */
      a.nodes.end
    ), a.nodes = null), s !== "")) {
      var l = s + "";
      n ? l = `<svg>${l}</svg>` : r && (l = `<math>${l}</math>`);
      var c = Ci(l);
      if ((n || r) && (c = /** @type {Element} */
      /* @__PURE__ */ Ue(c)), yn(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ue(c),
        /** @type {TemplateNode} */
        c.lastChild
      ), n || r)
        for (; /* @__PURE__ */ Ue(c); )
          i.before(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ue(c)
          );
      else
        i.before(c);
    }
  });
}
function Oi(e, t, n) {
  var r = new Mi(e);
  Er(() => {
    var o = t() ?? null;
    r.ensure(o, o && ((i) => n(i, o)));
  }, on);
}
function Ke(e, t, n) {
  xr(() => {
    var r = We(() => t(e, n?.()) || {});
    if (n && r?.update) {
      var o = !1, i = (
        /** @type {any} */
        {}
      );
      ki(() => {
        var s = n();
        Ja(s), o && ha(i, s) && (i = s, r.update(s));
      }), o = !0;
    }
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Xu(e, t) {
  var n = void 0, r;
  La(() => {
    n !== (n = t()) && (r && (Te(r), r = null), n && (r = Ze(() => {
      xr(() => (
        /** @type {(node: Element) => void} */
        n(e)
      ));
    })));
  });
}
function el(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = el(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function Gu() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = el(e)) && (r && (r += " "), r += t);
  return r;
}
function Nn(e) {
  return typeof e == "object" ? Gu(e) : e ?? "";
}
const fs = [...` 	
\r\f \v\uFEFF`];
function qu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var o in n)
      if (n[o])
        r = r ? r + " " + o : o;
      else if (r.length)
        for (var i = o.length, s = 0; (s = r.indexOf(o, s)) >= 0; ) {
          var a = s + i;
          (s === 0 || fs.includes(r[s - 1])) && (a === r.length || fs.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
        }
  }
  return r === "" ? null : r;
}
function hs(e, t = !1) {
  var n = t ? " !important;" : ";", r = "";
  for (var o in e) {
    var i = e[o];
    i != null && i !== "" && (r += " " + o + ": " + i + n);
  }
  return r;
}
function Co(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Uu(e, t) {
  if (t) {
    var n = "", r, o;
    if (Array.isArray(t) ? (r = t[0], o = t[1]) : r = t, e) {
      e = String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
      var i = !1, s = 0, a = !1, l = [];
      r && l.push(...Object.keys(r).map(Co)), o && l.push(...Object.keys(o).map(Co));
      var c = 0, u = -1;
      const _ = e.length;
      for (var h = 0; h < _; h++) {
        var d = e[h];
        if (a ? d === "/" && e[h - 1] === "*" && (a = !1) : i ? i === d && (i = !1) : d === "/" && e[h + 1] === "*" ? a = !0 : d === '"' || d === "'" ? i = d : d === "(" ? s++ : d === ")" && s--, !a && i === !1 && s === 0) {
          if (d === ":" && u === -1)
            u = h;
          else if (d === ";" || h === _ - 1) {
            if (u !== -1) {
              var g = Co(e.substring(c, u).trim());
              if (!l.includes(g)) {
                d !== ";" && h++;
                var v = e.substring(c, h).trim();
                n += " " + v + ";";
              }
            }
            c = h + 1, u = -1;
          }
        }
      }
    }
    return r && (n += hs(r)), o && (n += hs(o, !0)), n = n.trim(), n === "" ? null : n;
  }
  return e == null ? null : String(e);
}
function Fe(e, t, n, r, o, i) {
  var s = e.__className;
  if (s !== n || s === void 0) {
    var a = qu(n, r, i);
    a == null ? e.removeAttribute("class") : t ? e.className = a : e.setAttribute("class", a), e.__className = n;
  } else if (i && o !== i)
    for (var l in i) {
      var c = !!i[l];
      (o == null || c !== !!o[l]) && e.classList.toggle(l, c);
    }
  return i;
}
function Mo(e, t = {}, n, r) {
  for (var o in n) {
    var i = n[o];
    t[o] !== i && (n[o] == null ? e.style.removeProperty(o) : e.style.setProperty(o, i, r));
  }
}
function at(e, t, n, r) {
  var o = e.__style;
  if (o !== t) {
    var i = Uu(t, r);
    i == null ? e.removeAttribute("style") : e.style.cssText = i, e.__style = t;
  } else r && (Array.isArray(r) ? (Mo(e, n?.[0], r[0]), Mo(e, n?.[1], r[1], "important")) : Mo(e, n, r));
  return r;
}
function Uo(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!uo(t))
      return $c();
    for (var r of e.options)
      r.selected = t.includes(gs(r));
    return;
  }
  for (r of e.options) {
    var o = gs(r);
    if (yu(o, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Qu(e) {
  var t = new MutationObserver(() => {
    Uo(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Ei(() => {
    t.disconnect();
  });
}
function gs(e) {
  return "__value" in e ? e.__value : e.value;
}
const Jt = /* @__PURE__ */ Symbol("class"), Lt = /* @__PURE__ */ Symbol("style"), tl = /* @__PURE__ */ Symbol("is custom element"), nl = /* @__PURE__ */ Symbol("is html");
function Ju(e, t) {
  t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function he(e, t, n, r) {
  var o = rl(e);
  o[t] !== (o[t] = n) && (t === "loading" && (e[Bc] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && ol(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function $u(e, t, n, r, o = !1, i = !1) {
  var s = rl(e), a = s[tl], l = !s[nl], c = t || {}, u = e.tagName === "OPTION";
  for (var h in t)
    h in n || (n[h] = null);
  n.class ? n.class = Nn(n.class) : (r || n[Jt]) && (n.class = null), n[Lt] && (n.style ??= null);
  var d = ol(e);
  for (const P in n) {
    let y = n[P];
    if (u && P === "value" && y == null) {
      e.value = e.__value = "", c[P] = y;
      continue;
    }
    if (P === "class") {
      var g = e.namespaceURI === "http://www.w3.org/1999/xhtml";
      Fe(e, g, y, r, t?.[Jt], n[Jt]), c[P] = y, c[Jt] = n[Jt];
      continue;
    }
    if (P === "style") {
      at(e, y, t?.[Lt], n[Lt]), c[P] = y, c[Lt] = n[Lt];
      continue;
    }
    var v = c[P];
    if (!(y === v && !(y === void 0 && e.hasAttribute(P)))) {
      c[P] = y;
      var _ = P[0] + P[1];
      if (_ !== "$$")
        if (_ === "on") {
          const T = {}, D = "$$" + P;
          let K = P.slice(2);
          var b = Tu(K);
          if (Ou(K) && (K = K.slice(0, -7), T.capture = !0), !b && v) {
            if (y != null) continue;
            e.removeEventListener(K, c[D], T), c[D] = null;
          }
          if (y != null)
            if (b)
              e[`__${K}`] = y, go([K]);
            else {
              let V = function(W) {
                c[P].call(this, W);
              };
              c[D] = Si(K, e, V, T);
            }
          else b && (e[`__${K}`] = void 0);
        } else if (P === "style")
          he(e, P, y);
        else if (P === "autofocus")
          bu(
            /** @type {HTMLElement} */
            e,
            !!y
          );
        else if (!a && (P === "__value" || P === "value" && y != null))
          e.value = e.__value = y;
        else if (P === "selected" && u)
          Ju(
            /** @type {HTMLOptionElement} */
            e,
            y
          );
        else {
          var M = P;
          l || (M = zu(M));
          var I = M === "defaultValue" || M === "defaultChecked";
          if (y == null && !a && !I)
            if (s[P] = null, M === "value" || M === "checked") {
              let T = (
                /** @type {HTMLInputElement} */
                e
              );
              const D = t === void 0;
              if (M === "value") {
                let K = T.defaultValue;
                T.removeAttribute(M), T.defaultValue = K, T.value = T.__value = D ? K : null;
              } else {
                let K = T.defaultChecked;
                T.removeAttribute(M), T.defaultChecked = K, T.checked = D ? K : !1;
              }
            } else
              e.removeAttribute(P);
          else I || d.includes(M) && (a || typeof y != "string") ? (e[M] = y, M in s && (s[M] = Pe)) : typeof y != "function" && he(e, M, y);
        }
    }
  }
  return c;
}
function ln(e, t, n = [], r = [], o = [], i, s = !1, a = !1) {
  ka(o, n, r, (l) => {
    var c = void 0, u = {}, h = e.nodeName === "SELECT", d = !1;
    if (La(() => {
      var v = t(...l.map(f)), _ = $u(
        e,
        c,
        v,
        i,
        s,
        a
      );
      d && h && "value" in v && Uo(
        /** @type {HTMLSelectElement} */
        e,
        v.value
      );
      for (let M of Object.getOwnPropertySymbols(u))
        v[M] || Te(u[M]);
      for (let M of Object.getOwnPropertySymbols(v)) {
        var b = v[M];
        M.description === Rc && (!c || b !== c[M]) && (u[M] && Te(u[M]), u[M] = Ze(() => Xu(e, () => b))), _[M] = b;
      }
      c = _;
    }), h) {
      var g = (
        /** @type {HTMLSelectElement} */
        e
      );
      xr(() => {
        Uo(
          g,
          /** @type {Record<string | symbol, any>} */
          c.value,
          !0
        ), Qu(g);
      });
    }
    d = !0;
  });
}
function rl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [tl]: e.nodeName.includes("-"),
      [nl]: e.namespaceURI === zc
    }
  );
}
var vs = /* @__PURE__ */ new Map();
function ol(e) {
  var t = e.getAttribute("is") || e.nodeName, n = vs.get(t);
  if (n) return n;
  vs.set(t, n = []);
  for (var r, o = e, i = Element.prototype; i !== o; ) {
    r = sa(o);
    for (var s in r)
      r[s].set && n.push(s);
    o = ho(o);
  }
  return n;
}
class Ai {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, n) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(n), this.#e.set(t, r), this.#o().observe(t, this.#t), () => {
      var o = this.#e.get(t);
      o.delete(n), o.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #o() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var n of t) {
          Ai.entries.set(n.target, n);
          for (var r of this.#e.get(n.target) || [])
            r(n);
        }
      }
    ));
  }
}
var ed = /* @__PURE__ */ new Ai({
  box: "border-box"
});
function ps(e, t, n) {
  var r = ed.observe(e, () => n(e[t]));
  xr(() => (We(() => n(e[t])), r));
}
function ms(e, t) {
  return e === t || e?.[Mt] === t;
}
function Qn(e = {}, t, n, r) {
  return xr(() => {
    var o, i;
    return ki(() => {
      o = i, i = [], We(() => {
        e !== n(...i) && (t(e, ...i), o && ms(n(...o), e) && t(null, ...o));
      });
    }), () => {
      It(() => {
        i && ms(n(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function td(e = !1) {
  const t = (
    /** @type {ComponentContextLegacy} */
    Ee
  ), n = t.l.u;
  if (!n) return;
  let r = () => Ja(t.s);
  if (e) {
    let o = 0, i = (
      /** @type {Record<string, any>} */
      {}
    );
    const s = /* @__PURE__ */ wr(() => {
      let a = !1;
      const l = t.s;
      for (const c in l)
        l[c] !== i[c] && (i[c] = l[c], a = !0);
      return a && o++, o;
    });
    r = () => f(s);
  }
  n.b.length && za(() => {
    ys(t, r), Fo(n.b);
  }), Je(() => {
    const o = We(() => n.m.map(Fc));
    return () => {
      for (const i of o)
        typeof i == "function" && i();
    };
  }), n.a.length && Je(() => {
    ys(t, r), Fo(n.a);
  });
}
function ys(e, t) {
  if (e.l.s)
    for (const n of e.l.s) f(n);
  t();
}
let Ar = !1;
function nd(e) {
  var t = Ar;
  try {
    return Ar = !1, [e(), Ar];
  } finally {
    Ar = t;
  }
}
const rd = {
  get(e, t) {
    if (!e.exclude.includes(t))
      return e.props[t];
  },
  set(e, t) {
    return !1;
  },
  getOwnPropertyDescriptor(e, t) {
    if (!e.exclude.includes(t) && t in e.props)
      return {
        enumerable: !0,
        configurable: !0,
        value: e.props[t]
      };
  },
  has(e, t) {
    return e.exclude.includes(t) ? !1 : t in e.props;
  },
  ownKeys(e) {
    return Reflect.ownKeys(e.props).filter((t) => !e.exclude.includes(t));
  }
};
// @__NO_SIDE_EFFECTS__
function Sn(e, t, n) {
  return new Proxy(
    { props: e, exclude: t },
    rd
  );
}
const od = {
  get(e, t) {
    let n = e.props.length;
    for (; n--; ) {
      let r = e.props[n];
      if (er(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(e, t, n) {
    let r = e.props.length;
    for (; r--; ) {
      let o = e.props[r];
      er(o) && (o = o());
      const i = en(o, t);
      if (i && i.set)
        return i.set(n), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(e, t) {
    let n = e.props.length;
    for (; n--; ) {
      let r = e.props[n];
      if (er(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const o = en(r, t);
        return o && !o.configurable && (o.configurable = !0), o;
      }
    }
  },
  has(e, t) {
    if (t === Mt || t === da) return !1;
    for (let n of e.props)
      if (er(n) && (n = n()), n != null && t in n) return !0;
    return !1;
  },
  ownKeys(e) {
    const t = [];
    for (let n of e.props)
      if (er(n) && (n = n()), !!n) {
        for (const r in n)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(n))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function An(...e) {
  return new Proxy({ props: e }, od);
}
function ee(e, t, n, r) {
  var o = !Un || (n & Pc) !== 0, i = (n & Ac) !== 0, s = (n & Tc) !== 0, a = (
    /** @type {V} */
    r
  ), l = !0, c = () => (l && (l = !1, a = s ? We(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), a), u;
  if (i) {
    var h = Mt in e || da in e;
    u = en(e, t)?.set ?? (h && t in e ? (P) => e[t] = P : void 0);
  }
  var d, g = !1;
  i ? [d, g] = nd(() => (
    /** @type {V} */
    e[t]
  )) : d = /** @type {V} */
  e[t], d === void 0 && r !== void 0 && (d = c(), u && (o && Gc(), u(d)));
  var v;
  if (o ? v = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? c() : (l = !0, P);
  } : v = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P !== void 0 && (a = /** @type {V} */
    void 0), P === void 0 ? a : P;
  }, o && (n & Oc) === 0)
    return v;
  if (u) {
    var _ = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, y) {
        return arguments.length > 0 ? ((!o || !y || _ || g) && u(y ? v() : P), P) : v();
      })
    );
  }
  var b = !1, M = ((n & Ic) !== 0 ? wr : _i)(() => (b = !1, v()));
  i && f(M);
  var I = (
    /** @type {Effect} */
    _e
  );
  return (
    /** @type {() => V} */
    (function(P, y) {
      if (arguments.length > 0) {
        const T = y ? f(M) : o && i ? Ct(P) : P;
        return G(M, T), b = !0, a !== void 0 && (a = T), P;
      }
      return sn && b || (I.f & Bt) !== 0 ? M.v : f(M);
    })
  );
}
var id = { value: () => {
} };
function po() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new jr(n);
}
function jr(e) {
  this._ = e;
}
function sd(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
jr.prototype = po.prototype = {
  constructor: jr,
  on: function(e, t) {
    var n = this._, r = sd(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = ad(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = _s(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = _s(n[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new jr(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var n = new Array(o), r = 0, o, i; r < o; ++r) n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (i = this._[e], r = 0, o = i.length; r < o; ++r) i[r].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var r = this._[e], o = 0, i = r.length; o < i; ++o) r[o].value.apply(t, n);
  }
};
function ad(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function _s(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = id, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Qo = "http://www.w3.org/1999/xhtml";
const ws = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Qo,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function mo(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ws.hasOwnProperty(t) ? { space: ws[t], local: e } : e;
}
function ld(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Qo && t.documentElement.namespaceURI === Qo ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function cd(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function il(e) {
  var t = mo(e);
  return (t.local ? cd : ld)(t);
}
function ud() {
}
function Ti(e) {
  return e == null ? ud : function() {
    return this.querySelector(e);
  };
}
function dd(e) {
  typeof e != "function" && (e = Ti(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new $e(r, this._parents);
}
function fd(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function hd() {
  return [];
}
function sl(e) {
  return e == null ? hd : function() {
    return this.querySelectorAll(e);
  };
}
function gd(e) {
  return function() {
    return fd(e.apply(this, arguments));
  };
}
function vd(e) {
  typeof e == "function" ? e = gd(e) : e = sl(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new $e(r, o);
}
function al(e) {
  return function() {
    return this.matches(e);
  };
}
function ll(e) {
  return function(t) {
    return t.matches(e);
  };
}
var pd = Array.prototype.find;
function md(e) {
  return function() {
    return pd.call(this.children, e);
  };
}
function yd() {
  return this.firstElementChild;
}
function _d(e) {
  return this.select(e == null ? yd : md(typeof e == "function" ? e : ll(e)));
}
var wd = Array.prototype.filter;
function bd() {
  return Array.from(this.children);
}
function xd(e) {
  return function() {
    return wd.call(this.children, e);
  };
}
function Ed(e) {
  return this.selectAll(e == null ? bd : xd(typeof e == "function" ? e : ll(e)));
}
function kd(e) {
  typeof e != "function" && (e = al(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new $e(r, this._parents);
}
function cl(e) {
  return new Array(e.length);
}
function Nd() {
  return new $e(this._enter || this._groups.map(cl), this._parents);
}
function Ur(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ur.prototype = {
  constructor: Ur,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function Sd(e) {
  return function() {
    return e;
  };
}
function Cd(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new Ur(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function Md(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, h = i.length, d = new Array(u), g;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (d[a] = g = s.call(l, l.__data__, a, t) + "", c.has(g) ? o[a] = l : c.set(g, l));
  for (a = 0; a < h; ++a)
    g = s.call(e, i[a], a, i) + "", (l = c.get(g)) ? (r[a] = l, l.__data__ = i[a], c.delete(g)) : n[a] = new Ur(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(d[a]) === l && (o[a] = l);
}
function Id(e) {
  return e.__data__;
}
function Pd(e, t) {
  if (!arguments.length) return Array.from(this, Id);
  var n = t ? Md : Cd, r = this._parents, o = this._groups;
  typeof e != "function" && (e = Sd(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], h = o[c], d = h.length, g = Od(e.call(u, u && u.__data__, c, r)), v = g.length, _ = a[c] = new Array(v), b = s[c] = new Array(v), M = l[c] = new Array(d);
    n(u, h, _, b, M, g, t);
    for (var I = 0, P = 0, y, T; I < v; ++I)
      if (y = _[I]) {
        for (I >= P && (P = I + 1); !(T = b[P]) && ++P < v; ) ;
        y._next = T || null;
      }
  }
  return s = new $e(s, r), s._enter = a, s._exit = l, s;
}
function Od(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Ad() {
  return new $e(this._exit || this._groups.map(cl), this._parents);
}
function Td(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function Dd(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], h = c.length, d = a[l] = new Array(h), g, v = 0; v < h; ++v)
      (g = c[v] || u[v]) && (d[v] = g);
  for (; l < o; ++l)
    a[l] = n[l];
  return new $e(a, this._parents);
}
function zd() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function Rd(e) {
  e || (e = Ld);
  function t(h, d) {
    return h && d ? e(h.__data__, d.__data__) : !h - !d;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new $e(o, this._parents).order();
}
function Ld(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Hd() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Vd() {
  return Array.from(this);
}
function Fd() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function Bd() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function jd() {
  return !this.node();
}
function Kd(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function Yd(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Zd(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Wd(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Xd(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Gd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function qd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Ud(e, t) {
  var n = mo(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Zd : Yd : typeof t == "function" ? n.local ? qd : Gd : n.local ? Xd : Wd)(n, t));
}
function ul(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Qd(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Jd(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function $d(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function ef(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Qd : typeof t == "function" ? $d : Jd)(e, t, n ?? "")) : Kn(this.node(), e);
}
function Kn(e, t) {
  return e.style.getPropertyValue(t) || ul(e).getComputedStyle(e, null).getPropertyValue(t);
}
function tf(e) {
  return function() {
    delete this[e];
  };
}
function nf(e, t) {
  return function() {
    this[e] = t;
  };
}
function rf(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function of(e, t) {
  return arguments.length > 1 ? this.each((t == null ? tf : typeof t == "function" ? rf : nf)(e, t)) : this.node()[e];
}
function dl(e) {
  return e.trim().split(/^|\s+/);
}
function Di(e) {
  return e.classList || new fl(e);
}
function fl(e) {
  this._node = e, this._names = dl(e.getAttribute("class") || "");
}
fl.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function hl(e, t) {
  for (var n = Di(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function gl(e, t) {
  for (var n = Di(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function sf(e) {
  return function() {
    hl(this, e);
  };
}
function af(e) {
  return function() {
    gl(this, e);
  };
}
function lf(e, t) {
  return function() {
    (t.apply(this, arguments) ? hl : gl)(this, e);
  };
}
function cf(e, t) {
  var n = dl(e + "");
  if (arguments.length < 2) {
    for (var r = Di(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? lf : t ? sf : af)(n, t));
}
function uf() {
  this.textContent = "";
}
function df(e) {
  return function() {
    this.textContent = e;
  };
}
function ff(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function hf(e) {
  return arguments.length ? this.each(e == null ? uf : (typeof e == "function" ? ff : df)(e)) : this.node().textContent;
}
function gf() {
  this.innerHTML = "";
}
function vf(e) {
  return function() {
    this.innerHTML = e;
  };
}
function pf(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function mf(e) {
  return arguments.length ? this.each(e == null ? gf : (typeof e == "function" ? pf : vf)(e)) : this.node().innerHTML;
}
function yf() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function _f() {
  return this.each(yf);
}
function wf() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function bf() {
  return this.each(wf);
}
function xf(e) {
  var t = typeof e == "function" ? e : il(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Ef() {
  return null;
}
function kf(e, t) {
  var n = typeof e == "function" ? e : il(e), r = t == null ? Ef : typeof t == "function" ? t : Ti(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function Nf() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Sf() {
  return this.each(Nf);
}
function Cf() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Mf() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function If(e) {
  return this.select(e ? Mf : Cf);
}
function Pf(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Of(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Af(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function Tf(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function Df(e, t, n) {
  return function() {
    var r = this.__on, o, i = Of(t);
    if (r) {
      for (var s = 0, a = r.length; s < a; ++s)
        if ((o = r[s]).type === e.type && o.name === e.name) {
          this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = i, o.options = n), o.value = t;
          return;
        }
    }
    this.addEventListener(e.type, i, n), o = { type: e.type, name: e.name, value: t, listener: i, options: n }, r ? r.push(o) : this.__on = [o];
  };
}
function zf(e, t, n) {
  var r = Af(e + ""), o, i = r.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, c = a.length, u; l < c; ++l)
        for (o = 0, u = a[l]; o < i; ++o)
          if ((s = r[o]).type === u.type && s.name === u.name)
            return u.value;
    }
    return;
  }
  for (a = t ? Df : Tf, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function vl(e, t, n) {
  var r = ul(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function Rf(e, t) {
  return function() {
    return vl(this, e, t);
  };
}
function Lf(e, t) {
  return function() {
    return vl(this, e, t.apply(this, arguments));
  };
}
function Hf(e, t) {
  return this.each((typeof t == "function" ? Lf : Rf)(e, t));
}
function* Vf() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var pl = [null];
function $e(e, t) {
  this._groups = e, this._parents = t;
}
function Nr() {
  return new $e([[document.documentElement]], pl);
}
function Ff() {
  return this;
}
$e.prototype = Nr.prototype = {
  constructor: $e,
  select: dd,
  selectAll: vd,
  selectChild: _d,
  selectChildren: Ed,
  filter: kd,
  data: Pd,
  enter: Nd,
  exit: Ad,
  join: Td,
  merge: Dd,
  selection: Ff,
  order: zd,
  sort: Rd,
  call: Hd,
  nodes: Vd,
  node: Fd,
  size: Bd,
  empty: jd,
  each: Kd,
  attr: Ud,
  style: ef,
  property: of,
  classed: cf,
  text: hf,
  html: mf,
  raise: _f,
  lower: bf,
  append: xf,
  insert: kf,
  remove: Sf,
  clone: If,
  datum: Pf,
  on: zf,
  dispatch: Hf,
  [Symbol.iterator]: Vf
};
function ht(e) {
  return typeof e == "string" ? new $e([[document.querySelector(e)]], [document.documentElement]) : new $e([[e]], pl);
}
function Bf(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function kt(e, t) {
  if (e = Bf(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (t.getBoundingClientRect) {
      var o = t.getBoundingClientRect();
      return [e.clientX - o.left - t.clientLeft, e.clientY - o.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const jf = { passive: !1 }, dr = { capture: !0, passive: !1 };
function Io(e) {
  e.stopImmediatePropagation();
}
function Rn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function ml(e) {
  var t = e.document.documentElement, n = ht(e).on("dragstart.drag", Rn, dr);
  "onselectstart" in t ? n.on("selectstart.drag", Rn, dr) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function yl(e, t) {
  var n = e.document.documentElement, r = ht(e).on("dragstart.drag", null);
  t && (r.on("click.drag", Rn, dr), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Tr = (e) => () => e;
function Jo(e, {
  sourceEvent: t,
  subject: n,
  target: r,
  identifier: o,
  active: i,
  x: s,
  y: a,
  dx: l,
  dy: c,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: o, enumerable: !0, configurable: !0 },
    active: { value: i, enumerable: !0, configurable: !0 },
    x: { value: s, enumerable: !0, configurable: !0 },
    y: { value: a, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
Jo.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function Kf(e) {
  return !e.ctrlKey && !e.button;
}
function Yf() {
  return this.parentNode;
}
function Zf(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Wf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Xf() {
  var e = Kf, t = Yf, n = Zf, r = Wf, o = {}, i = po("start", "drag", "end"), s = 0, a, l, c, u, h = 0;
  function d(y) {
    y.on("mousedown.drag", g).filter(r).on("touchstart.drag", b).on("touchmove.drag", M, jf).on("touchend.drag touchcancel.drag", I).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function g(y, T) {
    if (!(u || !e.call(this, y, T))) {
      var D = P(this, t.call(this, y, T), y, T, "mouse");
      D && (ht(y.view).on("mousemove.drag", v, dr).on("mouseup.drag", _, dr), ml(y.view), Io(y), c = !1, a = y.clientX, l = y.clientY, D("start", y));
    }
  }
  function v(y) {
    if (Rn(y), !c) {
      var T = y.clientX - a, D = y.clientY - l;
      c = T * T + D * D > h;
    }
    o.mouse("drag", y);
  }
  function _(y) {
    ht(y.view).on("mousemove.drag mouseup.drag", null), yl(y.view, c), Rn(y), o.mouse("end", y);
  }
  function b(y, T) {
    if (e.call(this, y, T)) {
      var D = y.changedTouches, K = t.call(this, y, T), V = D.length, W, H;
      for (W = 0; W < V; ++W)
        (H = P(this, K, y, T, D[W].identifier, D[W])) && (Io(y), H("start", y, D[W]));
    }
  }
  function M(y) {
    var T = y.changedTouches, D = T.length, K, V;
    for (K = 0; K < D; ++K)
      (V = o[T[K].identifier]) && (Rn(y), V("drag", y, T[K]));
  }
  function I(y) {
    var T = y.changedTouches, D = T.length, K, V;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), K = 0; K < D; ++K)
      (V = o[T[K].identifier]) && (Io(y), V("end", y, T[K]));
  }
  function P(y, T, D, K, V, W) {
    var H = i.copy(), N = kt(W || D, T), x, E, p;
    if ((p = n.call(y, new Jo("beforestart", {
      sourceEvent: D,
      target: d,
      identifier: V,
      active: s,
      x: N[0],
      y: N[1],
      dx: 0,
      dy: 0,
      dispatch: H
    }), K)) != null)
      return x = p.x - N[0] || 0, E = p.y - N[1] || 0, function S(m, C, z) {
        var R = N, F;
        switch (m) {
          case "start":
            o[V] = S, F = s++;
            break;
          case "end":
            delete o[V], --s;
          // falls through
          case "drag":
            N = kt(z || C, T), F = s;
            break;
        }
        H.call(
          m,
          y,
          new Jo(m, {
            sourceEvent: C,
            subject: p,
            target: d,
            identifier: V,
            active: F,
            x: N[0] + x,
            y: N[1] + E,
            dx: N[0] - R[0],
            dy: N[1] - R[1],
            dispatch: H
          }),
          K
        );
      };
  }
  return d.filter = function(y) {
    return arguments.length ? (e = typeof y == "function" ? y : Tr(!!y), d) : e;
  }, d.container = function(y) {
    return arguments.length ? (t = typeof y == "function" ? y : Tr(y), d) : t;
  }, d.subject = function(y) {
    return arguments.length ? (n = typeof y == "function" ? y : Tr(y), d) : n;
  }, d.touchable = function(y) {
    return arguments.length ? (r = typeof y == "function" ? y : Tr(!!y), d) : r;
  }, d.on = function() {
    var y = i.on.apply(i, arguments);
    return y === i ? d : y;
  }, d.clickDistance = function(y) {
    return arguments.length ? (h = (y = +y) * y, d) : Math.sqrt(h);
  }, d;
}
function zi(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function _l(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function Sr() {
}
var fr = 0.7, Qr = 1 / fr, Ln = "\\s*([+-]?\\d+)\\s*", hr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Pt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Gf = /^#([0-9a-f]{3,8})$/, qf = new RegExp(`^rgb\\(${Ln},${Ln},${Ln}\\)$`), Uf = new RegExp(`^rgb\\(${Pt},${Pt},${Pt}\\)$`), Qf = new RegExp(`^rgba\\(${Ln},${Ln},${Ln},${hr}\\)$`), Jf = new RegExp(`^rgba\\(${Pt},${Pt},${Pt},${hr}\\)$`), $f = new RegExp(`^hsl\\(${hr},${Pt},${Pt}\\)$`), eh = new RegExp(`^hsla\\(${hr},${Pt},${Pt},${hr}\\)$`), bs = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
zi(Sr, _n, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: xs,
  // Deprecated! Use color.formatHex.
  formatHex: xs,
  formatHex8: th,
  formatHsl: nh,
  formatRgb: Es,
  toString: Es
});
function xs() {
  return this.rgb().formatHex();
}
function th() {
  return this.rgb().formatHex8();
}
function nh() {
  return wl(this).formatHsl();
}
function Es() {
  return this.rgb().formatRgb();
}
function _n(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Gf.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? ks(t) : n === 3 ? new Xe(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Dr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Dr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = qf.exec(e)) ? new Xe(t[1], t[2], t[3], 1) : (t = Uf.exec(e)) ? new Xe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Qf.exec(e)) ? Dr(t[1], t[2], t[3], t[4]) : (t = Jf.exec(e)) ? Dr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = $f.exec(e)) ? Cs(t[1], t[2] / 100, t[3] / 100, 1) : (t = eh.exec(e)) ? Cs(t[1], t[2] / 100, t[3] / 100, t[4]) : bs.hasOwnProperty(e) ? ks(bs[e]) : e === "transparent" ? new Xe(NaN, NaN, NaN, 0) : null;
}
function ks(e) {
  return new Xe(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Dr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new Xe(e, t, n, r);
}
function rh(e) {
  return e instanceof Sr || (e = _n(e)), e ? (e = e.rgb(), new Xe(e.r, e.g, e.b, e.opacity)) : new Xe();
}
function $o(e, t, n, r) {
  return arguments.length === 1 ? rh(e) : new Xe(e, t, n, r ?? 1);
}
function Xe(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
zi(Xe, $o, _l(Sr, {
  brighter(e) {
    return e = e == null ? Qr : Math.pow(Qr, e), new Xe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? fr : Math.pow(fr, e), new Xe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Xe(vn(this.r), vn(this.g), vn(this.b), Jr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ns,
  // Deprecated! Use color.formatHex.
  formatHex: Ns,
  formatHex8: oh,
  formatRgb: Ss,
  toString: Ss
}));
function Ns() {
  return `#${fn(this.r)}${fn(this.g)}${fn(this.b)}`;
}
function oh() {
  return `#${fn(this.r)}${fn(this.g)}${fn(this.b)}${fn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ss() {
  const e = Jr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${vn(this.r)}, ${vn(this.g)}, ${vn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Jr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function vn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function fn(e) {
  return e = vn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Cs(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new gt(e, t, n, r);
}
function wl(e) {
  if (e instanceof gt) return new gt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Sr || (e = _n(e)), !e) return new gt();
  if (e instanceof gt) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new gt(s, a, l, e.opacity);
}
function ih(e, t, n, r) {
  return arguments.length === 1 ? wl(e) : new gt(e, t, n, r ?? 1);
}
function gt(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
zi(gt, ih, _l(Sr, {
  brighter(e) {
    return e = e == null ? Qr : Math.pow(Qr, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? fr : Math.pow(fr, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new Xe(
      Po(e >= 240 ? e - 240 : e + 120, o, r),
      Po(e, o, r),
      Po(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new gt(Ms(this.h), zr(this.s), zr(this.l), Jr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Jr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ms(this.h)}, ${zr(this.s) * 100}%, ${zr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ms(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function zr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Po(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Ri = (e) => () => e;
function sh(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function ah(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function lh(e) {
  return (e = +e) == 1 ? bl : function(t, n) {
    return n - t ? ah(t, n, e) : Ri(isNaN(t) ? n : t);
  };
}
function bl(e, t) {
  var n = t - e;
  return n ? sh(e, n) : Ri(isNaN(e) ? t : e);
}
const $r = (function e(t) {
  var n = lh(t);
  function r(o, i) {
    var s = n((o = $o(o)).r, (i = $o(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = bl(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function ch(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o) r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function uh(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function dh(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s) o[s] = cr(e[s], t[s]);
  for (; s < n; ++s) i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = o[s](a);
    return i;
  };
}
function fh(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(r) {
    return n.setTime(e * (1 - r) + t * r), n;
  };
}
function Nt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function hh(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = cr(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n) r[o] = n[o](i);
    return r;
  };
}
var ei = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Oo = new RegExp(ei.source, "g");
function gh(e) {
  return function() {
    return e;
  };
}
function vh(e) {
  return function(t) {
    return e(t) + "";
  };
}
function xl(e, t) {
  var n = ei.lastIndex = Oo.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = ei.exec(e)) && (o = Oo.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: Nt(r, o) })), n = Oo.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? vh(l[0].x) : gh(t) : (t = l.length, function(c) {
    for (var u = 0, h; u < t; ++u) a[(h = l[u]).i] = h.x(c);
    return a.join("");
  });
}
function cr(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Ri(t) : (n === "number" ? Nt : n === "string" ? (r = _n(t)) ? (t = r, $r) : xl : t instanceof _n ? $r : t instanceof Date ? fh : uh(t) ? ch : Array.isArray(t) ? dh : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? hh : Nt)(e, t);
}
var Is = 180 / Math.PI, ti = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function El(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * Is,
    skewX: Math.atan(l) * Is,
    scaleX: s,
    scaleY: a
  };
}
var Rr;
function ph(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ti : El(t.a, t.b, t.c, t.d, t.e, t.f);
}
function mh(e) {
  return e == null || (Rr || (Rr = document.createElementNS("http://www.w3.org/2000/svg", "g")), Rr.setAttribute("transform", e), !(e = Rr.transform.baseVal.consolidate())) ? ti : (e = e.matrix, El(e.a, e.b, e.c, e.d, e.e, e.f));
}
function kl(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, h, d, g, v) {
    if (c !== h || u !== d) {
      var _ = g.push("translate(", null, t, null, n);
      v.push({ i: _ - 4, x: Nt(c, h) }, { i: _ - 2, x: Nt(u, d) });
    } else (h || d) && g.push("translate(" + h + t + d + n);
  }
  function s(c, u, h, d) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), d.push({ i: h.push(o(h) + "rotate(", null, r) - 2, x: Nt(c, u) })) : u && h.push(o(h) + "rotate(" + u + r);
  }
  function a(c, u, h, d) {
    c !== u ? d.push({ i: h.push(o(h) + "skewX(", null, r) - 2, x: Nt(c, u) }) : u && h.push(o(h) + "skewX(" + u + r);
  }
  function l(c, u, h, d, g, v) {
    if (c !== h || u !== d) {
      var _ = g.push(o(g) + "scale(", null, ",", null, ")");
      v.push({ i: _ - 4, x: Nt(c, h) }, { i: _ - 2, x: Nt(u, d) });
    } else (h !== 1 || d !== 1) && g.push(o(g) + "scale(" + h + "," + d + ")");
  }
  return function(c, u) {
    var h = [], d = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, h, d), s(c.rotate, u.rotate, h, d), a(c.skewX, u.skewX, h, d), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, h, d), c = u = null, function(g) {
      for (var v = -1, _ = d.length, b; ++v < _; ) h[(b = d[v]).i] = b.x(g);
      return h.join("");
    };
  };
}
var yh = kl(ph, "px, ", "px)", "deg)"), _h = kl(mh, ", ", ")", ")"), wh = 1e-12;
function Ps(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function bh(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function xh(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Kr = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], h = s[1], d = s[2], g = u - a, v = h - l, _ = g * g + v * v, b, M;
    if (_ < wh)
      M = Math.log(d / c) / t, b = function(K) {
        return [
          a + K * g,
          l + K * v,
          c * Math.exp(t * K * M)
        ];
      };
    else {
      var I = Math.sqrt(_), P = (d * d - c * c + r * _) / (2 * c * n * I), y = (d * d - c * c - r * _) / (2 * d * n * I), T = Math.log(Math.sqrt(P * P + 1) - P), D = Math.log(Math.sqrt(y * y + 1) - y);
      M = (D - T) / t, b = function(K) {
        var V = K * M, W = Ps(T), H = c / (n * I) * (W * xh(t * V + T) - bh(T));
        return [
          a + H * g,
          l + H * v,
          c * W / Ps(t * V + T)
        ];
      };
    }
    return b.duration = M * 1e3 * t / Math.SQRT2, b;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Yn = 0, sr = 0, nr = 0, Nl = 1e3, eo, ar, to = 0, wn = 0, yo = 0, gr = typeof performance == "object" && performance.now ? performance : Date, Sl = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Li() {
  return wn || (Sl(Eh), wn = gr.now() + yo);
}
function Eh() {
  wn = 0;
}
function no() {
  this._call = this._time = this._next = null;
}
no.prototype = Cl.prototype = {
  constructor: no,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Li() : +n) + (t == null ? 0 : +t), !this._next && ar !== this && (ar ? ar._next = this : eo = this, ar = this), this._call = e, this._time = n, ni();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ni());
  }
};
function Cl(e, t, n) {
  var r = new no();
  return r.restart(e, t, n), r;
}
function kh() {
  Li(), ++Yn;
  for (var e = eo, t; e; )
    (t = wn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Yn;
}
function Os() {
  wn = (to = gr.now()) + yo, Yn = sr = 0;
  try {
    kh();
  } finally {
    Yn = 0, Sh(), wn = 0;
  }
}
function Nh() {
  var e = gr.now(), t = e - to;
  t > Nl && (yo -= t, to = e);
}
function Sh() {
  for (var e, t = eo, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : eo = n);
  ar = e, ni(r);
}
function ni(e) {
  if (!Yn) {
    sr && (sr = clearTimeout(sr));
    var t = e - wn;
    t > 24 ? (e < 1 / 0 && (sr = setTimeout(Os, e - gr.now() - yo)), nr && (nr = clearInterval(nr))) : (nr || (to = gr.now(), nr = setInterval(Nh, Nl)), Yn = 1, Sl(Os));
  }
}
function As(e, t, n) {
  var r = new no();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var Ch = po("start", "end", "cancel", "interrupt"), Mh = [], Ml = 0, Ts = 1, ri = 2, Yr = 3, Ds = 4, oi = 5, Zr = 6;
function _o(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Ih(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: Ch,
    tween: Mh,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Ml
  });
}
function Hi(e, t) {
  var n = bt(e, t);
  if (n.state > Ml) throw new Error("too late; already scheduled");
  return n;
}
function Tt(e, t) {
  var n = bt(e, t);
  if (n.state > Yr) throw new Error("too late; already running");
  return n;
}
function bt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Ih(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = Cl(i, 0, n.time);
  function i(c) {
    n.state = Ts, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, h, d, g;
    if (n.state !== Ts) return l();
    for (u in r)
      if (g = r[u], g.name === n.name) {
        if (g.state === Yr) return As(s);
        g.state === Ds ? (g.state = Zr, g.timer.stop(), g.on.call("interrupt", e, e.__data__, g.index, g.group), delete r[u]) : +u < t && (g.state = Zr, g.timer.stop(), g.on.call("cancel", e, e.__data__, g.index, g.group), delete r[u]);
      }
    if (As(function() {
      n.state === Yr && (n.state = Ds, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ri, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ri) {
      for (n.state = Yr, o = new Array(d = n.tween.length), u = 0, h = -1; u < d; ++u)
        (g = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++h] = g);
      o.length = h + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = oi, 1), h = -1, d = o.length; ++h < d; )
      o[h].call(e, u);
    n.state === oi && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Zr, n.timer.stop(), delete r[t];
    for (var c in r) return;
    delete e.__transition;
  }
}
function Wr(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > ri && r.state < oi, r.state = Zr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function Ph(e) {
  return this.each(function() {
    Wr(this, e);
  });
}
function Oh(e, t) {
  var n, r;
  return function() {
    var o = Tt(this, e), i = o.tween;
    if (i !== n) {
      r = n = i;
      for (var s = 0, a = r.length; s < a; ++s)
        if (r[s].name === t) {
          r = r.slice(), r.splice(s, 1);
          break;
        }
    }
    o.tween = r;
  };
}
function Ah(e, t, n) {
  var r, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var i = Tt(this, e), s = i.tween;
    if (s !== r) {
      o = (r = s).slice();
      for (var a = { name: t, value: n }, l = 0, c = o.length; l < c; ++l)
        if (o[l].name === t) {
          o[l] = a;
          break;
        }
      l === c && o.push(a);
    }
    i.tween = o;
  };
}
function Th(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = bt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Oh : Ah)(n, e, t));
}
function Vi(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Tt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return bt(o, r).value[t];
  };
}
function Il(e, t) {
  var n;
  return (typeof t == "number" ? Nt : t instanceof _n ? $r : (n = _n(t)) ? (t = n, $r) : xl)(e, t);
}
function Dh(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function zh(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Rh(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Lh(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Hh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function Vh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function Fh(e, t) {
  var n = mo(e), r = n === "transform" ? _h : Il;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Vh : Hh)(n, r, Vi(this, "attr." + e, t)) : t == null ? (n.local ? zh : Dh)(n) : (n.local ? Lh : Rh)(n, r, t));
}
function Bh(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function jh(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Kh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && jh(e, i)), n;
  }
  return o._value = t, o;
}
function Yh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && Bh(e, i)), n;
  }
  return o._value = t, o;
}
function Zh(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = mo(e);
  return this.tween(n, (r.local ? Kh : Yh)(r, t));
}
function Wh(e, t) {
  return function() {
    Hi(this, e).delay = +t.apply(this, arguments);
  };
}
function Xh(e, t) {
  return t = +t, function() {
    Hi(this, e).delay = t;
  };
}
function Gh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Wh : Xh)(t, e)) : bt(this.node(), t).delay;
}
function qh(e, t) {
  return function() {
    Tt(this, e).duration = +t.apply(this, arguments);
  };
}
function Uh(e, t) {
  return t = +t, function() {
    Tt(this, e).duration = t;
  };
}
function Qh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? qh : Uh)(t, e)) : bt(this.node(), t).duration;
}
function Jh(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Tt(this, e).ease = t;
  };
}
function $h(e) {
  var t = this._id;
  return arguments.length ? this.each(Jh(t, e)) : bt(this.node(), t).ease;
}
function eg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Tt(this, e).ease = n;
  };
}
function tg(e) {
  if (typeof e != "function") throw new Error();
  return this.each(eg(this._id, e));
}
function ng(e) {
  typeof e != "function" && (e = al(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new Yt(r, this._parents, this._name, this._id);
}
function rg(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, h = s[a] = new Array(u), d, g = 0; g < u; ++g)
      (d = l[g] || c[g]) && (h[g] = d);
  for (; a < r; ++a)
    s[a] = t[a];
  return new Yt(s, this._parents, this._name, this._id);
}
function og(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function ig(e, t, n) {
  var r, o, i = og(t) ? Hi : Tt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function sg(e, t) {
  var n = this._id;
  return arguments.length < 2 ? bt(this.node(), n).on.on(e) : this.each(ig(n, e, t));
}
function ag(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function lg() {
  return this.on("end.remove", ag(this._id));
}
function cg(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ti(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, h, d = 0; d < l; ++d)
      (u = a[d]) && (h = e.call(u, u.__data__, d, a)) && ("__data__" in u && (h.__data__ = u.__data__), c[d] = h, _o(c[d], t, n, d, c, bt(u, n)));
  return new Yt(i, this._parents, t, n);
}
function ug(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = sl(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, h = 0; h < c; ++h)
      if (u = l[h]) {
        for (var d = e.call(u, u.__data__, h, l), g, v = bt(u, n), _ = 0, b = d.length; _ < b; ++_)
          (g = d[_]) && _o(g, t, n, _, d, v);
        i.push(d), s.push(u);
      }
  return new Yt(i, s, t, n);
}
var dg = Nr.prototype.constructor;
function fg() {
  return new dg(this._groups, this._parents);
}
function hg(e, t) {
  var n, r, o;
  return function() {
    var i = Kn(this, e), s = (this.style.removeProperty(e), Kn(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Pl(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function gg(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = Kn(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function vg(e, t, n) {
  var r, o, i;
  return function() {
    var s = Kn(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Kn(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function pg(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = Tt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Pl(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function mg(e, t, n) {
  var r = (e += "") == "transform" ? yh : Il;
  return t == null ? this.styleTween(e, hg(e, r)).on("end.style." + e, Pl(e)) : typeof t == "function" ? this.styleTween(e, vg(e, r, Vi(this, "style." + e, t))).each(pg(this._id, e)) : this.styleTween(e, gg(e, r, t), n).on("end.style." + e, null);
}
function yg(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function _g(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && yg(e, s, n)), r;
  }
  return i._value = t, i;
}
function wg(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, _g(e, t, n ?? ""));
}
function bg(e) {
  return function() {
    this.textContent = e;
  };
}
function xg(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Eg(e) {
  return this.tween("text", typeof e == "function" ? xg(Vi(this, "text", e)) : bg(e == null ? "" : e + ""));
}
function kg(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Ng(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && kg(o)), t;
  }
  return r._value = e, r;
}
function Sg(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Ng(e));
}
function Cg() {
  for (var e = this._name, t = this._id, n = Ol(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = bt(l, t);
        _o(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Yt(r, this._parents, e, n);
}
function Mg() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = Tt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var Ig = 0;
function Yt(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Ol() {
  return ++Ig;
}
var zt = Nr.prototype;
Yt.prototype = {
  constructor: Yt,
  select: cg,
  selectAll: ug,
  selectChild: zt.selectChild,
  selectChildren: zt.selectChildren,
  filter: ng,
  merge: rg,
  selection: fg,
  transition: Cg,
  call: zt.call,
  nodes: zt.nodes,
  node: zt.node,
  size: zt.size,
  empty: zt.empty,
  each: zt.each,
  on: sg,
  attr: Fh,
  attrTween: Zh,
  style: mg,
  styleTween: wg,
  text: Eg,
  textTween: Sg,
  remove: lg,
  tween: Th,
  delay: Gh,
  duration: Qh,
  ease: $h,
  easeVarying: tg,
  end: Mg,
  [Symbol.iterator]: zt[Symbol.iterator]
};
function Pg(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Og = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Pg
};
function Ag(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Tg(e) {
  var t, n;
  e instanceof Yt ? (t = e._id, e = e._name) : (t = Ol(), (n = Og).time = Li(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && _o(l, e, t, c, s, n || Ag(l, t));
  return new Yt(r, this._parents, e, t);
}
Nr.prototype.interrupt = Ph;
Nr.prototype.transition = Tg;
const Lr = (e) => () => e;
function Dg(e, {
  sourceEvent: t,
  target: n,
  transform: r,
  dispatch: o
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: r, enumerable: !0, configurable: !0 },
    _: { value: o }
  });
}
function Vt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Vt.prototype = {
  constructor: Vt,
  scale: function(e) {
    return e === 1 ? this : new Vt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Vt(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var wo = new Vt(1, 0, 0);
Al.prototype = Vt.prototype;
function Al(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return wo;
  return e.__zoom;
}
function Ao(e) {
  e.stopImmediatePropagation();
}
function rr(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function zg(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Rg() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function zs() {
  return this.__zoom || wo;
}
function Lg(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Hg() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Vg(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function Fg() {
  var e = zg, t = Rg, n = Vg, r = Lg, o = Hg, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Kr, c = po("start", "zoom", "end"), u, h, d, g = 500, v = 150, _ = 0, b = 10;
  function M(p) {
    p.property("__zoom", zs).on("wheel.zoom", V, { passive: !1 }).on("mousedown.zoom", W).on("dblclick.zoom", H).filter(o).on("touchstart.zoom", N).on("touchmove.zoom", x).on("touchend.zoom touchcancel.zoom", E).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  M.transform = function(p, S, m, C) {
    var z = p.selection ? p.selection() : p;
    z.property("__zoom", zs), p !== z ? T(p, S, m, C) : z.interrupt().each(function() {
      D(this, arguments).event(C).start().zoom(null, typeof S == "function" ? S.apply(this, arguments) : S).end();
    });
  }, M.scaleBy = function(p, S, m, C) {
    M.scaleTo(p, function() {
      var z = this.__zoom.k, R = typeof S == "function" ? S.apply(this, arguments) : S;
      return z * R;
    }, m, C);
  }, M.scaleTo = function(p, S, m, C) {
    M.transform(p, function() {
      var z = t.apply(this, arguments), R = this.__zoom, F = m == null ? y(z) : typeof m == "function" ? m.apply(this, arguments) : m, B = R.invert(F), Y = typeof S == "function" ? S.apply(this, arguments) : S;
      return n(P(I(R, Y), F, B), z, s);
    }, m, C);
  }, M.translateBy = function(p, S, m, C) {
    M.transform(p, function() {
      return n(this.__zoom.translate(
        typeof S == "function" ? S.apply(this, arguments) : S,
        typeof m == "function" ? m.apply(this, arguments) : m
      ), t.apply(this, arguments), s);
    }, null, C);
  }, M.translateTo = function(p, S, m, C, z) {
    M.transform(p, function() {
      var R = t.apply(this, arguments), F = this.__zoom, B = C == null ? y(R) : typeof C == "function" ? C.apply(this, arguments) : C;
      return n(wo.translate(B[0], B[1]).scale(F.k).translate(
        typeof S == "function" ? -S.apply(this, arguments) : -S,
        typeof m == "function" ? -m.apply(this, arguments) : -m
      ), R, s);
    }, C, z);
  };
  function I(p, S) {
    return S = Math.max(i[0], Math.min(i[1], S)), S === p.k ? p : new Vt(S, p.x, p.y);
  }
  function P(p, S, m) {
    var C = S[0] - m[0] * p.k, z = S[1] - m[1] * p.k;
    return C === p.x && z === p.y ? p : new Vt(p.k, C, z);
  }
  function y(p) {
    return [(+p[0][0] + +p[1][0]) / 2, (+p[0][1] + +p[1][1]) / 2];
  }
  function T(p, S, m, C) {
    p.on("start.zoom", function() {
      D(this, arguments).event(C).start();
    }).on("interrupt.zoom end.zoom", function() {
      D(this, arguments).event(C).end();
    }).tween("zoom", function() {
      var z = this, R = arguments, F = D(z, R).event(C), B = t.apply(z, R), Y = m == null ? y(B) : typeof m == "function" ? m.apply(z, R) : m, Z = Math.max(B[1][0] - B[0][0], B[1][1] - B[0][1]), k = z.__zoom, w = typeof S == "function" ? S.apply(z, R) : S, O = l(k.invert(Y).concat(Z / k.k), w.invert(Y).concat(Z / w.k));
      return function(L) {
        if (L === 1) L = w;
        else {
          var j = O(L), X = Z / j[2];
          L = new Vt(X, Y[0] - j[0] * X, Y[1] - j[1] * X);
        }
        F.zoom(null, L);
      };
    });
  }
  function D(p, S, m) {
    return !m && p.__zooming || new K(p, S);
  }
  function K(p, S) {
    this.that = p, this.args = S, this.active = 0, this.sourceEvent = null, this.extent = t.apply(p, S), this.taps = 0;
  }
  K.prototype = {
    event: function(p) {
      return p && (this.sourceEvent = p), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(p, S) {
      return this.mouse && p !== "mouse" && (this.mouse[1] = S.invert(this.mouse[0])), this.touch0 && p !== "touch" && (this.touch0[1] = S.invert(this.touch0[0])), this.touch1 && p !== "touch" && (this.touch1[1] = S.invert(this.touch1[0])), this.that.__zoom = S, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(p) {
      var S = ht(this.that).datum();
      c.call(
        p,
        this.that,
        new Dg(p, {
          sourceEvent: this.sourceEvent,
          target: M,
          transform: this.that.__zoom,
          dispatch: c
        }),
        S
      );
    }
  };
  function V(p, ...S) {
    if (!e.apply(this, arguments)) return;
    var m = D(this, S).event(p), C = this.__zoom, z = Math.max(i[0], Math.min(i[1], C.k * Math.pow(2, r.apply(this, arguments)))), R = kt(p);
    if (m.wheel)
      (m.mouse[0][0] !== R[0] || m.mouse[0][1] !== R[1]) && (m.mouse[1] = C.invert(m.mouse[0] = R)), clearTimeout(m.wheel);
    else {
      if (C.k === z) return;
      m.mouse = [R, C.invert(R)], Wr(this), m.start();
    }
    rr(p), m.wheel = setTimeout(F, v), m.zoom("mouse", n(P(I(C, z), m.mouse[0], m.mouse[1]), m.extent, s));
    function F() {
      m.wheel = null, m.end();
    }
  }
  function W(p, ...S) {
    if (d || !e.apply(this, arguments)) return;
    var m = p.currentTarget, C = D(this, S, !0).event(p), z = ht(p.view).on("mousemove.zoom", Y, !0).on("mouseup.zoom", Z, !0), R = kt(p, m), F = p.clientX, B = p.clientY;
    ml(p.view), Ao(p), C.mouse = [R, this.__zoom.invert(R)], Wr(this), C.start();
    function Y(k) {
      if (rr(k), !C.moved) {
        var w = k.clientX - F, O = k.clientY - B;
        C.moved = w * w + O * O > _;
      }
      C.event(k).zoom("mouse", n(P(C.that.__zoom, C.mouse[0] = kt(k, m), C.mouse[1]), C.extent, s));
    }
    function Z(k) {
      z.on("mousemove.zoom mouseup.zoom", null), yl(k.view, C.moved), rr(k), C.event(k).end();
    }
  }
  function H(p, ...S) {
    if (e.apply(this, arguments)) {
      var m = this.__zoom, C = kt(p.changedTouches ? p.changedTouches[0] : p, this), z = m.invert(C), R = m.k * (p.shiftKey ? 0.5 : 2), F = n(P(I(m, R), C, z), t.apply(this, S), s);
      rr(p), a > 0 ? ht(this).transition().duration(a).call(T, F, C, p) : ht(this).call(M.transform, F, C, p);
    }
  }
  function N(p, ...S) {
    if (e.apply(this, arguments)) {
      var m = p.touches, C = m.length, z = D(this, S, p.changedTouches.length === C).event(p), R, F, B, Y;
      for (Ao(p), F = 0; F < C; ++F)
        B = m[F], Y = kt(B, this), Y = [Y, this.__zoom.invert(Y), B.identifier], z.touch0 ? !z.touch1 && z.touch0[2] !== Y[2] && (z.touch1 = Y, z.taps = 0) : (z.touch0 = Y, R = !0, z.taps = 1 + !!u);
      u && (u = clearTimeout(u)), R && (z.taps < 2 && (h = Y[0], u = setTimeout(function() {
        u = null;
      }, g)), Wr(this), z.start());
    }
  }
  function x(p, ...S) {
    if (this.__zooming) {
      var m = D(this, S).event(p), C = p.changedTouches, z = C.length, R, F, B, Y;
      for (rr(p), R = 0; R < z; ++R)
        F = C[R], B = kt(F, this), m.touch0 && m.touch0[2] === F.identifier ? m.touch0[0] = B : m.touch1 && m.touch1[2] === F.identifier && (m.touch1[0] = B);
      if (F = m.that.__zoom, m.touch1) {
        var Z = m.touch0[0], k = m.touch0[1], w = m.touch1[0], O = m.touch1[1], L = (L = w[0] - Z[0]) * L + (L = w[1] - Z[1]) * L, j = (j = O[0] - k[0]) * j + (j = O[1] - k[1]) * j;
        F = I(F, Math.sqrt(L / j)), B = [(Z[0] + w[0]) / 2, (Z[1] + w[1]) / 2], Y = [(k[0] + O[0]) / 2, (k[1] + O[1]) / 2];
      } else if (m.touch0) B = m.touch0[0], Y = m.touch0[1];
      else return;
      m.zoom("touch", n(P(F, B, Y), m.extent, s));
    }
  }
  function E(p, ...S) {
    if (this.__zooming) {
      var m = D(this, S).event(p), C = p.changedTouches, z = C.length, R, F;
      for (Ao(p), d && clearTimeout(d), d = setTimeout(function() {
        d = null;
      }, g), R = 0; R < z; ++R)
        F = C[R], m.touch0 && m.touch0[2] === F.identifier ? delete m.touch0 : m.touch1 && m.touch1[2] === F.identifier && delete m.touch1;
      if (m.touch1 && !m.touch0 && (m.touch0 = m.touch1, delete m.touch1), m.touch0) m.touch0[1] = this.__zoom.invert(m.touch0[0]);
      else if (m.end(), m.taps === 2 && (F = kt(F, this), Math.hypot(h[0] - F[0], h[1] - F[1]) < b)) {
        var B = ht(this).on("dblclick.zoom");
        B && B.apply(this, arguments);
      }
    }
  }
  return M.wheelDelta = function(p) {
    return arguments.length ? (r = typeof p == "function" ? p : Lr(+p), M) : r;
  }, M.filter = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : Lr(!!p), M) : e;
  }, M.touchable = function(p) {
    return arguments.length ? (o = typeof p == "function" ? p : Lr(!!p), M) : o;
  }, M.extent = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : Lr([[+p[0][0], +p[0][1]], [+p[1][0], +p[1][1]]]), M) : t;
  }, M.scaleExtent = function(p) {
    return arguments.length ? (i[0] = +p[0], i[1] = +p[1], M) : [i[0], i[1]];
  }, M.translateExtent = function(p) {
    return arguments.length ? (s[0][0] = +p[0][0], s[1][0] = +p[1][0], s[0][1] = +p[0][1], s[1][1] = +p[1][1], M) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, M.constrain = function(p) {
    return arguments.length ? (n = p, M) : n;
  }, M.duration = function(p) {
    return arguments.length ? (a = +p, M) : a;
  }, M.interpolate = function(p) {
    return arguments.length ? (l = p, M) : l;
  }, M.on = function() {
    var p = c.on.apply(c, arguments);
    return p === c ? M : p;
  }, M.clickDistance = function(p) {
    return arguments.length ? (_ = (p = +p) * p, M) : Math.sqrt(_);
  }, M.tapDistance = function(p) {
    return arguments.length ? (b = +p, M) : b;
  }, M;
}
const vr = {
  error001: () => "[React Flow]: Seems like you have not used zustand provider as an ancestor. Help: https://reactflow.dev/error#001",
  error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
  error003: (e) => `Node type "${e}" not found. Using fallback type "default".`,
  error004: () => "The React Flow parent container needs a width and a height to render the graph.",
  error005: () => "Only child nodes can use a parent extent.",
  error006: () => "Can't create edge. An edge needs a source and a target.",
  error007: (e) => `The old edge with id=${e} does not exist.`,
  error009: (e) => `Marker type "${e}" doesn't exist.`,
  error008: (e, { id: t, sourceHandle: n, targetHandle: r }) => `Couldn't create edge for ${e} handle id: "${e === "source" ? n : r}", edge id: ${t}.`,
  error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
  error011: (e) => `Edge type "${e}" not found. Using fallback type "default".`,
  error012: (e) => `Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
  error013: (e = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,
  error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
  error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs."
}, ii = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Tl = ["Enter", " ", "Escape"], Bg = {
  "node.a11yDescription.default": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.ariaLiveMessage": ({ direction: e, x: t, y: n }) => `Moved selected node ${e}. New position, x: ${t}, y: ${n}`,
  "edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
  // Control elements
  "controls.ariaLabel": "Control Panel",
  "controls.zoomIn.ariaLabel": "Zoom In",
  "controls.zoomOut.ariaLabel": "Zoom Out",
  "controls.fitView.ariaLabel": "Fit View",
  "controls.interactive.ariaLabel": "Toggle Interactivity",
  // Mini map
  "minimap.ariaLabel": "Mini Map",
  // Handle
  "handle.ariaLabel": "Handle"
};
var Zn;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(Zn || (Zn = {}));
var Hn;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Hn || (Hn = {}));
var ro;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(ro || (ro = {}));
const si = {
  inProgress: !1,
  isValid: null,
  from: null,
  fromHandle: null,
  fromPosition: null,
  fromNode: null,
  to: null,
  toHandle: null,
  toPosition: null,
  toNode: null,
  pointer: null
};
var $t;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})($t || ($t = {}));
var oo;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(oo || (oo = {}));
var ae;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(ae || (ae = {}));
const Rs = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
};
function jg(e, t) {
  if (!e && !t)
    return !0;
  if (!e || !t || e.size !== t.size)
    return !1;
  if (!e.size && !t.size)
    return !0;
  for (const n of e.keys())
    if (!t.has(n))
      return !1;
  return !0;
}
function Ls(e, t, n) {
  if (!n)
    return;
  const r = [];
  e.forEach((o, i) => {
    t?.has(i) || r.push(o);
  }), r.length && n(r);
}
function Kg(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
const Dl = (e) => "id" in e && "source" in e && "target" in e, Yg = (e) => "id" in e && "position" in e && !("source" in e) && !("target" in e), Fi = (e) => "id" in e && "internals" in e && !("source" in e) && !("target" in e), Cr = (e, t = [0, 0]) => {
  const { width: n, height: r } = Cn(e), o = e.origin ?? t, i = n * o[0], s = r * o[1];
  return {
    x: e.position.x - i,
    y: e.position.y - s
  };
}, Zg = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  const n = e.reduce((r, o) => {
    const i = typeof o == "string";
    let s = !t.nodeLookup && !i ? o : void 0;
    t.nodeLookup && (s = i ? t.nodeLookup.get(o) : Fi(o) ? o : t.nodeLookup.get(o.id));
    const a = s ? io(s, t.nodeOrigin) : { x: 0, y: 0, x2: 0, y2: 0 };
    return xo(r, a);
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return Eo(n);
}, bo = (e, t = {}) => {
  let n = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, r = !1;
  return e.forEach((o) => {
    (t.filter === void 0 || t.filter(o)) && (n = xo(n, io(o)), r = !0);
  }), r ? Eo(n) : { x: 0, y: 0, width: 0, height: 0 };
}, Bi = (e, t, [n, r, o] = [0, 0, 1], i = !1, s = !1) => {
  const a = {
    ...Ir(t, [n, r, o]),
    width: t.width / o,
    height: t.height / o
  }, l = [];
  for (const c of e.values()) {
    const { measured: u, selectable: h = !0, hidden: d = !1 } = c;
    if (s && !h || d)
      continue;
    const g = u.width ?? c.width ?? c.initialWidth ?? null, v = u.height ?? c.height ?? c.initialHeight ?? null, _ = pr(a, Xn(c)), b = (g ?? 0) * (v ?? 0), M = i && _ > 0;
    (!c.internals.handleBounds || M || _ >= b || c.dragging) && l.push(c);
  }
  return l;
}, Wg = (e, t) => {
  const n = /* @__PURE__ */ new Set();
  return e.forEach((r) => {
    n.add(r.id);
  }), t.filter((r) => n.has(r.source) || n.has(r.target));
};
function Xg(e, t) {
  const n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((o) => o.id)) : null;
  return e.forEach((o) => {
    o.measured.width && o.measured.height && (t?.includeHiddenNodes || !o.hidden) && (!r || r.has(o.id)) && n.set(o.id, o);
  }), n;
}
async function Gg({ nodes: e, width: t, height: n, panZoom: r, minZoom: o, maxZoom: i }, s) {
  if (e.size === 0)
    return Promise.resolve(!0);
  const a = Xg(e, s), l = bo(a), c = ji(l, t, n, s?.minZoom ?? o, s?.maxZoom ?? i, s?.padding ?? 0.1);
  return await r.setViewport(c, {
    duration: s?.duration,
    ease: s?.ease,
    interpolate: s?.interpolate
  }), Promise.resolve(!0);
}
function zl({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: o, onError: i }) {
  const s = n.get(e), a = s.parentId ? n.get(s.parentId) : void 0, { x: l, y: c } = a ? a.internals.positionAbsolute : { x: 0, y: 0 }, u = s.origin ?? r;
  let h = s.extent || o;
  if (s.extent === "parent" && !s.expandParent)
    if (!a)
      i?.("005", vr.error005());
    else {
      const g = a.measured.width, v = a.measured.height;
      g && v && (h = [
        [l, c],
        [l + g, c + v]
      ]);
    }
  else a && Gn(s.extent) && (h = [
    [s.extent[0][0] + l, s.extent[0][1] + c],
    [s.extent[1][0] + l, s.extent[1][1] + c]
  ]);
  const d = Gn(h) ? bn(t, h, s.measured) : t;
  return (s.measured.width === void 0 || s.measured.height === void 0) && i?.("015", vr.error015()), {
    position: {
      x: d.x - l + (s.measured.width ?? 0) * u[0],
      y: d.y - c + (s.measured.height ?? 0) * u[1]
    },
    positionAbsolute: d
  };
}
async function qg({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: o }) {
  const i = new Set(e.map((d) => d.id)), s = [];
  for (const d of n) {
    if (d.deletable === !1)
      continue;
    const g = i.has(d.id), v = !g && d.parentId && s.find((_) => _.id === d.parentId);
    (g || v) && s.push(d);
  }
  const a = new Set(t.map((d) => d.id)), l = r.filter((d) => d.deletable !== !1), u = Wg(s, l);
  for (const d of l)
    a.has(d.id) && !u.find((v) => v.id === d.id) && u.push(d);
  if (!o)
    return {
      edges: u,
      nodes: s
    };
  const h = await o({
    nodes: s,
    edges: u
  });
  return typeof h == "boolean" ? h ? { edges: u, nodes: s } : { edges: [], nodes: [] } : h;
}
const Wn = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), bn = (e = { x: 0, y: 0 }, t, n) => ({
  x: Wn(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
  y: Wn(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function Rl(e, t, n) {
  const { width: r, height: o } = Cn(n), { x: i, y: s } = n.internals.positionAbsolute;
  return bn(e, [
    [i, s],
    [i + r, s + o]
  ], t);
}
const Hs = (e, t, n) => e < t ? Wn(Math.abs(e - t), 1, t) / t : e > n ? -Wn(Math.abs(e - n), 1, t) / t : 0, Ll = (e, t, n = 15, r = 40) => {
  const o = Hs(e.x, r, t.width - r) * n, i = Hs(e.y, r, t.height - r) * n;
  return [o, i];
}, xo = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), ai = ({ x: e, y: t, width: n, height: r }) => ({
  x: e,
  y: t,
  x2: e + n,
  y2: t + r
}), Eo = ({ x: e, y: t, x2: n, y2: r }) => ({
  x: e,
  y: t,
  width: n - e,
  height: r - t
}), Xn = (e, t = [0, 0]) => {
  const { x: n, y: r } = Fi(e) ? e.internals.positionAbsolute : Cr(e, t);
  return {
    x: n,
    y: r,
    width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
    height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
  };
}, io = (e, t = [0, 0]) => {
  const { x: n, y: r } = Fi(e) ? e.internals.positionAbsolute : Cr(e, t);
  return {
    x: n,
    y: r,
    x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
    y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
  };
}, Ug = (e, t) => Eo(xo(ai(e), ai(t))), pr = (e, t) => {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}, Vs = (e) => Ft(e.width) && Ft(e.height) && Ft(e.x) && Ft(e.y), Ft = (e) => !isNaN(e) && isFinite(e), Qg = (e, t) => {
}, Mr = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Ir = ({ x: e, y: t }, [n, r, o], i = !1, s = [1, 1]) => {
  const a = {
    x: (e - n) / o,
    y: (t - r) / o
  };
  return i ? Mr(a, s) : a;
}, so = ({ x: e, y: t }, [n, r, o]) => ({
  x: e * o + n,
  y: t * o + r
});
function On(e, t) {
  if (typeof e == "number")
    return Math.floor((t - t / (1 + e)) * 0.5);
  if (typeof e == "string" && e.endsWith("px")) {
    const n = parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(n);
  }
  if (typeof e == "string" && e.endsWith("%")) {
    const n = parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(t * n * 0.01);
  }
  return console.error(`[React Flow] The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Jg(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const r = On(e, n), o = On(e, t);
    return {
      top: r,
      right: o,
      bottom: r,
      left: o,
      x: o * 2,
      y: r * 2
    };
  }
  if (typeof e == "object") {
    const r = On(e.top ?? e.y ?? 0, n), o = On(e.bottom ?? e.y ?? 0, n), i = On(e.left ?? e.x ?? 0, t), s = On(e.right ?? e.x ?? 0, t);
    return { top: r, right: s, bottom: o, left: i, x: i + s, y: r + o };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function $g(e, t, n, r, o, i) {
  const { x: s, y: a } = so(e, [t, n, r]), { x: l, y: c } = so({ x: e.x + e.width, y: e.y + e.height }, [t, n, r]), u = o - l, h = i - c;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(u),
    bottom: Math.floor(h)
  };
}
const ji = (e, t, n, r, o, i) => {
  const s = Jg(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = Wn(c, r, o), h = e.x + e.width / 2, d = e.y + e.height / 2, g = t / 2 - h * u, v = n / 2 - d * u, _ = $g(e, g, v, u, t, n), b = {
    left: Math.min(_.left - s.left, 0),
    top: Math.min(_.top - s.top, 0),
    right: Math.min(_.right - s.right, 0),
    bottom: Math.min(_.bottom - s.bottom, 0)
  };
  return {
    x: g - b.left + b.right,
    y: v - b.top + b.bottom,
    zoom: u
  };
}, ao = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function Gn(e) {
  return e != null && e !== "parent";
}
function Cn(e) {
  return {
    width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
    height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
  };
}
function ev(e) {
  return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function tv(e, t = { width: 0, height: 0 }, n, r, o) {
  const i = { ...e }, s = r.get(n);
  if (s) {
    const a = s.origin || o;
    i.x += s.internals.positionAbsolute.x - (t.width ?? 0) * a[0], i.y += s.internals.positionAbsolute.y - (t.height ?? 0) * a[1];
  }
  return i;
}
function nv(e) {
  return { ...Bg, ...e || {} };
}
function To(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: o }) {
  const { x: i, y: s } = mt(e), a = Ir({ x: i - (o?.left ?? 0), y: s - (o?.top ?? 0) }, r), { x: l, y: c } = n ? Mr(a, t) : a;
  return {
    xSnapped: l,
    ySnapped: c,
    ...a
  };
}
const Hl = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Vl = (e) => e?.getRootNode?.() || window?.document, rv = ["INPUT", "SELECT", "TEXTAREA"];
function Fl(e) {
  const t = e.composedPath?.()?.[0] || e.target;
  return t?.nodeType !== 1 ? !1 : rv.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Bl = (e) => "clientX" in e, mt = (e, t) => {
  const n = Bl(e), r = n ? e.clientX : e.touches?.[0].clientX, o = n ? e.clientY : e.touches?.[0].clientY;
  return {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}, Fs = (e, t, n, r, o) => {
  const i = t.querySelectorAll(`.${e}`);
  return !i || !i.length ? null : Array.from(i).map((s) => {
    const a = s.getBoundingClientRect();
    return {
      id: s.getAttribute("data-handleid"),
      type: e,
      nodeId: o,
      position: s.getAttribute("data-handlepos"),
      x: (a.left - n.left) / r,
      y: (a.top - n.top) / r,
      ...Hl(s)
    };
  });
};
function ov({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: o, sourceControlY: i, targetControlX: s, targetControlY: a }) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, c = t * 0.125 + i * 0.375 + a * 0.375 + r * 0.125, u = Math.abs(l - e), h = Math.abs(c - t);
  return [l, c, u, h];
}
function Hr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Bs({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  switch (e) {
    case ae.Left:
      return [t - Hr(t - r, i), n];
    case ae.Right:
      return [t + Hr(r - t, i), n];
    case ae.Top:
      return [t, n - Hr(n - o, i)];
    case ae.Bottom:
      return [t, n + Hr(o - n, i)];
  }
}
function jl({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, curvature: s = 0.25 }) {
  const [a, l] = Bs({
    pos: n,
    x1: e,
    y1: t,
    x2: r,
    y2: o,
    c: s
  }), [c, u] = Bs({
    pos: i,
    x1: r,
    y1: o,
    x2: e,
    y2: t,
    c: s
  }), [h, d, g, v] = ov({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: o,
    sourceControlX: a,
    sourceControlY: l,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${e},${t} C${a},${l} ${c},${u} ${r},${o}`,
    h,
    d,
    g,
    v
  ];
}
function Kl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, s = Math.abs(r - t) / 2, a = r < t ? r + s : r - s;
  return [i, a, o, s];
}
function iv({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: o = !1, zIndexMode: i = "basic" }) {
  if (i === "manual")
    return r;
  const s = o && n ? r + 1e3 : r, a = Math.max(e.parentId || o && e.selected ? e.internals.z : 0, t.parentId || o && t.selected ? t.internals.z : 0);
  return s + a;
}
function sv({ sourceNode: e, targetNode: t, width: n, height: r, transform: o }) {
  const i = xo(io(e), io(t));
  i.x === i.x2 && (i.x2 += 1), i.y === i.y2 && (i.y2 += 1);
  const s = {
    x: -o[0] / o[2],
    y: -o[1] / o[2],
    width: n / o[2],
    height: r / o[2]
  };
  return pr(s, Eo(i)) > 0;
}
const av = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, lv = (e, t) => t.some((n) => n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)), cv = (e, t, n = {}) => {
  if (!e.source || !e.target)
    return t;
  const r = n.getEdgeId || av;
  let o;
  return Dl(e) ? o = { ...e } : o = {
    ...e,
    id: r(e)
  }, lv(o, t) ? t : (o.sourceHandle === null && delete o.sourceHandle, o.targetHandle === null && delete o.targetHandle, t.concat(o));
};
function Yl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const [o, i, s, a] = Kl({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r
  });
  return [`M ${e},${t}L ${n},${r}`, o, i, s, a];
}
const js = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
}, uv = ({ source: e, sourcePosition: t = ae.Bottom, target: n }) => t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Ks = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
function dv({ source: e, sourcePosition: t = ae.Bottom, target: n, targetPosition: r = ae.Top, center: o, offset: i, stepPosition: s }) {
  const a = js[t], l = js[r], c = { x: e.x + a.x * i, y: e.y + a.y * i }, u = { x: n.x + l.x * i, y: n.y + l.y * i }, h = uv({
    source: c,
    sourcePosition: t,
    target: u
  }), d = h.x !== 0 ? "x" : "y", g = h[d];
  let v = [], _, b;
  const M = { x: 0, y: 0 }, I = { x: 0, y: 0 }, [, , P, y] = Kl({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * l[d] === -1) {
    d === "x" ? (_ = o.x ?? c.x + (u.x - c.x) * s, b = o.y ?? (c.y + u.y) / 2) : (_ = o.x ?? (c.x + u.x) / 2, b = o.y ?? c.y + (u.y - c.y) * s);
    const D = [
      { x: _, y: c.y },
      { x: _, y: u.y }
    ], K = [
      { x: c.x, y: b },
      { x: u.x, y: b }
    ];
    a[d] === g ? v = d === "x" ? D : K : v = d === "x" ? K : D;
  } else {
    const D = [{ x: c.x, y: u.y }], K = [{ x: u.x, y: c.y }];
    if (d === "x" ? v = a.x === g ? K : D : v = a.y === g ? D : K, t === r) {
      const x = Math.abs(e[d] - n[d]);
      if (x <= i) {
        const E = Math.min(i - 1, i - x);
        a[d] === g ? M[d] = (c[d] > e[d] ? -1 : 1) * E : I[d] = (u[d] > n[d] ? -1 : 1) * E;
      }
    }
    if (t !== r) {
      const x = d === "x" ? "y" : "x", E = a[d] === l[x], p = c[x] > u[x], S = c[x] < u[x];
      (a[d] === 1 && (!E && p || E && S) || a[d] !== 1 && (!E && S || E && p)) && (v = d === "x" ? D : K);
    }
    const V = { x: c.x + M.x, y: c.y + M.y }, W = { x: u.x + I.x, y: u.y + I.y }, H = Math.max(Math.abs(V.x - v[0].x), Math.abs(W.x - v[0].x)), N = Math.max(Math.abs(V.y - v[0].y), Math.abs(W.y - v[0].y));
    H >= N ? (_ = (V.x + W.x) / 2, b = v[0].y) : (_ = v[0].x, b = (V.y + W.y) / 2);
  }
  return [[
    e,
    { x: c.x + M.x, y: c.y + M.y },
    ...v,
    { x: u.x + I.x, y: u.y + I.y },
    n
  ], _, b, P, y];
}
function fv(e, t, n, r) {
  const o = Math.min(Ks(e, t) / 2, Ks(t, n) / 2, r), { x: i, y: s } = t;
  if (e.x === i && i === n.x || e.y === s && s === n.y)
    return `L${i} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${s}Q ${i},${s} ${i},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${s + o * l}Q ${i},${s} ${i + o * a},${s}`;
}
function Ki({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, borderRadius: s = 5, centerX: a, centerY: l, offset: c = 20, stepPosition: u = 0.5 }) {
  const [h, d, g, v, _] = dv({
    source: { x: e, y: t },
    sourcePosition: n,
    target: { x: r, y: o },
    targetPosition: i,
    center: { x: a, y: l },
    offset: c,
    stepPosition: u
  });
  return [h.reduce((M, I, P) => {
    let y = "";
    return P > 0 && P < h.length - 1 ? y = fv(h[P - 1], I, h[P + 1], s) : y = `${P === 0 ? "M" : "L"}${I.x} ${I.y}`, M += y, M;
  }, ""), d, g, v, _];
}
function Ys(e) {
  return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function hv(e) {
  const { sourceNode: t, targetNode: n } = e;
  if (!Ys(t) || !Ys(n))
    return null;
  const r = t.internals.handleBounds || Zs(t.handles), o = n.internals.handleBounds || Zs(n.handles), i = Ws(r?.source ?? [], e.sourceHandle), s = Ws(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Zn.Strict ? o?.target ?? [] : (o?.target ?? []).concat(o?.source ?? []),
    e.targetHandle
  );
  if (!i || !s)
    return e.onError?.("008", vr.error008(i ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const a = i?.position || ae.Bottom, l = s?.position || ae.Top, c = xn(t, i, a), u = xn(n, s, l);
  return {
    sourceX: c.x,
    sourceY: c.y,
    targetX: u.x,
    targetY: u.y,
    sourcePosition: a,
    targetPosition: l
  };
}
function Zs(e) {
  if (!e)
    return null;
  const t = [], n = [];
  for (const r of e)
    r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === "source" ? t.push(r) : r.type === "target" && n.push(r);
  return {
    source: t,
    target: n
  };
}
function xn(e, t, n = ae.Left, r = !1) {
  const o = (t?.x ?? 0) + e.internals.positionAbsolute.x, i = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: s, height: a } = t ?? Cn(e);
  if (r)
    return { x: o + s / 2, y: i + a / 2 };
  switch (t?.position ?? n) {
    case ae.Top:
      return { x: o + s / 2, y: i };
    case ae.Right:
      return { x: o + s, y: i + a / 2 };
    case ae.Bottom:
      return { x: o + s / 2, y: i + a };
    case ae.Left:
      return { x: o, y: i + a / 2 };
  }
}
function Ws(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function li(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}` : "";
}
function gv(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: o }) {
  const i = /* @__PURE__ */ new Set();
  return e.reduce((s, a) => ([a.markerStart || r, a.markerEnd || o].forEach((l) => {
    if (l && typeof l == "object") {
      const c = li(l, t);
      i.has(c) || (s.push({ id: c, color: l.color || n, ...l }), i.add(c));
    }
  }), s), []).sort((s, a) => s.id.localeCompare(a.id));
}
const Zl = 1e3, vv = 10, Yi = {
  nodeOrigin: [0, 0],
  nodeExtent: ii,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, pv = {
  ...Yi,
  checkEquality: !0
};
function Zi(e, t) {
  const n = { ...e };
  for (const r in t)
    t[r] !== void 0 && (n[r] = t[r]);
  return n;
}
function mv(e, t, n) {
  const r = Zi(Yi, n);
  for (const o of e.values())
    if (o.parentId)
      Xi(o, e, t, r);
    else {
      const i = Cr(o, r.nodeOrigin), s = Gn(o.extent) ? o.extent : r.nodeExtent, a = bn(i, s, Cn(o));
      o.internals.positionAbsolute = a;
    }
}
function yv(e, t) {
  if (!e.handles)
    return e.measured ? t?.internals.handleBounds : void 0;
  const n = [], r = [];
  for (const o of e.handles) {
    const i = {
      id: o.id,
      width: o.width ?? 1,
      height: o.height ?? 1,
      nodeId: e.id,
      x: o.x,
      y: o.y,
      position: o.position,
      type: o.type
    };
    o.type === "source" ? n.push(i) : o.type === "target" && r.push(i);
  }
  return {
    source: n,
    target: r
  };
}
function Wi(e) {
  return e === "manual";
}
function _v(e, t, n, r = {}) {
  const o = Zi(pv, r), i = { i: 0 }, s = new Map(t), a = o?.elevateNodesOnSelect && !Wi(o.zIndexMode) ? Zl : 0;
  let l = e.length > 0;
  t.clear(), n.clear();
  for (const c of e) {
    let u = s.get(c.id);
    if (o.checkEquality && c === u?.internals.userNode)
      t.set(c.id, u);
    else {
      const h = Cr(c, o.nodeOrigin), d = Gn(c.extent) ? c.extent : o.nodeExtent, g = bn(h, d, Cn(c));
      u = {
        ...o.defaults,
        ...c,
        measured: {
          width: c.measured?.width,
          height: c.measured?.height
        },
        internals: {
          positionAbsolute: g,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: yv(c, u),
          z: Wl(c, a, o.zIndexMode),
          userNode: c
        }
      }, t.set(c.id, u);
    }
    (u.measured === void 0 || u.measured.width === void 0 || u.measured.height === void 0) && !u.hidden && (l = !1), c.parentId && Xi(u, t, n, r, i);
  }
  return l;
}
function wv(e, t) {
  if (!e.parentId)
    return;
  const n = t.get(e.parentId);
  n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Xi(e, t, n, r, o) {
  const { elevateNodesOnSelect: i, nodeOrigin: s, nodeExtent: a, zIndexMode: l } = Zi(Yi, r), c = e.parentId, u = t.get(c);
  if (!u) {
    console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  wv(e, n), o && !u.parentId && u.internals.rootParentIndex === void 0 && l === "auto" && (u.internals.rootParentIndex = ++o.i, u.internals.z = u.internals.z + o.i * vv), o && u.internals.rootParentIndex !== void 0 && (o.i = u.internals.rootParentIndex);
  const h = i && !Wi(l) ? Zl : 0, { x: d, y: g, z: v } = bv(e, u, s, a, h, l), { positionAbsolute: _ } = e.internals, b = d !== _.x || g !== _.y;
  (b || v !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: b ? { x: d, y: g } : _,
      z: v
    }
  });
}
function Wl(e, t, n) {
  const r = Ft(e.zIndex) ? e.zIndex : 0;
  return Wi(n) ? r : r + (e.selected ? t : 0);
}
function bv(e, t, n, r, o, i) {
  const { x: s, y: a } = t.internals.positionAbsolute, l = Cn(e), c = Cr(e, n), u = Gn(e.extent) ? bn(c, e.extent, l) : c;
  let h = bn({ x: s + u.x, y: a + u.y }, r, l);
  e.extent === "parent" && (h = Rl(h, l, t));
  const d = Wl(e, o, i), g = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: g >= d ? g + 1 : d
  };
}
function xv(e, t, n, r = [0, 0]) {
  const o = [], i = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = t.get(s.parentId);
    if (!a)
      continue;
    const l = i.get(s.parentId)?.expandedRect ?? Xn(a), c = Ug(l, s.rect);
    i.set(s.parentId, { expandedRect: c, parent: a });
  }
  return i.size > 0 && i.forEach(({ expandedRect: s, parent: a }, l) => {
    const c = a.internals.positionAbsolute, u = Cn(a), h = a.origin ?? r, d = s.x < c.x ? Math.round(Math.abs(c.x - s.x)) : 0, g = s.y < c.y ? Math.round(Math.abs(c.y - s.y)) : 0, v = Math.max(u.width, Math.round(s.width)), _ = Math.max(u.height, Math.round(s.height)), b = (v - u.width) * h[0], M = (_ - u.height) * h[1];
    (d > 0 || g > 0 || b || M) && (o.push({
      id: l,
      type: "position",
      position: {
        x: a.position.x - d + b,
        y: a.position.y - g + M
      }
    }), n.get(l)?.forEach((I) => {
      e.some((P) => P.id === I.id) || o.push({
        id: I.id,
        type: "position",
        position: {
          x: I.position.x + d,
          y: I.position.y + g
        }
      });
    })), (u.width < s.width || u.height < s.height || d || g) && o.push({
      id: l,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: v + (d ? h[0] * d - b : 0),
        height: _ + (g ? h[1] * g - M : 0)
      }
    });
  }), o;
}
function Ev(e, t, n, r, o, i, s) {
  const a = r?.querySelector(".xyflow__viewport");
  let l = !1;
  if (!a)
    return { changes: [], updatedInternals: l };
  const c = [], u = window.getComputedStyle(a), { m22: h } = new window.DOMMatrixReadOnly(u.transform), d = [];
  for (const g of e.values()) {
    const v = t.get(g.id);
    if (!v)
      continue;
    if (v.hidden) {
      t.set(v.id, {
        ...v,
        internals: {
          ...v.internals,
          handleBounds: void 0
        }
      }), l = !0;
      continue;
    }
    const _ = Hl(g.nodeElement), b = v.measured.width !== _.width || v.measured.height !== _.height;
    if (!!(_.width && _.height && (b || !v.internals.handleBounds || g.force))) {
      const I = g.nodeElement.getBoundingClientRect(), P = Gn(v.extent) ? v.extent : i;
      let { positionAbsolute: y } = v.internals;
      v.parentId && v.extent === "parent" ? y = Rl(y, _, t.get(v.parentId)) : P && (y = bn(y, P, _));
      const T = {
        ...v,
        measured: _,
        internals: {
          ...v.internals,
          positionAbsolute: y,
          handleBounds: {
            source: Fs("source", g.nodeElement, I, h, v.id),
            target: Fs("target", g.nodeElement, I, h, v.id)
          }
        }
      };
      t.set(v.id, T), v.parentId && Xi(T, t, n, { nodeOrigin: o, zIndexMode: s }), l = !0, b && (c.push({
        id: v.id,
        type: "dimensions",
        dimensions: _
      }), v.expandParent && v.parentId && d.push({
        id: v.id,
        parentId: v.parentId,
        rect: Xn(T, o)
      }));
    }
  }
  if (d.length > 0) {
    const g = xv(d, t, n, o);
    c.push(...g);
  }
  return { changes: c, updatedInternals: l };
}
async function kv({ delta: e, panZoom: t, transform: n, translateExtent: r, width: o, height: i }) {
  if (!t || !e.x && !e.y)
    return Promise.resolve(!1);
  const s = await t.setViewportConstrained({
    x: n[0] + e.x,
    y: n[1] + e.y,
    zoom: n[2]
  }, [
    [0, 0],
    [o, i]
  ], r), a = !!s && (s.x !== n[0] || s.y !== n[1] || s.k !== n[2]);
  return Promise.resolve(a);
}
function Xs(e, t, n, r, o, i) {
  let s = o;
  const a = r.get(s) || /* @__PURE__ */ new Map();
  r.set(s, a.set(n, t)), s = `${o}-${e}`;
  const l = r.get(s) || /* @__PURE__ */ new Map();
  if (r.set(s, l.set(n, t)), i) {
    s = `${o}-${e}-${i}`;
    const c = r.get(s) || /* @__PURE__ */ new Map();
    r.set(s, c.set(n, t));
  }
}
function Nv(e, t, n) {
  e.clear(), t.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: s = null, targetHandle: a = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${i}-${a}`, u = `${i}-${a}--${o}-${s}`;
    Xs("source", l, u, e, o, s), Xs("target", l, c, e, i, a), t.set(r.id, r);
  }
}
function Xl(e, t) {
  if (!e.parentId)
    return !1;
  const n = t.get(e.parentId);
  return n ? n.selected ? !0 : Xl(n, t) : !1;
}
function Gs(e, t, n) {
  let r = e;
  do {
    if (r?.matches?.(t))
      return !0;
    if (r === n)
      return !1;
    r = r?.parentElement;
  } while (r);
  return !1;
}
function Sv(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [i, s] of e)
    if ((s.selected || s.id === r) && (!s.parentId || !Xl(s, e)) && (s.draggable || t && typeof s.draggable > "u")) {
      const a = e.get(i);
      a && o.set(i, {
        id: i,
        position: a.position || { x: 0, y: 0 },
        distance: {
          x: n.x - a.internals.positionAbsolute.x,
          y: n.y - a.internals.positionAbsolute.y
        },
        extent: a.extent,
        parentId: a.parentId,
        origin: a.origin,
        expandParent: a.expandParent,
        internals: {
          positionAbsolute: a.internals.positionAbsolute || { x: 0, y: 0 }
        },
        measured: {
          width: a.measured.width ?? 0,
          height: a.measured.height ?? 0
        }
      });
    }
  return o;
}
function Do({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
  const o = [];
  for (const [s, a] of t) {
    const l = n.get(s)?.internals.userNode;
    l && o.push({
      ...l,
      position: a.position,
      dragging: r
    });
  }
  if (!e)
    return [o[0], o];
  const i = n.get(e)?.internals.userNode;
  return [
    i ? {
      ...i,
      position: t.get(e)?.position || i.position,
      dragging: r
    } : o[0],
    o
  ];
}
function Cv({ dragItems: e, snapGrid: t, x: n, y: r }) {
  const o = e.values().next().value;
  if (!o)
    return null;
  const i = {
    x: n - o.distance.x,
    y: r - o.distance.y
  }, s = Mr(i, t);
  return {
    x: s.x - i.x,
    y: s.y - i.y
  };
}
function Mv({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: o }) {
  let i = { x: null, y: null }, s = 0, a = /* @__PURE__ */ new Map(), l = !1, c = { x: 0, y: 0 }, u = null, h = !1, d = null, g = !1, v = !1, _ = null;
  function b({ noDragClassName: I, handleSelector: P, domNode: y, isSelectable: T, nodeId: D, nodeClickDistance: K = 0 }) {
    d = ht(y);
    function V({ x, y: E }) {
      const { nodeLookup: p, nodeExtent: S, snapGrid: m, snapToGrid: C, nodeOrigin: z, onNodeDrag: R, onSelectionDrag: F, onError: B, updateNodePositions: Y } = t();
      i = { x, y: E };
      let Z = !1;
      const k = a.size > 1, w = k && S ? ai(bo(a)) : null, O = k && C ? Cv({
        dragItems: a,
        snapGrid: m,
        x,
        y: E
      }) : null;
      for (const [L, j] of a) {
        if (!p.has(L))
          continue;
        let X = { x: x - j.distance.x, y: E - j.distance.y };
        C && (X = O ? {
          x: Math.round(X.x + O.x),
          y: Math.round(X.y + O.y)
        } : Mr(X, m));
        let U = null;
        if (k && S && !j.extent && w) {
          const { positionAbsolute: me } = j.internals, be = me.x - w.x + S[0][0], xe = me.x + j.measured.width - w.x2 + S[1][0], He = me.y - w.y + S[0][1], ct = me.y + j.measured.height - w.y2 + S[1][1];
          U = [
            [be, He],
            [xe, ct]
          ];
        }
        const { position: Q, positionAbsolute: ce } = zl({
          nodeId: L,
          nextPosition: X,
          nodeLookup: p,
          nodeExtent: U || S,
          nodeOrigin: z,
          onError: B
        });
        Z = Z || j.position.x !== Q.x || j.position.y !== Q.y, j.position = Q, j.internals.positionAbsolute = ce;
      }
      if (v = v || Z, !!Z && (Y(a, !0), _ && (r || R || !D && F))) {
        const [L, j] = Do({
          nodeId: D,
          dragItems: a,
          nodeLookup: p
        });
        r?.(_, a, L, j), R?.(_, L, j), D || F?.(_, j);
      }
    }
    async function W() {
      if (!u)
        return;
      const { transform: x, panBy: E, autoPanSpeed: p, autoPanOnNodeDrag: S } = t();
      if (!S) {
        l = !1, cancelAnimationFrame(s);
        return;
      }
      const [m, C] = Ll(c, u, p);
      (m !== 0 || C !== 0) && (i.x = (i.x ?? 0) - m / x[2], i.y = (i.y ?? 0) - C / x[2], await E({ x: m, y: C }) && V(i)), s = requestAnimationFrame(W);
    }
    function H(x) {
      const { nodeLookup: E, multiSelectionActive: p, nodesDraggable: S, transform: m, snapGrid: C, snapToGrid: z, selectNodesOnDrag: R, onNodeDragStart: F, onSelectionDragStart: B, unselectNodesAndEdges: Y } = t();
      h = !0, (!R || !T) && !p && D && (E.get(D)?.selected || Y()), T && R && D && e?.(D);
      const Z = To(x.sourceEvent, { transform: m, snapGrid: C, snapToGrid: z, containerBounds: u });
      if (i = Z, a = Sv(E, S, Z, D), a.size > 0 && (n || F || !D && B)) {
        const [k, w] = Do({
          nodeId: D,
          dragItems: a,
          nodeLookup: E
        });
        n?.(x.sourceEvent, a, k, w), F?.(x.sourceEvent, k, w), D || B?.(x.sourceEvent, w);
      }
    }
    const N = Xf().clickDistance(K).on("start", (x) => {
      const { domNode: E, nodeDragThreshold: p, transform: S, snapGrid: m, snapToGrid: C } = t();
      u = E?.getBoundingClientRect() || null, g = !1, v = !1, _ = x.sourceEvent, p === 0 && H(x), i = To(x.sourceEvent, { transform: S, snapGrid: m, snapToGrid: C, containerBounds: u }), c = mt(x.sourceEvent, u);
    }).on("drag", (x) => {
      const { autoPanOnNodeDrag: E, transform: p, snapGrid: S, snapToGrid: m, nodeDragThreshold: C, nodeLookup: z } = t(), R = To(x.sourceEvent, { transform: p, snapGrid: S, snapToGrid: m, containerBounds: u });
      if (_ = x.sourceEvent, (x.sourceEvent.type === "touchmove" && x.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      D && !z.has(D)) && (g = !0), !g) {
        if (!l && E && h && (l = !0, W()), !h) {
          const F = mt(x.sourceEvent, u), B = F.x - c.x, Y = F.y - c.y;
          Math.sqrt(B * B + Y * Y) > C && H(x);
        }
        (i.x !== R.xSnapped || i.y !== R.ySnapped) && a && h && (c = mt(x.sourceEvent, u), V(R));
      }
    }).on("end", (x) => {
      if (!(!h || g) && (l = !1, h = !1, cancelAnimationFrame(s), a.size > 0)) {
        const { nodeLookup: E, updateNodePositions: p, onNodeDragStop: S, onSelectionDragStop: m } = t();
        if (v && (p(a, !1), v = !1), o || S || !D && m) {
          const [C, z] = Do({
            nodeId: D,
            dragItems: a,
            nodeLookup: E,
            dragging: !1
          });
          o?.(x.sourceEvent, a, C, z), S?.(x.sourceEvent, C, z), D || m?.(x.sourceEvent, z);
        }
      }
    }).filter((x) => {
      const E = x.target;
      return !x.button && (!I || !Gs(E, `.${I}`, y)) && (!P || Gs(E, P, y));
    });
    d.call(N);
  }
  function M() {
    d?.on(".drag", null);
  }
  return {
    update: b,
    destroy: M
  };
}
function Iv(e, t, n) {
  const r = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const i of t.values())
    pr(o, Xn(i)) > 0 && r.push(i);
  return r;
}
const Pv = 250;
function Ov(e, t, n, r) {
  let o = [], i = 1 / 0;
  const s = Iv(e, n, t + Pv);
  for (const a of s) {
    const l = [...a.internals.handleBounds?.source ?? [], ...a.internals.handleBounds?.target ?? []];
    for (const c of l) {
      if (r.nodeId === c.nodeId && r.type === c.type && r.id === c.id)
        continue;
      const { x: u, y: h } = xn(a, c, c.position, !0), d = Math.sqrt(Math.pow(u - e.x, 2) + Math.pow(h - e.y, 2));
      d > t || (d < i ? (o = [{ ...c, x: u, y: h }], i = d) : d === i && o.push({ ...c, x: u, y: h }));
    }
  }
  if (!o.length)
    return null;
  if (o.length > 1) {
    const a = r.type === "source" ? "target" : "source";
    return o.find((l) => l.type === a) ?? o[0];
  }
  return o[0];
}
function Gl(e, t, n, r, o, i = !1) {
  const s = r.get(e);
  if (!s)
    return null;
  const a = o === "strict" ? s.internals.handleBounds?.[t] : [...s.internals.handleBounds?.source ?? [], ...s.internals.handleBounds?.target ?? []], l = (n ? a?.find((c) => c.id === n) : a?.[0]) ?? null;
  return l && i ? { ...l, ...xn(s, l, l.position, !0) } : l;
}
function ql(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Av(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
const Ul = () => !0;
function Tv(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: o, edgeUpdaterType: i, isTarget: s, domNode: a, nodeLookup: l, lib: c, autoPanOnConnect: u, flowId: h, panBy: d, cancelConnection: g, onConnectStart: v, onConnect: _, onConnectEnd: b, isValidConnection: M = Ul, onReconnectEnd: I, updateConnection: P, getTransform: y, getFromHandle: T, autoPanSpeed: D, dragThreshold: K = 1, handleDomNode: V }) {
  const W = Vl(e.target);
  let H = 0, N;
  const { x, y: E } = mt(e), p = ql(i, V), S = a?.getBoundingClientRect();
  let m = !1;
  if (!S || !p)
    return;
  const C = Gl(o, p, r, l, t);
  if (!C)
    return;
  let z = mt(e, S), R = !1, F = null, B = !1, Y = null;
  function Z() {
    if (!u || !S)
      return;
    const [Q, ce] = Ll(z, S, D);
    d({ x: Q, y: ce }), H = requestAnimationFrame(Z);
  }
  const k = {
    ...C,
    nodeId: o,
    type: p,
    position: C.position
  }, w = l.get(o);
  let L = {
    inProgress: !0,
    isValid: null,
    from: xn(w, k, ae.Left, !0),
    fromHandle: k,
    fromPosition: k.position,
    fromNode: w,
    to: z,
    toHandle: null,
    toPosition: Rs[k.position],
    toNode: null,
    pointer: z
  };
  function j() {
    m = !0, P(L), v?.(e, { nodeId: o, handleId: r, handleType: p });
  }
  K === 0 && j();
  function X(Q) {
    if (!m) {
      const { x: ct, y: ye } = mt(Q), Me = ct - x, ut = ye - E;
      if (!(Me * Me + ut * ut > K * K))
        return;
      j();
    }
    if (!T() || !k) {
      U(Q);
      return;
    }
    const ce = y();
    z = mt(Q, S), N = Ov(Ir(z, ce, !1, [1, 1]), n, l, k), R || (Z(), R = !0);
    const me = Ql(Q, {
      handle: N,
      connectionMode: t,
      fromNodeId: o,
      fromHandleId: r,
      fromType: s ? "target" : "source",
      isValidConnection: M,
      doc: W,
      lib: c,
      flowId: h,
      nodeLookup: l
    });
    Y = me.handleDomNode, F = me.connection, B = Av(!!N, me.isValid);
    const be = l.get(o), xe = be ? xn(be, k, ae.Left, !0) : L.from, He = {
      ...L,
      from: xe,
      isValid: B,
      to: me.toHandle && B ? so({ x: me.toHandle.x, y: me.toHandle.y }, ce) : z,
      toHandle: me.toHandle,
      toPosition: B && me.toHandle ? me.toHandle.position : Rs[k.position],
      toNode: me.toHandle ? l.get(me.toHandle.nodeId) : null,
      pointer: z
    };
    P(He), L = He;
  }
  function U(Q) {
    if (!("touches" in Q && Q.touches.length > 0)) {
      if (m) {
        (N || Y) && F && B && _?.(F);
        const { inProgress: ce, ...me } = L, be = {
          ...me,
          toPosition: L.toHandle ? L.toPosition : null
        };
        b?.(Q, be), i && I?.(Q, be);
      }
      g(), cancelAnimationFrame(H), R = !1, B = !1, F = null, Y = null, W.removeEventListener("mousemove", X), W.removeEventListener("mouseup", U), W.removeEventListener("touchmove", X), W.removeEventListener("touchend", U);
    }
  }
  W.addEventListener("mousemove", X), W.addEventListener("mouseup", U), W.addEventListener("touchmove", X), W.addEventListener("touchend", U);
}
function Ql(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: o, fromType: i, doc: s, lib: a, flowId: l, isValidConnection: c = Ul, nodeLookup: u }) {
  const h = i === "target", d = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: v } = mt(e), _ = s.elementFromPoint(g, v), b = _?.classList.contains(`${a}-flow__handle`) ? _ : d, M = {
    handleDomNode: b,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (b) {
    const I = ql(void 0, b), P = b.getAttribute("data-nodeid"), y = b.getAttribute("data-handleid"), T = b.classList.contains("connectable"), D = b.classList.contains("connectableend");
    if (!P || !I)
      return M;
    const K = {
      source: h ? P : r,
      sourceHandle: h ? y : o,
      target: h ? r : P,
      targetHandle: h ? o : y
    };
    M.connection = K;
    const W = T && D && (n === Zn.Strict ? h && I === "source" || !h && I === "target" : P !== r || y !== o);
    M.isValid = W && c(K), M.toHandle = Gl(P, I, y, u, n, !0);
  }
  return M;
}
const qs = {
  onPointerDown: Tv,
  isValid: Ql
}, ko = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), zo = ({ x: e, y: t, zoom: n }) => wo.translate(e, t).scale(n), zn = (e, t) => e.target.closest(`.${t}`), Jl = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), Dv = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, Ro = (e, t = 0, n = Dv, r = () => {
}) => {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}, $l = (e) => {
  const t = e.ctrlKey && ao() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function zv({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: o, panOnScrollSpeed: i, zoomOnPinch: s, onPanZoomStart: a, onPanZoom: l, onPanZoomEnd: c }) {
  return (u) => {
    if (zn(u, t))
      return u.ctrlKey && u.preventDefault(), !1;
    u.preventDefault(), u.stopImmediatePropagation();
    const h = n.property("__zoom").k || 1;
    if (u.ctrlKey && s) {
      const b = kt(u), M = $l(u), I = h * Math.pow(2, M);
      r.scaleTo(n, I, b, u);
      return;
    }
    const d = u.deltaMode === 1 ? 20 : 1;
    let g = o === Hn.Vertical ? 0 : u.deltaX * d, v = o === Hn.Horizontal ? 0 : u.deltaY * d;
    !ao() && u.shiftKey && o !== Hn.Vertical && (g = u.deltaY * d, v = 0), r.translateBy(
      n,
      -(g / h) * i,
      -(v / h) * i,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = ko(n.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? (l?.(u, _), e.panScrollTimeout = setTimeout(() => {
      c?.(u, _), e.isPanScrolling = !1;
    }, 150)) : (e.isPanScrolling = !0, a?.(u, _));
  };
}
function Rv({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
  return function(r, o) {
    const i = r.type === "wheel", s = !t && i && !r.ctrlKey, a = zn(r, e);
    if (r.ctrlKey && i && a && r.preventDefault(), s || a)
      return null;
    r.preventDefault(), n.call(this, r, o);
  };
}
function Lv({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
  return (r) => {
    if (r.sourceEvent?.internal)
      return;
    const o = ko(r.transform);
    e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = o, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, o);
  };
}
function Hv({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: o }) {
  return (i) => {
    e.usedRightMouseButton = !!(n && Jl(t, e.mouseButton ?? 0)), i.sourceEvent?.sync || r([i.transform.x, i.transform.y, i.transform.k]), o && !i.sourceEvent?.internal && o?.(i.sourceEvent, ko(i.transform));
  };
}
function Vv({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: o, onPaneContextMenu: i }) {
  return (s) => {
    if (!s.sourceEvent?.internal && (e.isZoomingOrPanning = !1, i && Jl(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && s.sourceEvent && i(s.sourceEvent), e.usedRightMouseButton = !1, r(!1), o)) {
      const a = ko(s.transform);
      e.prevViewport = a, clearTimeout(e.timerId), e.timerId = setTimeout(
        () => {
          o?.(s.sourceEvent, a);
        },
        // we need a setTimeout for panOnScroll to supress multiple end events fired during scroll
        n ? 150 : 0
      );
    }
  };
}
function Fv({ zoomActivationKeyPressed: e, zoomOnScroll: t, zoomOnPinch: n, panOnDrag: r, panOnScroll: o, zoomOnDoubleClick: i, userSelectionActive: s, noWheelClassName: a, noPanClassName: l, lib: c, connectionInProgress: u }) {
  return (h) => {
    const d = e || t, g = n && h.ctrlKey, v = h.type === "wheel";
    if (h.button === 1 && h.type === "mousedown" && (zn(h, `${c}-flow__node`) || zn(h, `${c}-flow__edge`)))
      return !0;
    if (!r && !d && !o && !i && !n || s || u && !v || zn(h, a) && v || zn(h, l) && (!v || o && v && !e) || !n && h.ctrlKey && v)
      return !1;
    if (!n && h.type === "touchstart" && h.touches?.length > 1)
      return h.preventDefault(), !1;
    if (!d && !o && !g && v || !r && (h.type === "mousedown" || h.type === "touchstart") || Array.isArray(r) && !r.includes(h.button) && h.type === "mousedown")
      return !1;
    const _ = Array.isArray(r) && r.includes(h.button) || !h.button || h.button <= 1;
    return (!h.ctrlKey || v) && _;
  };
}
function Bv({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: o, onPanZoom: i, onPanZoomStart: s, onPanZoomEnd: a, onDraggingChange: l }) {
  const c = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, u = e.getBoundingClientRect(), h = Fg().scaleExtent([t, n]).translateExtent(r), d = ht(e).call(h);
  I({
    x: o.x,
    y: o.y,
    zoom: Wn(o.zoom, t, n)
  }, [
    [0, 0],
    [u.width, u.height]
  ], r);
  const g = d.on("wheel.zoom"), v = d.on("dblclick.zoom");
  h.wheelDelta($l);
  function _(N, x) {
    return d ? new Promise((E) => {
      h?.interpolate(x?.interpolate === "linear" ? cr : Kr).transform(Ro(d, x?.duration, x?.ease, () => E(!0)), N);
    }) : Promise.resolve(!1);
  }
  function b({ noWheelClassName: N, noPanClassName: x, onPaneContextMenu: E, userSelectionActive: p, panOnScroll: S, panOnDrag: m, panOnScrollMode: C, panOnScrollSpeed: z, preventScrolling: R, zoomOnPinch: F, zoomOnScroll: B, zoomOnDoubleClick: Y, zoomActivationKeyPressed: Z, lib: k, onTransformChange: w, connectionInProgress: O, paneClickDistance: L, selectionOnDrag: j }) {
    p && !c.isZoomingOrPanning && M();
    const X = S && !Z && !p;
    h.clickDistance(j ? 1 / 0 : !Ft(L) || L < 0 ? 0 : L);
    const U = X ? zv({
      zoomPanValues: c,
      noWheelClassName: N,
      d3Selection: d,
      d3Zoom: h,
      panOnScrollMode: C,
      panOnScrollSpeed: z,
      zoomOnPinch: F,
      onPanZoomStart: s,
      onPanZoom: i,
      onPanZoomEnd: a
    }) : Rv({
      noWheelClassName: N,
      preventScrolling: R,
      d3ZoomHandler: g
    });
    if (d.on("wheel.zoom", U, { passive: !1 }), !p) {
      const ce = Lv({
        zoomPanValues: c,
        onDraggingChange: l,
        onPanZoomStart: s
      });
      h.on("start", ce);
      const me = Hv({
        zoomPanValues: c,
        panOnDrag: m,
        onPaneContextMenu: !!E,
        onPanZoom: i,
        onTransformChange: w
      });
      h.on("zoom", me);
      const be = Vv({
        zoomPanValues: c,
        panOnDrag: m,
        panOnScroll: S,
        onPaneContextMenu: E,
        onPanZoomEnd: a,
        onDraggingChange: l
      });
      h.on("end", be);
    }
    const Q = Fv({
      zoomActivationKeyPressed: Z,
      panOnDrag: m,
      zoomOnScroll: B,
      panOnScroll: S,
      zoomOnDoubleClick: Y,
      zoomOnPinch: F,
      userSelectionActive: p,
      noPanClassName: x,
      noWheelClassName: N,
      lib: k,
      connectionInProgress: O
    });
    h.filter(Q), Y ? d.on("dblclick.zoom", v) : d.on("dblclick.zoom", null);
  }
  function M() {
    h.on("zoom", null);
  }
  async function I(N, x, E) {
    const p = zo(N), S = h?.constrain()(p, x, E);
    return S && await _(S), new Promise((m) => m(S));
  }
  async function P(N, x) {
    const E = zo(N);
    return await _(E, x), new Promise((p) => p(E));
  }
  function y(N) {
    if (d) {
      const x = zo(N), E = d.property("__zoom");
      (E.k !== N.zoom || E.x !== N.x || E.y !== N.y) && h?.transform(d, x, null, { sync: !0 });
    }
  }
  function T() {
    const N = d ? Al(d.node()) : { x: 0, y: 0, k: 1 };
    return { x: N.x, y: N.y, zoom: N.k };
  }
  function D(N, x) {
    return d ? new Promise((E) => {
      h?.interpolate(x?.interpolate === "linear" ? cr : Kr).scaleTo(Ro(d, x?.duration, x?.ease, () => E(!0)), N);
    }) : Promise.resolve(!1);
  }
  function K(N, x) {
    return d ? new Promise((E) => {
      h?.interpolate(x?.interpolate === "linear" ? cr : Kr).scaleBy(Ro(d, x?.duration, x?.ease, () => E(!0)), N);
    }) : Promise.resolve(!1);
  }
  function V(N) {
    h?.scaleExtent(N);
  }
  function W(N) {
    h?.translateExtent(N);
  }
  function H(N) {
    const x = !Ft(N) || N < 0 ? 0 : N;
    h?.clickDistance(x);
  }
  return {
    update: b,
    destroy: M,
    setViewport: P,
    setViewportConstrained: I,
    getViewport: T,
    scaleTo: D,
    scaleBy: K,
    setScaleExtent: V,
    setTranslateExtent: W,
    syncViewport: y,
    setClickDistance: H
  };
}
var Us;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(Us || (Us = {}));
function Gi() {
  const e = {};
  return [
    (t) => {
      if (t && !ou(e))
        throw new Error(t);
      return vi(e);
    },
    (t) => pa(e, t)
  ];
}
const [jv, Kv] = Gi(), [Yv, Zv] = Gi(), [Wv, Xv] = Gi();
var Gv = /* @__PURE__ */ ne("<div><!></div>");
function En(e, t) {
  ve(t, !0);
  let n = ee(t, "id", 3, null), r = ee(t, "type", 3, "source"), o = ee(t, "position", 19, () => ae.Top), i = ee(t, "isConnectableStart", 3, !0), s = ee(t, "isConnectableEnd", 3, !0), a = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "id",
    "type",
    "position",
    "style",
    "class",
    "isConnectable",
    "isConnectableStart",
    "isConnectableEnd",
    "isValidConnection",
    "onconnect",
    "ondisconnect",
    "children"
  ]);
  const l = jv("Handle must be used within a Custom Node component"), c = Yv("Handle must be used within a Custom Node component");
  let u = /* @__PURE__ */ A(() => r() === "target"), h = /* @__PURE__ */ A(() => t.isConnectable !== void 0 ? t.isConnectable : c.value), d = Mn(), g = /* @__PURE__ */ A(() => d.ariaLabelConfig), v = null;
  za(() => {
    if (t.onconnect || t.ondisconnect) {
      d.edges;
      let x = d.connectionLookup.get(`${l}-${r()}${n() ? `-${n()}` : ""}`);
      if (v && !jg(x, v)) {
        const E = x ?? /* @__PURE__ */ new Map();
        Ls(v, E, t.ondisconnect), Ls(E, v, t.onconnect);
      }
      v = new Map(x);
    }
  });
  let _ = /* @__PURE__ */ A(() => {
    if (!d.connection.inProgress)
      return [!1, !1, !1, !1, null];
    const { fromHandle: x, toHandle: E, isValid: p } = d.connection, S = x && x.nodeId === l && x.type === r() && x.id === n(), m = E && E.nodeId === l && E.type === r() && E.id === n(), C = d.connectionMode === Zn.Strict ? x?.type !== r() : l !== x?.nodeId || n() !== x?.id;
    return [
      !0,
      S,
      m,
      C,
      m && p
    ];
  }), b = /* @__PURE__ */ A(() => mr(f(_), 5)), M = /* @__PURE__ */ A(() => f(b)[0]), I = /* @__PURE__ */ A(() => f(b)[1]), P = /* @__PURE__ */ A(() => f(b)[2]), y = /* @__PURE__ */ A(() => f(b)[3]), T = /* @__PURE__ */ A(() => f(b)[4]);
  function D(x) {
    const E = d.onbeforeconnect ? d.onbeforeconnect(x) : x;
    E && (d.addEdge(E), d.onconnect?.(x));
  }
  function K(x) {
    const E = Bl(x);
    x.currentTarget && (E && x.button === 0 || !E) && qs.onPointerDown(x, {
      handleId: n(),
      nodeId: l,
      isTarget: f(u),
      connectionRadius: d.connectionRadius,
      domNode: d.domNode,
      nodeLookup: d.nodeLookup,
      connectionMode: d.connectionMode,
      lib: "svelte",
      autoPanOnConnect: d.autoPanOnConnect,
      autoPanSpeed: d.autoPanSpeed,
      flowId: d.flowId,
      isValidConnection: t.isValidConnection ?? d.isValidConnection,
      updateConnection: d.updateConnection,
      cancelConnection: d.cancelConnection,
      panBy: d.panBy,
      onConnect: D,
      onConnectStart: (p, S) => {
        d.onconnectstart?.(p, {
          nodeId: S.nodeId,
          handleId: S.handleId,
          handleType: S.handleType
        });
      },
      onConnectEnd: (p, S) => {
        d.onconnectend?.(p, S);
      },
      getTransform: () => [d.viewport.x, d.viewport.y, d.viewport.zoom],
      getFromHandle: () => d.connection.fromHandle,
      dragThreshold: d.connectionDragThreshold,
      handleDomNode: x.currentTarget
    });
  }
  function V(x) {
    if (!l || !d.clickConnectStartHandle && !i())
      return;
    if (!d.clickConnectStartHandle) {
      d.onclickconnectstart?.(x, { nodeId: l, handleId: n(), handleType: r() }), d.clickConnectStartHandle = { nodeId: l, type: r(), id: n() };
      return;
    }
    const E = Vl(x.target), p = t.isValidConnection ?? d.isValidConnection, { connectionMode: S, clickConnectStartHandle: m, flowId: C, nodeLookup: z } = d, { connection: R, isValid: F } = qs.isValid(x, {
      handle: { nodeId: l, id: n(), type: r() },
      connectionMode: S,
      fromNodeId: m.nodeId,
      fromHandleId: m.id ?? null,
      fromType: m.type,
      isValidConnection: p,
      flowId: C,
      doc: E,
      lib: "svelte",
      nodeLookup: z
    });
    F && R && D(R);
    const B = structuredClone(va(d.connection));
    delete B.inProgress, B.toPosition = B.toHandle ? B.toHandle.position : null, d.onclickconnectend?.(x, B), d.clickConnectStartHandle = null;
  }
  var W = Gv(), H = () => {
  };
  ln(W, () => ({
    "data-handleid": n(),
    "data-nodeid": l,
    "data-handlepos": o(),
    "data-id": `${d.flowId ?? ""}-${l ?? ""}-${n() ?? "null" ?? ""}-${r() ?? ""}`,
    class: [
      "svelte-flow__handle",
      `svelte-flow__handle-${o()}`,
      d.noDragClass,
      d.noPanClass,
      o(),
      t.class
    ],
    onmousedown: K,
    ontouchstart: K,
    onclick: d.clickConnect ? V : void 0,
    onkeypress: H,
    style: t.style,
    role: "button",
    "aria-label": f(g)["handle.ariaLabel"],
    tabindex: "-1",
    ...a,
    [Jt]: {
      valid: f(T),
      connectingto: f(P),
      connectingfrom: f(I),
      source: !f(u),
      target: f(u),
      connectablestart: i(),
      connectableend: s(),
      connectable: f(h),
      connectionindicator: f(h) && (!f(M) || f(y)) && (f(M) || d.clickConnectStartHandle ? s() : i())
    }
  }));
  var N = te(W);
  it(N, () => t.children ?? qn), q(e, W), pe();
}
var qv = /* @__PURE__ */ ne("<!> <!>", 1);
function ec(e, t) {
  ve(t, !0);
  let n = ee(t, "targetPosition", 19, () => ae.Top), r = ee(t, "sourcePosition", 19, () => ae.Bottom);
  var o = qv(), i = ie(o);
  En(i, {
    type: "target",
    get position() {
      return n();
    }
  });
  var s = J(i), a = J(s);
  En(a, {
    type: "source",
    get position() {
      return r();
    }
  }), se(() => le(s, ` ${t.data?.label ?? ""} `)), q(e, o), pe();
}
var Uv = /* @__PURE__ */ ne(" <!>", 1);
function Qv(e, t) {
  ve(t, !0);
  let n = ee(t, "data", 19, () => ({ label: "Node" })), r = ee(t, "sourcePosition", 19, () => ae.Bottom);
  var o = Uv(), i = ie(o), s = J(i);
  En(s, {
    type: "source",
    get position() {
      return r();
    }
  }), se(() => le(i, `${n()?.label ?? ""} `)), q(e, o), pe();
}
var Jv = /* @__PURE__ */ ne(" <!>", 1);
function $v(e, t) {
  ve(t, !0);
  let n = ee(t, "data", 19, () => ({ label: "Node" })), r = ee(t, "targetPosition", 19, () => ae.Top);
  var o = Jv(), i = ie(o), s = J(i);
  En(s, {
    type: "target",
    get position() {
      return r();
    }
  }), se(() => le(i, `${n()?.label ?? ""} `)), q(e, o), pe();
}
function ep(e, t) {
}
function Lo(e, t, n) {
  if (!n || !t)
    return;
  const r = n === "root" ? t : t.querySelector(`.svelte-flow__${n}`);
  r && r.appendChild(e);
}
function tp(e, t) {
  const n = /* @__PURE__ */ A(Mn), r = /* @__PURE__ */ A(() => f(n).domNode);
  let o;
  return f(r) ? Lo(e, f(r), t) : o = Ra(() => {
    Je(() => {
      Lo(e, f(r), t), o?.();
    });
  }), {
    async update(i) {
      Lo(e, f(r), i);
    },
    destroy() {
      e.parentNode && e.parentNode.removeChild(e), o?.();
    }
  };
}
function np() {
  let e = /* @__PURE__ */ ue(typeof window > "u");
  if (f(e)) {
    const t = Ra(() => {
      Je(() => {
        G(e, !1), t?.();
      });
    });
  }
  return {
    get value() {
      return f(e);
    }
  };
}
const Qs = (e) => Yg(e), rp = (e) => Dl(e);
function At(e) {
  return e === void 0 ? void 0 : `${e}px`;
}
const lo = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
var op = /* @__PURE__ */ ne("<div><!></div>");
function ip(e, t) {
  ve(t, !0);
  let n = ee(t, "x", 3, 0), r = ee(t, "y", 3, 0), o = ee(t, "selectEdgeOnClick", 3, !1), i = ee(t, "transparent", 3, !1), s = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "x",
    "y",
    "width",
    "height",
    "selectEdgeOnClick",
    "transparent",
    "class",
    "children"
  ]);
  const a = Mn(), l = Wv("EdgeLabel must be used within a Custom Edge component");
  let c = /* @__PURE__ */ A(() => a.visible.edges.get(l)?.zIndex);
  var u = op(), h = () => {
    o() && l && a.handleEdgeSelection(l);
  };
  ln(
    u,
    (g) => ({
      class: [
        "svelte-flow__edge-label",
        { transparent: i() },
        t.class
      ],
      tabindex: "-1",
      onclick: h,
      ...s,
      [Lt]: g
    }),
    [
      () => ({
        display: np().value ? "none" : void 0,
        cursor: o() ? "pointer" : void 0,
        transform: `translate(-50%, -50%) translate(${n() ?? ""}px,${r() ?? ""}px)`,
        "pointer-events": "all",
        width: At(t.width),
        height: At(t.height),
        "z-index": f(c)
      })
    ],
    void 0,
    void 0,
    "svelte-1wg91mu"
  );
  var d = te(u);
  it(d, () => t.children ?? qn), Ke(u, (g, v) => tp?.(g, v), () => "edge-labels"), q(e, u), pe();
}
var sp = /* @__PURE__ */ Re("<path></path>"), ap = /* @__PURE__ */ Re('<path fill="none"></path><!><!>', 1);
function No(e, t) {
  let n = ee(t, "interactionWidth", 3, 20), r = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "id",
    "path",
    "label",
    "labelX",
    "labelY",
    "labelStyle",
    "markerStart",
    "markerEnd",
    "style",
    "interactionWidth",
    "class"
  ]);
  var o = ap(), i = ie(o), s = J(i);
  {
    var a = (u) => {
      var h = sp();
      ln(h, () => ({
        d: t.path,
        "stroke-opacity": 0,
        "stroke-width": n(),
        fill: "none",
        class: "svelte-flow__edge-interaction",
        ...r
      })), q(u, h);
    };
    oe(s, (u) => {
      n() > 0 && u(a);
    });
  }
  var l = J(s);
  {
    var c = (u) => {
      ip(u, {
        get x() {
          return t.labelX;
        },
        get y() {
          return t.labelY;
        },
        get style() {
          return t.labelStyle;
        },
        selectEdgeOnClick: !0,
        children: (h, d) => {
          var g = Pu();
          se(() => le(g, t.label)), q(h, g);
        },
        $$slots: { default: !0 }
      });
    };
    oe(l, (u) => {
      t.label && u(c);
    });
  }
  se(() => {
    he(i, "id", t.id), he(i, "d", t.path), Fe(i, 0, Nn(["svelte-flow__edge-path", t.class])), he(i, "marker-start", t.markerStart), he(i, "marker-end", t.markerEnd), at(i, t.style);
  }), q(e, o);
}
function tc(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => jl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    curvature: t.pathOptions?.curvature
  })), r = /* @__PURE__ */ A(() => mr(f(n), 3)), o = /* @__PURE__ */ A(() => f(r)[0]), i = /* @__PURE__ */ A(() => f(r)[1]), s = /* @__PURE__ */ A(() => f(r)[2]);
  No(e, {
    get id() {
      return t.id;
    },
    get path() {
      return f(o);
    },
    get labelX() {
      return f(i);
    },
    get labelY() {
      return f(s);
    },
    get label() {
      return t.label;
    },
    get labelStyle() {
      return t.labelStyle;
    },
    get markerStart() {
      return t.markerStart;
    },
    get markerEnd() {
      return t.markerEnd;
    },
    get interactionWidth() {
      return t.interactionWidth;
    },
    get style() {
      return t.style;
    }
  }), pe();
}
function lp(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => Ki({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition
  })), r = /* @__PURE__ */ A(() => mr(f(n), 3)), o = /* @__PURE__ */ A(() => f(r)[0]), i = /* @__PURE__ */ A(() => f(r)[1]), s = /* @__PURE__ */ A(() => f(r)[2]);
  No(e, {
    get path() {
      return f(o);
    },
    get labelX() {
      return f(i);
    },
    get labelY() {
      return f(s);
    },
    get label() {
      return t.label;
    },
    get labelStyle() {
      return t.labelStyle;
    },
    get markerStart() {
      return t.markerStart;
    },
    get markerEnd() {
      return t.markerEnd;
    },
    get interactionWidth() {
      return t.interactionWidth;
    },
    get style() {
      return t.style;
    }
  }), pe();
}
function cp(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => Yl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY
  })), r = /* @__PURE__ */ A(() => mr(f(n), 3)), o = /* @__PURE__ */ A(() => f(r)[0]), i = /* @__PURE__ */ A(() => f(r)[1]), s = /* @__PURE__ */ A(() => f(r)[2]);
  No(e, {
    get path() {
      return f(o);
    },
    get labelX() {
      return f(i);
    },
    get labelY() {
      return f(s);
    },
    get label() {
      return t.label;
    },
    get labelStyle() {
      return t.labelStyle;
    },
    get markerStart() {
      return t.markerStart;
    },
    get markerEnd() {
      return t.markerEnd;
    },
    get interactionWidth() {
      return t.interactionWidth;
    },
    get style() {
      return t.style;
    }
  }), pe();
}
function up(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => Ki({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    borderRadius: 0
  })), r = /* @__PURE__ */ A(() => mr(f(n), 3)), o = /* @__PURE__ */ A(() => f(r)[0]), i = /* @__PURE__ */ A(() => f(r)[1]), s = /* @__PURE__ */ A(() => f(r)[2]);
  No(e, {
    get path() {
      return f(o);
    },
    get labelX() {
      return f(i);
    },
    get labelY() {
      return f(s);
    },
    get label() {
      return t.label;
    },
    get labelStyle() {
      return t.labelStyle;
    },
    get markerStart() {
      return t.markerStart;
    },
    get markerEnd() {
      return t.markerEnd;
    },
    get interactionWidth() {
      return t.interactionWidth;
    },
    get style() {
      return t.style;
    }
  }), pe();
}
class dp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, n) {
    this.#e = t, this.#n = Ea(n);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const fp = /\(.+\)/, hp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class gp extends dp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, n) {
    let r = fp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((i) => hp.has(i.trim())) ? t : `(${t})`;
    const o = window.matchMedia(r);
    super(
      () => o.matches,
      (i) => Xo(o, "change", i)
    );
  }
}
function vp(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  return Bi(e, { x: 0, y: 0, width: n, height: r }, t, !0).forEach((i) => {
    o.set(i.id, i);
  }), o;
}
function Js(e) {
  const { edges: t, defaultEdgeOptions: n, nodeLookup: r, previousEdges: o, connectionMode: i, onerror: s, onlyRenderVisible: a, elevateEdgesOnSelect: l, zIndexMode: c } = e, u = /* @__PURE__ */ new Map();
  for (const h of t) {
    const d = r.get(h.source), g = r.get(h.target);
    if (!d || !g)
      continue;
    if (a) {
      const { visibleNodes: b, transform: M, width: I, height: P } = e;
      if (sv({
        sourceNode: d,
        targetNode: g,
        width: I,
        height: P,
        transform: M
      }))
        b.set(d.id, d), b.set(g.id, g);
      else
        continue;
    }
    const v = o.get(h.id);
    if (v && h === v.edge && d == v.sourceNode && g == v.targetNode) {
      u.set(h.id, v);
      continue;
    }
    const _ = hv({
      id: h.id,
      sourceNode: d,
      targetNode: g,
      sourceHandle: h.sourceHandle || null,
      targetHandle: h.targetHandle || null,
      connectionMode: i,
      onError: s
    });
    _ && u.set(h.id, {
      ...n,
      ...h,
      ..._,
      zIndex: iv({
        selected: h.selected,
        zIndex: h.zIndex ?? n.zIndex,
        sourceNode: d,
        targetNode: g,
        elevateOnSelect: l,
        zIndexMode: c
      }),
      sourceNode: d,
      targetNode: g,
      edge: h
    });
  }
  return u;
}
const nc = {
  input: Qv,
  output: $v,
  default: ec,
  group: ep
}, rc = {
  straight: cp,
  smoothstep: lp,
  default: tc,
  step: up
};
function pp(e, t, n, r, o, i) {
  if (t && !n && r && o) {
    const s = bo(i, {
      filter: (a) => !!((a.width || a.initialWidth) && (a.height || a.initialHeight))
    });
    return ji(s, r, o, 0.5, 2, 0.1);
  } else
    return n ?? { x: 0, y: 0, zoom: 1 };
}
function mp(e) {
  class t {
    #e = /* @__PURE__ */ A(() => e.props.id ?? "1");
    get flowId() {
      return f(this.#e);
    }
    set flowId(r) {
      G(this.#e, r);
    }
    #n = /* @__PURE__ */ ue(null);
    get domNode() {
      return f(this.#n);
    }
    set domNode(r) {
      G(this.#n, r);
    }
    #t = /* @__PURE__ */ ue(null);
    get panZoom() {
      return f(this.#t);
    }
    set panZoom(r) {
      G(this.#t, r);
    }
    #o = /* @__PURE__ */ ue(e.width ?? 0);
    get width() {
      return f(this.#o);
    }
    set width(r) {
      G(this.#o, r);
    }
    #a = /* @__PURE__ */ ue(e.height ?? 0);
    get height() {
      return f(this.#a);
    }
    set height(r) {
      G(this.#a, r);
    }
    #i = /* @__PURE__ */ ue(e.props.zIndexMode ?? "basic");
    get zIndexMode() {
      return f(this.#i);
    }
    set zIndexMode(r) {
      G(this.#i, r);
    }
    #r = /* @__PURE__ */ A(() => {
      const r = _v(e.nodes, this.nodeLookup, this.parentLookup, {
        nodeExtent: this.nodeExtent,
        nodeOrigin: this.nodeOrigin,
        elevateNodesOnSelect: e.props.elevateNodesOnSelect ?? !0,
        checkEquality: !0,
        zIndexMode: this.zIndexMode
      });
      return this.fitViewQueued && r && (this.fitViewOptions?.duration ? this.resolveFitView() : queueMicrotask(() => {
        this.resolveFitView();
      })), r;
    });
    get nodesInitialized() {
      return f(this.#r);
    }
    set nodesInitialized(r) {
      G(this.#r, r);
    }
    #s = /* @__PURE__ */ A(() => this.panZoom !== null);
    get viewportInitialized() {
      return f(this.#s);
    }
    set viewportInitialized(r) {
      G(this.#s, r);
    }
    #l = /* @__PURE__ */ A(() => (Nv(this.connectionLookup, this.edgeLookup, e.edges), e.edges));
    get _edges() {
      return f(this.#l);
    }
    set _edges(r) {
      G(this.#l, r);
    }
    get nodes() {
      return this.nodesInitialized, e.nodes;
    }
    set nodes(r) {
      e.nodes = r;
    }
    get edges() {
      return this._edges;
    }
    set edges(r) {
      e.edges = r;
    }
    _prevSelectedNodes = [];
    _prevSelectedNodeIds = /* @__PURE__ */ new Set();
    #c = /* @__PURE__ */ A(() => {
      const r = this._prevSelectedNodeIds.size, o = /* @__PURE__ */ new Set(), i = this.nodes.filter((s) => (s.selected && (o.add(s.id), this._prevSelectedNodeIds.delete(s.id)), s.selected));
      return (r !== o.size || this._prevSelectedNodeIds.size > 0) && (this._prevSelectedNodes = i), this._prevSelectedNodeIds = o, this._prevSelectedNodes;
    });
    get selectedNodes() {
      return f(this.#c);
    }
    set selectedNodes(r) {
      G(this.#c, r);
    }
    _prevSelectedEdges = [];
    _prevSelectedEdgeIds = /* @__PURE__ */ new Set();
    #u = /* @__PURE__ */ A(() => {
      const r = this._prevSelectedEdgeIds.size, o = /* @__PURE__ */ new Set(), i = this.edges.filter((s) => (s.selected && (o.add(s.id), this._prevSelectedEdgeIds.delete(s.id)), s.selected));
      return (r !== o.size || this._prevSelectedEdgeIds.size > 0) && (this._prevSelectedEdges = i), this._prevSelectedEdgeIds = o, this._prevSelectedEdges;
    });
    get selectedEdges() {
      return f(this.#u);
    }
    set selectedEdges(r) {
      G(this.#u, r);
    }
    selectionChangeHandlers = /* @__PURE__ */ new Map();
    nodeLookup = /* @__PURE__ */ new Map();
    parentLookup = /* @__PURE__ */ new Map();
    connectionLookup = /* @__PURE__ */ new Map();
    edgeLookup = /* @__PURE__ */ new Map();
    _prevVisibleEdges = /* @__PURE__ */ new Map();
    #d = /* @__PURE__ */ A(() => {
      const {
        // We need to access this._nodes to trigger on changes
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        nodes: r,
        _edges: o,
        _prevVisibleEdges: i,
        nodeLookup: s,
        connectionMode: a,
        onerror: l,
        onlyRenderVisibleElements: c,
        defaultEdgeOptions: u,
        zIndexMode: h
      } = this;
      let d, g;
      const v = {
        edges: o,
        defaultEdgeOptions: u,
        previousEdges: i,
        nodeLookup: s,
        connectionMode: a,
        elevateEdgesOnSelect: e.props.elevateEdgesOnSelect ?? !0,
        zIndexMode: h,
        onerror: l
      };
      if (c) {
        const { viewport: _, width: b, height: M } = this, I = [_.x, _.y, _.zoom];
        d = vp(s, I, b, M), g = Js({
          ...v,
          onlyRenderVisible: !0,
          visibleNodes: d,
          transform: I,
          width: b,
          height: M
        });
      } else
        d = this.nodeLookup, g = Js(v);
      return { nodes: d, edges: g };
    });
    get visible() {
      return f(this.#d);
    }
    set visible(r) {
      G(this.#d, r);
    }
    #g = /* @__PURE__ */ A(() => e.props.nodesDraggable ?? !0);
    get nodesDraggable() {
      return f(this.#g);
    }
    set nodesDraggable(r) {
      G(this.#g, r);
    }
    #h = /* @__PURE__ */ A(() => e.props.nodesConnectable ?? !0);
    get nodesConnectable() {
      return f(this.#h);
    }
    set nodesConnectable(r) {
      G(this.#h, r);
    }
    #v = /* @__PURE__ */ A(() => e.props.elementsSelectable ?? !0);
    get elementsSelectable() {
      return f(this.#v);
    }
    set elementsSelectable(r) {
      G(this.#v, r);
    }
    #p = /* @__PURE__ */ A(() => e.props.nodesFocusable ?? !0);
    get nodesFocusable() {
      return f(this.#p);
    }
    set nodesFocusable(r) {
      G(this.#p, r);
    }
    #f = /* @__PURE__ */ A(() => e.props.edgesFocusable ?? !0);
    get edgesFocusable() {
      return f(this.#f);
    }
    set edgesFocusable(r) {
      G(this.#f, r);
    }
    #b = /* @__PURE__ */ A(() => e.props.disableKeyboardA11y ?? !1);
    get disableKeyboardA11y() {
      return f(this.#b);
    }
    set disableKeyboardA11y(r) {
      G(this.#b, r);
    }
    #x = /* @__PURE__ */ A(() => e.props.minZoom ?? 0.5);
    get minZoom() {
      return f(this.#x);
    }
    set minZoom(r) {
      G(this.#x, r);
    }
    #E = /* @__PURE__ */ A(() => e.props.maxZoom ?? 2);
    get maxZoom() {
      return f(this.#E);
    }
    set maxZoom(r) {
      G(this.#E, r);
    }
    #_ = /* @__PURE__ */ A(() => e.props.nodeOrigin ?? [0, 0]);
    get nodeOrigin() {
      return f(this.#_);
    }
    set nodeOrigin(r) {
      G(this.#_, r);
    }
    #m = /* @__PURE__ */ A(() => e.props.nodeExtent ?? ii);
    get nodeExtent() {
      return f(this.#m);
    }
    set nodeExtent(r) {
      G(this.#m, r);
    }
    #y = /* @__PURE__ */ A(() => e.props.translateExtent ?? ii);
    get translateExtent() {
      return f(this.#y);
    }
    set translateExtent(r) {
      G(this.#y, r);
    }
    #w = /* @__PURE__ */ A(() => e.props.defaultEdgeOptions ?? {});
    get defaultEdgeOptions() {
      return f(this.#w);
    }
    set defaultEdgeOptions(r) {
      G(this.#w, r);
    }
    #k = /* @__PURE__ */ A(() => e.props.nodeDragThreshold ?? 1);
    get nodeDragThreshold() {
      return f(this.#k);
    }
    set nodeDragThreshold(r) {
      G(this.#k, r);
    }
    #N = /* @__PURE__ */ A(() => e.props.autoPanOnNodeDrag ?? !0);
    get autoPanOnNodeDrag() {
      return f(this.#N);
    }
    set autoPanOnNodeDrag(r) {
      G(this.#N, r);
    }
    #S = /* @__PURE__ */ A(() => e.props.autoPanOnConnect ?? !0);
    get autoPanOnConnect() {
      return f(this.#S);
    }
    set autoPanOnConnect(r) {
      G(this.#S, r);
    }
    #C = /* @__PURE__ */ A(() => e.props.autoPanOnNodeFocus ?? !0);
    get autoPanOnNodeFocus() {
      return f(this.#C);
    }
    set autoPanOnNodeFocus(r) {
      G(this.#C, r);
    }
    #M = /* @__PURE__ */ A(() => e.props.autoPanSpeed ?? 15);
    get autoPanSpeed() {
      return f(this.#M);
    }
    set autoPanSpeed(r) {
      G(this.#M, r);
    }
    #I = /* @__PURE__ */ A(() => e.props.connectionDragThreshold ?? 1);
    get connectionDragThreshold() {
      return f(this.#I);
    }
    set connectionDragThreshold(r) {
      G(this.#I, r);
    }
    fitViewQueued = e.props.fitView ?? !1;
    fitViewOptions = e.props.fitViewOptions;
    fitViewResolver = null;
    #P = /* @__PURE__ */ A(() => e.props.snapGrid ?? null);
    get snapGrid() {
      return f(this.#P);
    }
    set snapGrid(r) {
      G(this.#P, r);
    }
    #O = /* @__PURE__ */ ue(!1);
    get dragging() {
      return f(this.#O);
    }
    set dragging(r) {
      G(this.#O, r);
    }
    #A = /* @__PURE__ */ ue(null);
    get selectionRect() {
      return f(this.#A);
    }
    set selectionRect(r) {
      G(this.#A, r);
    }
    #T = /* @__PURE__ */ ue(!1);
    get selectionKeyPressed() {
      return f(this.#T);
    }
    set selectionKeyPressed(r) {
      G(this.#T, r);
    }
    #D = /* @__PURE__ */ ue(!1);
    get multiselectionKeyPressed() {
      return f(this.#D);
    }
    set multiselectionKeyPressed(r) {
      G(this.#D, r);
    }
    #z = /* @__PURE__ */ ue(!1);
    get deleteKeyPressed() {
      return f(this.#z);
    }
    set deleteKeyPressed(r) {
      G(this.#z, r);
    }
    #R = /* @__PURE__ */ ue(!1);
    get panActivationKeyPressed() {
      return f(this.#R);
    }
    set panActivationKeyPressed(r) {
      G(this.#R, r);
    }
    #L = /* @__PURE__ */ ue(!1);
    get zoomActivationKeyPressed() {
      return f(this.#L);
    }
    set zoomActivationKeyPressed(r) {
      G(this.#L, r);
    }
    #H = /* @__PURE__ */ ue(null);
    get selectionRectMode() {
      return f(this.#H);
    }
    set selectionRectMode(r) {
      G(this.#H, r);
    }
    #V = /* @__PURE__ */ ue("");
    get ariaLiveMessage() {
      return f(this.#V);
    }
    set ariaLiveMessage(r) {
      G(this.#V, r);
    }
    #F = /* @__PURE__ */ A(() => e.props.selectionMode ?? ro.Partial);
    get selectionMode() {
      return f(this.#F);
    }
    set selectionMode(r) {
      G(this.#F, r);
    }
    #B = /* @__PURE__ */ A(() => ({ ...nc, ...e.props.nodeTypes }));
    get nodeTypes() {
      return f(this.#B);
    }
    set nodeTypes(r) {
      G(this.#B, r);
    }
    #j = /* @__PURE__ */ A(() => ({ ...rc, ...e.props.edgeTypes }));
    get edgeTypes() {
      return f(this.#j);
    }
    set edgeTypes(r) {
      G(this.#j, r);
    }
    #K = /* @__PURE__ */ A(() => e.props.noPanClass ?? "nopan");
    get noPanClass() {
      return f(this.#K);
    }
    set noPanClass(r) {
      G(this.#K, r);
    }
    #Y = /* @__PURE__ */ A(() => e.props.noDragClass ?? "nodrag");
    get noDragClass() {
      return f(this.#Y);
    }
    set noDragClass(r) {
      G(this.#Y, r);
    }
    #Z = /* @__PURE__ */ A(() => e.props.noWheelClass ?? "nowheel");
    get noWheelClass() {
      return f(this.#Z);
    }
    set noWheelClass(r) {
      G(this.#Z, r);
    }
    #W = /* @__PURE__ */ A(() => nv(e.props.ariaLabelConfig));
    get ariaLabelConfig() {
      return f(this.#W);
    }
    set ariaLabelConfig(r) {
      G(this.#W, r);
    }
    #X = /* @__PURE__ */ ue(pp(this.nodesInitialized, e.props.fitView, e.props.initialViewport, this.width, this.height, this.nodeLookup));
    get _viewport() {
      return f(this.#X);
    }
    set _viewport(r) {
      G(this.#X, r);
    }
    get viewport() {
      return e.viewport ?? this._viewport;
    }
    set viewport(r) {
      e.viewport && (e.viewport = r), this._viewport = r;
    }
    #G = (
      // _connection is viewport independent and originating from XYHandle
      /* @__PURE__ */ ue(si)
    );
    get _connection() {
      return f(this.#G);
    }
    set _connection(r) {
      G(this.#G, r);
    }
    #q = /* @__PURE__ */ A(() => this._connection.inProgress ? {
      ...this._connection,
      to: Ir(this._connection.to, [this.viewport.x, this.viewport.y, this.viewport.zoom])
    } : this._connection);
    get connection() {
      return f(this.#q);
    }
    set connection(r) {
      G(this.#q, r);
    }
    #U = /* @__PURE__ */ A(() => e.props.connectionMode ?? Zn.Strict);
    get connectionMode() {
      return f(this.#U);
    }
    set connectionMode(r) {
      G(this.#U, r);
    }
    #Q = /* @__PURE__ */ A(() => e.props.connectionRadius ?? 20);
    get connectionRadius() {
      return f(this.#Q);
    }
    set connectionRadius(r) {
      G(this.#Q, r);
    }
    #J = /* @__PURE__ */ A(() => e.props.isValidConnection ?? (() => !0));
    get isValidConnection() {
      return f(this.#J);
    }
    set isValidConnection(r) {
      G(this.#J, r);
    }
    #$ = /* @__PURE__ */ A(() => e.props.selectNodesOnDrag ?? !0);
    get selectNodesOnDrag() {
      return f(this.#$);
    }
    set selectNodesOnDrag(r) {
      G(this.#$, r);
    }
    #ee = /* @__PURE__ */ A(() => e.props.defaultMarkerColor === void 0 ? "#b1b1b7" : e.props.defaultMarkerColor);
    get defaultMarkerColor() {
      return f(this.#ee);
    }
    set defaultMarkerColor(r) {
      G(this.#ee, r);
    }
    #te = /* @__PURE__ */ A(() => gv(e.edges, {
      defaultColor: this.defaultMarkerColor,
      id: this.flowId,
      defaultMarkerStart: this.defaultEdgeOptions.markerStart,
      defaultMarkerEnd: this.defaultEdgeOptions.markerEnd
    }));
    get markers() {
      return f(this.#te);
    }
    set markers(r) {
      G(this.#te, r);
    }
    #ne = /* @__PURE__ */ A(() => e.props.onlyRenderVisibleElements ?? !1);
    get onlyRenderVisibleElements() {
      return f(this.#ne);
    }
    set onlyRenderVisibleElements(r) {
      G(this.#ne, r);
    }
    #re = /* @__PURE__ */ A(() => e.props.onflowerror ?? Qg);
    get onerror() {
      return f(this.#re);
    }
    set onerror(r) {
      G(this.#re, r);
    }
    #oe = /* @__PURE__ */ A(() => e.props.ondelete);
    get ondelete() {
      return f(this.#oe);
    }
    set ondelete(r) {
      G(this.#oe, r);
    }
    #ie = /* @__PURE__ */ A(() => e.props.onbeforedelete);
    get onbeforedelete() {
      return f(this.#ie);
    }
    set onbeforedelete(r) {
      G(this.#ie, r);
    }
    #se = /* @__PURE__ */ A(() => e.props.onbeforeconnect);
    get onbeforeconnect() {
      return f(this.#se);
    }
    set onbeforeconnect(r) {
      G(this.#se, r);
    }
    #ae = /* @__PURE__ */ A(() => e.props.onconnect);
    get onconnect() {
      return f(this.#ae);
    }
    set onconnect(r) {
      G(this.#ae, r);
    }
    #le = /* @__PURE__ */ A(() => e.props.onconnectstart);
    get onconnectstart() {
      return f(this.#le);
    }
    set onconnectstart(r) {
      G(this.#le, r);
    }
    #ce = /* @__PURE__ */ A(() => e.props.onconnectend);
    get onconnectend() {
      return f(this.#ce);
    }
    set onconnectend(r) {
      G(this.#ce, r);
    }
    #ue = /* @__PURE__ */ A(() => e.props.onbeforereconnect);
    get onbeforereconnect() {
      return f(this.#ue);
    }
    set onbeforereconnect(r) {
      G(this.#ue, r);
    }
    #de = /* @__PURE__ */ A(() => e.props.onreconnect);
    get onreconnect() {
      return f(this.#de);
    }
    set onreconnect(r) {
      G(this.#de, r);
    }
    #fe = /* @__PURE__ */ A(() => e.props.onreconnectstart);
    get onreconnectstart() {
      return f(this.#fe);
    }
    set onreconnectstart(r) {
      G(this.#fe, r);
    }
    #he = /* @__PURE__ */ A(() => e.props.onreconnectend);
    get onreconnectend() {
      return f(this.#he);
    }
    set onreconnectend(r) {
      G(this.#he, r);
    }
    #ge = /* @__PURE__ */ A(() => e.props.clickConnect ?? !0);
    get clickConnect() {
      return f(this.#ge);
    }
    set clickConnect(r) {
      G(this.#ge, r);
    }
    #ve = /* @__PURE__ */ A(() => e.props.onclickconnectstart);
    get onclickconnectstart() {
      return f(this.#ve);
    }
    set onclickconnectstart(r) {
      G(this.#ve, r);
    }
    #pe = /* @__PURE__ */ A(() => e.props.onclickconnectend);
    get onclickconnectend() {
      return f(this.#pe);
    }
    set onclickconnectend(r) {
      G(this.#pe, r);
    }
    #me = /* @__PURE__ */ ue(null);
    get clickConnectStartHandle() {
      return f(this.#me);
    }
    set clickConnectStartHandle(r) {
      G(this.#me, r);
    }
    #ye = /* @__PURE__ */ A(() => e.props.onselectiondrag);
    get onselectiondrag() {
      return f(this.#ye);
    }
    set onselectiondrag(r) {
      G(this.#ye, r);
    }
    #_e = /* @__PURE__ */ A(() => e.props.onselectiondragstart);
    get onselectiondragstart() {
      return f(this.#_e);
    }
    set onselectiondragstart(r) {
      G(this.#_e, r);
    }
    #we = /* @__PURE__ */ A(() => e.props.onselectiondragstop);
    get onselectiondragstop() {
      return f(this.#we);
    }
    set onselectiondragstop(r) {
      G(this.#we, r);
    }
    resolveFitView = async () => {
      this.panZoom && (await Gg(
        {
          nodes: this.nodeLookup,
          width: this.width,
          height: this.height,
          panZoom: this.panZoom,
          minZoom: this.minZoom,
          maxZoom: this.maxZoom
        },
        this.fitViewOptions
      ), this.fitViewResolver?.resolve(!0), this.fitViewQueued = !1, this.fitViewOptions = void 0, this.fitViewResolver = null);
    };
    _prefersDark = new gp("(prefers-color-scheme: dark)", e.props.colorModeSSR === "dark");
    #be = /* @__PURE__ */ A(() => e.props.colorMode === "system" ? this._prefersDark.current ? "dark" : "light" : e.props.colorMode ?? "light");
    get colorMode() {
      return f(this.#be);
    }
    set colorMode(r) {
      G(this.#be, r);
    }
    constructor() {
    }
    resetStoreValues() {
      this.dragging = !1, this.selectionRect = null, this.selectionRectMode = null, this.selectionKeyPressed = !1, this.multiselectionKeyPressed = !1, this.deleteKeyPressed = !1, this.panActivationKeyPressed = !1, this.zoomActivationKeyPressed = !1, this._connection = si, this.clickConnectStartHandle = null, this.viewport = e.props.initialViewport ?? { x: 0, y: 0, zoom: 1 }, this.ariaLiveMessage = "";
    }
  }
  return new t();
}
function Mn() {
  const e = vi(ci);
  if (!e)
    throw new Error("To call useStore outside of <SvelteFlow /> you need to wrap your component in a <SvelteFlowProvider />");
  return e.getStore();
}
const ci = /* @__PURE__ */ Symbol();
function yp(e) {
  const t = mp(e);
  function n(N) {
    t.nodeTypes = {
      ...nc,
      ...N
    };
  }
  function r(N) {
    t.edgeTypes = {
      ...rc,
      ...N
    };
  }
  function o(N) {
    t.edges = cv(N, t.edges);
  }
  const i = (N, x = !1) => {
    t.nodes = t.nodes.map((E) => {
      if (t.connection.inProgress && t.connection.fromNode.id === E.id) {
        const S = t.nodeLookup.get(E.id);
        S && (t.connection = {
          ...t.connection,
          from: xn(S, t.connection.fromHandle, ae.Left, !0)
        });
      }
      const p = N.get(E.id);
      return p ? { ...E, position: p.position, dragging: x } : E;
    });
  };
  function s(N) {
    const { changes: x, updatedInternals: E } = Ev(N, t.nodeLookup, t.parentLookup, t.domNode, t.nodeOrigin, t.nodeExtent, t.zIndexMode);
    if (!E)
      return;
    mv(t.nodeLookup, t.parentLookup, {
      nodeOrigin: t.nodeOrigin,
      nodeExtent: t.nodeExtent,
      zIndexMode: t.zIndexMode
    }), t.fitViewQueued && t.resolveFitView();
    const p = /* @__PURE__ */ new Map();
    for (const S of x) {
      const m = t.nodeLookup.get(S.id)?.internals.userNode;
      if (!m)
        continue;
      const C = { ...m };
      switch (S.type) {
        case "dimensions": {
          const z = { ...C.measured, ...S.dimensions };
          S.setAttributes && (C.width = S.dimensions?.width ?? C.width, C.height = S.dimensions?.height ?? C.height), C.measured = z;
          break;
        }
        case "position":
          C.position = S.position ?? C.position;
          break;
      }
      p.set(S.id, C);
    }
    t.nodes = t.nodes.map((S) => p.get(S.id) ?? S);
  }
  function a(N) {
    const x = t.fitViewResolver ?? Promise.withResolvers();
    return t.fitViewQueued = !0, t.fitViewOptions = N, t.fitViewResolver = x, t.nodes = [...t.nodes], x.promise;
  }
  async function l(N, x, E) {
    const p = typeof E?.zoom < "u" ? E.zoom : t.maxZoom, S = t.panZoom;
    return S ? (await S.setViewport({
      x: t.width / 2 - N * p,
      y: t.height / 2 - x * p,
      zoom: p
    }, { duration: E?.duration, ease: E?.ease, interpolate: E?.interpolate }), Promise.resolve(!0)) : Promise.resolve(!1);
  }
  function c(N, x) {
    const E = t.panZoom;
    return E ? E.scaleBy(N, x) : Promise.resolve(!1);
  }
  function u(N) {
    return c(1.2, N);
  }
  function h(N) {
    return c(1 / 1.2, N);
  }
  function d(N) {
    const x = t.panZoom;
    x && (x.setScaleExtent([N, t.maxZoom]), t.minZoom = N);
  }
  function g(N) {
    const x = t.panZoom;
    x && (x.setScaleExtent([t.minZoom, N]), t.maxZoom = N);
  }
  function v(N) {
    const x = t.panZoom;
    x && (x.setTranslateExtent(N), t.translateExtent = N);
  }
  function _(N, x = null) {
    let E = !1;
    const p = N.map((S) => (x ? x.has(S.id) : !0) && S.selected ? (E = !0, { ...S, selected: !1 }) : S);
    return [E, p];
  }
  function b(N) {
    const x = N?.nodes ? new Set(N.nodes.map((z) => z.id)) : null, [E, p] = _(t.nodes, x);
    E && (t.nodes = p);
    const S = N?.edges ? new Set(N.edges.map((z) => z.id)) : null, [m, C] = _(t.edges, S);
    m && (t.edges = C);
  }
  function M(N) {
    const x = t.multiselectionKeyPressed;
    t.nodes = t.nodes.map((E) => {
      const p = N.includes(E.id), S = x && E.selected || p;
      return !!E.selected !== S ? { ...E, selected: S } : E;
    }), x || b({ nodes: [] });
  }
  function I(N) {
    const x = t.multiselectionKeyPressed;
    t.edges = t.edges.map((E) => {
      const p = N.includes(E.id), S = x && E.selected || p;
      return !!E.selected !== S ? { ...E, selected: S } : E;
    }), x || b({ edges: [] });
  }
  function P(N, x, E) {
    const p = t.nodeLookup.get(N);
    if (!p) {
      console.warn("012", vr.error012(N));
      return;
    }
    t.selectionRect = null, t.selectionRectMode = null, p.selected ? (x || p.selected && t.multiselectionKeyPressed) && (b({ nodes: [p], edges: [] }), requestAnimationFrame(() => E?.blur())) : M([N]);
  }
  function y(N) {
    const x = t.edgeLookup.get(N);
    if (!x) {
      console.warn("012", vr.error012(N));
      return;
    }
    (x.selectable || t.elementsSelectable && typeof x.selectable > "u") && (t.selectionRect = null, t.selectionRectMode = null, x.selected ? x.selected && t.multiselectionKeyPressed && b({ nodes: [], edges: [x] }) : I([N]));
  }
  function T(N, x) {
    const { nodeExtent: E, snapGrid: p, nodeOrigin: S, nodeLookup: m, nodesDraggable: C, onerror: z } = t, R = /* @__PURE__ */ new Map(), F = p?.[0] ?? 5, B = p?.[1] ?? 5, Y = N.x * F * x, Z = N.y * B * x;
    for (const k of m.values()) {
      if (!(k.selected && (k.draggable || C && typeof k.draggable > "u")))
        continue;
      let O = {
        x: k.internals.positionAbsolute.x + Y,
        y: k.internals.positionAbsolute.y + Z
      };
      p && (O = Mr(O, p));
      const { position: L, positionAbsolute: j } = zl({
        nodeId: k.id,
        nextPosition: O,
        nodeLookup: m,
        nodeExtent: E,
        nodeOrigin: S,
        onError: z
      });
      k.position = L, k.internals.positionAbsolute = j, R.set(k.id, k);
    }
    i(R);
  }
  function D(N) {
    return kv({
      delta: N,
      panZoom: t.panZoom,
      transform: [t.viewport.x, t.viewport.y, t.viewport.zoom],
      translateExtent: t.translateExtent,
      width: t.width,
      height: t.height
    });
  }
  const K = (N) => {
    t._connection = { ...N };
  };
  function V() {
    t._connection = si;
  }
  function W() {
    t.resetStoreValues(), b();
  }
  return Object.assign(t, {
    setNodeTypes: n,
    setEdgeTypes: r,
    addEdge: o,
    updateNodePositions: i,
    updateNodeInternals: s,
    zoomIn: u,
    zoomOut: h,
    fitView: a,
    setCenter: l,
    setMinZoom: d,
    setMaxZoom: g,
    setTranslateExtent: v,
    unselectNodesAndEdges: b,
    addSelectedNodes: M,
    addSelectedEdges: I,
    handleNodeSelection: P,
    handleEdgeSelection: y,
    moveSelectedNodes: T,
    panBy: D,
    updateConnection: K,
    cancelConnection: V,
    reset: W
  });
}
function _p(e, t) {
  const { minZoom: n, maxZoom: r, initialViewport: o, onPanZoomStart: i, onPanZoom: s, onPanZoomEnd: a, translateExtent: l, setPanZoomInstance: c, onDraggingChange: u, onTransformChange: h } = t, d = Bv({
    domNode: e,
    minZoom: n,
    maxZoom: r,
    translateExtent: l,
    viewport: o,
    onPanZoom: s,
    onPanZoomStart: i,
    onPanZoomEnd: a,
    onDraggingChange: u
  }), g = d.getViewport();
  return (o.x !== g.x || o.y !== g.y || o.zoom !== g.zoom) && h([g.x, g.y, g.zoom]), c(d), d.update(t), {
    update(v) {
      d.update(v);
    }
  };
}
var wp = /* @__PURE__ */ ne('<div class="svelte-flow__zoom svelte-flow__container"><!></div>');
function bp(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15), r = /* @__PURE__ */ A(() => n().panActivationKeyPressed || t.panOnDrag), o = /* @__PURE__ */ A(() => n().panActivationKeyPressed || t.panOnScroll);
  const { viewport: i } = n();
  let s = !1;
  Je(() => {
    !s && n().viewportInitialized && (t.oninit?.(), s = !0);
  });
  var a = wp(), l = te(a);
  it(l, () => t.children), Ke(a, (c, u) => _p?.(c, u), () => ({
    viewport: n().viewport,
    minZoom: n().minZoom,
    maxZoom: n().maxZoom,
    initialViewport: i,
    onDraggingChange: (c) => {
      n(n().dragging = c, !0);
    },
    setPanZoomInstance: (c) => {
      n(n().panZoom = c, !0);
    },
    onPanZoomStart: t.onmovestart,
    onPanZoom: t.onmove,
    onPanZoomEnd: t.onmoveend,
    zoomOnScroll: t.zoomOnScroll,
    zoomOnDoubleClick: t.zoomOnDoubleClick,
    zoomOnPinch: t.zoomOnPinch,
    panOnScroll: f(o),
    panOnDrag: f(r),
    panOnScrollSpeed: t.panOnScrollSpeed,
    panOnScrollMode: t.panOnScrollMode,
    zoomActivationKeyPressed: n().zoomActivationKeyPressed,
    preventScrolling: typeof t.preventScrolling == "boolean" ? t.preventScrolling : !0,
    noPanClassName: n().noPanClass,
    noWheelClassName: n().noWheelClass,
    userSelectionActive: !!n().selectionRect,
    translateExtent: n().translateExtent,
    lib: "svelte",
    paneClickDistance: t.paneClickDistance,
    selectionOnDrag: t.selectionOnDrag,
    onTransformChange: (c) => {
      n(n().viewport = { x: c[0], y: c[1], zoom: c[2] }, !0);
    },
    connectionInProgress: n().connection.inProgress
  })), q(e, a), pe();
}
function $s(e, t) {
  return (n) => {
    n.target === t && e?.(n);
  };
}
function ea(e) {
  return (t) => {
    const n = e.has(t.id);
    return !!t.selected !== n ? { ...t, selected: n } : t;
  };
}
function ta(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
var xp = /* @__PURE__ */ ne("<div><!></div>");
function Ep(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15), r = ee(t, "panOnDrag", 3, !0), o = ee(t, "paneClickDistance", 3, 1), i, s = null, a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ A(() => n().panActivationKeyPressed || r()), u = /* @__PURE__ */ A(() => n().selectionKeyPressed || !!n().selectionRect || t.selectionOnDrag && f(c) !== !0), h = /* @__PURE__ */ A(() => n().elementsSelectable && (f(u) || n().selectionRectMode === "user")), d = !1;
  function g(V) {
    if (s = i?.getBoundingClientRect(), !s) return;
    const W = V.target === i, H = !W && !!V.target.closest(".nokey"), N = t.selectionOnDrag && W || n().selectionKeyPressed;
    if (H || !f(u) || !N || V.button !== 0 || !V.isPrimary)
      return;
    V.target?.setPointerCapture?.(V.pointerId), d = !1;
    const { x, y: E } = mt(V, s);
    n(n().selectionRect = { width: 0, height: 0, startX: x, startY: E, x, y: E }, !0), W || (V.stopPropagation(), V.preventDefault());
  }
  function v(V) {
    if (!f(u) || !s || !n().selectionRect)
      return;
    const W = mt(V, s), { startX: H = 0, startY: N = 0 } = n().selectionRect;
    if (!d) {
      const m = n().selectionKeyPressed ? 0 : o();
      if (Math.hypot(W.x - H, W.y - N) <= m)
        return;
      n().unselectNodesAndEdges(), t.onselectionstart?.(V);
    }
    d = !0;
    const x = {
      ...n().selectionRect,
      x: W.x < H ? W.x : H,
      y: W.y < N ? W.y : N,
      width: Math.abs(W.x - H),
      height: Math.abs(W.y - N)
    }, E = a, p = l;
    a = new Set(Bi(
      n().nodeLookup,
      x,
      [
        n().viewport.x,
        n().viewport.y,
        n().viewport.zoom
      ],
      n().selectionMode === ro.Partial,
      !0
    ).map((m) => m.id));
    const S = n().defaultEdgeOptions.selectable ?? !0;
    l = /* @__PURE__ */ new Set();
    for (const m of a) {
      const C = n().connectionLookup.get(m);
      if (C)
        for (const { edgeId: z } of C.values()) {
          const R = n().edgeLookup.get(z);
          R && (R.selectable ?? S) && l.add(z);
        }
    }
    ta(E, a) || n(n().nodes = n().nodes.map(ea(a)), !0), ta(p, l) || n(n().edges = n().edges.map(ea(l)), !0), n(n().selectionRectMode = "user", !0), n(n().selectionRect = x, !0);
  }
  function _(V) {
    V.button === 0 && (V.target?.releasePointerCapture?.(V.pointerId), !d && V.target === i && I?.(V), n(n().selectionRect = null, !0), d && n(n().selectionRectMode = a.size > 0 ? "nodes" : null, !0), d && t.onselectionend?.(V));
  }
  const b = (V) => {
    if (Array.isArray(f(c)) && f(c).includes(2)) {
      V.preventDefault();
      return;
    }
    t.onpanecontextmenu?.({ event: V });
  }, M = (V) => {
    d && (V.stopPropagation(), d = !1);
  };
  function I(V) {
    if (d || n().connection.inProgress) {
      d = !1;
      return;
    }
    t.onpaneclick?.({ event: V }), n().unselectNodesAndEdges(), n(n().selectionRectMode = null, !0), n(n().selectionRect = null, !0);
  }
  var P = xp();
  let y;
  var T = /* @__PURE__ */ A(() => f(h) ? void 0 : $s(I, i));
  P.__click = function(...V) {
    f(T)?.apply(this, V);
  }, P.__pointermove = function(...V) {
    (f(h) ? v : void 0)?.apply(this, V);
  }, P.__pointerup = function(...V) {
    (f(h) ? _ : void 0)?.apply(this, V);
  };
  var D = /* @__PURE__ */ A(() => $s(b, i));
  P.__contextmenu = function(...V) {
    f(D)?.apply(this, V);
  };
  var K = te(P);
  it(K, () => t.children), Qn(P, (V) => i = V, () => i), se((V) => y = Fe(P, 1, "svelte-flow__pane svelte-flow__container", null, y, V), [
    () => ({
      draggable: r() === !0 || Array.isArray(r()) && r().includes(0),
      dragging: n().dragging,
      selection: f(u)
    })
  ]), qr(
    "pointerdown",
    P,
    function(...V) {
      (f(h) ? g : void 0)?.apply(this, V);
    },
    !0
  ), qr(
    "click",
    P,
    function(...V) {
      (f(h) ? M : void 0)?.apply(this, V);
    },
    !0
  ), q(e, P), pe();
}
go(["click", "pointermove", "pointerup", "contextmenu"]);
var kp = /* @__PURE__ */ ne('<div class="svelte-flow__viewport xyflow__viewport svelte-flow__container"><!></div>');
function Np(e, t) {
  ve(t, !0);
  var n = kp();
  let r;
  var o = te(n);
  it(o, () => t.children), se(() => r = at(n, "", r, {
    transform: `translate(${t.store.viewport.x ?? ""}px, ${t.store.viewport.y ?? ""}px) scale(${t.store.viewport.zoom ?? ""})`
  })), q(e, n), pe();
}
function oc(e, t) {
  const { store: n, onDrag: r, onDragStart: o, onDragStop: i, onNodeMouseDown: s } = t, a = Mv({
    onDrag: r,
    onDragStart: o,
    onDragStop: i,
    onNodeMouseDown: s,
    getStoreItems: () => {
      const { snapGrid: c, viewport: u } = n;
      return {
        nodes: n.nodes,
        nodeLookup: n.nodeLookup,
        edges: n.edges,
        nodeExtent: n.nodeExtent,
        snapGrid: c || [0, 0],
        snapToGrid: !!c,
        nodeOrigin: n.nodeOrigin,
        multiSelectionActive: n.multiselectionKeyPressed,
        domNode: n.domNode,
        transform: [u.x, u.y, u.zoom],
        autoPanOnNodeDrag: n.autoPanOnNodeDrag,
        nodesDraggable: n.nodesDraggable,
        selectNodesOnDrag: n.selectNodesOnDrag,
        nodeDragThreshold: n.nodeDragThreshold,
        unselectNodesAndEdges: n.unselectNodesAndEdges,
        updateNodePositions: n.updateNodePositions,
        onSelectionDrag: n.onselectiondrag,
        onSelectionDragStart: n.onselectiondragstart,
        onSelectionDragStop: n.onselectiondragstop,
        panBy: n.panBy
      };
    }
  });
  function l(c, u) {
    if (u.disabled) {
      a.destroy();
      return;
    }
    a.update({
      domNode: c,
      noDragClassName: u.noDragClass,
      handleSelector: u.handleSelector,
      nodeId: u.nodeId,
      isSelectable: u.isSelectable,
      nodeClickDistance: u.nodeClickDistance
    });
  }
  return l(e, t), {
    update(c) {
      l(e, c);
    },
    destroy() {
      a.destroy();
    }
  };
}
var Sp = /* @__PURE__ */ ne('<div aria-live="assertive" aria-atomic="true" class="a11y-live-msg svelte-13pq11u"> </div>'), Cp = /* @__PURE__ */ ne('<div class="a11y-hidden svelte-13pq11u"> </div> <div class="a11y-hidden svelte-13pq11u"> </div> <!>', 1);
function Mp(e, t) {
  ve(t, !0);
  var n = Cp(), r = ie(n), o = te(r), i = J(r, 2), s = te(i), a = J(i, 2);
  {
    var l = (c) => {
      var u = Sp(), h = te(u);
      se(() => {
        he(u, "id", `${Ip}-${t.store.flowId}`), le(h, t.store.ariaLiveMessage);
      }), q(c, u);
    };
    oe(a, (c) => {
      t.store.disableKeyboardA11y || c(l);
    });
  }
  se(() => {
    he(r, "id", `${ic}-${t.store.flowId}`), le(o, t.store.disableKeyboardA11y ? t.store.ariaLabelConfig["node.a11yDescription.default"] : t.store.ariaLabelConfig["node.a11yDescription.keyboardDisabled"]), he(i, "id", `${sc}-${t.store.flowId}`), le(s, t.store.ariaLabelConfig["edge.a11yDescription.default"]);
  }), q(e, n), pe();
}
const ic = "svelte-flow__node-desc", sc = "svelte-flow__edge-desc", Ip = "svelte-flow__aria-live";
var Pp = /* @__PURE__ */ ne("<div><!></div>");
function Op(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15), r = /* @__PURE__ */ A(() => Ve(t.node.data, () => ({}), !0)), o = /* @__PURE__ */ A(() => Ve(t.node.selected, !1)), i = /* @__PURE__ */ A(() => t.node.draggable), s = /* @__PURE__ */ A(() => t.node.selectable), a = /* @__PURE__ */ A(() => Ve(t.node.deletable, !0)), l = /* @__PURE__ */ A(() => t.node.connectable), c = /* @__PURE__ */ A(() => t.node.focusable), u = /* @__PURE__ */ A(() => Ve(t.node.hidden, !1)), h = /* @__PURE__ */ A(() => Ve(t.node.dragging, !1)), d = /* @__PURE__ */ A(() => Ve(t.node.style, "")), g = /* @__PURE__ */ A(() => t.node.class), v = /* @__PURE__ */ A(() => Ve(t.node.type, "default")), _ = /* @__PURE__ */ A(() => t.node.parentId), b = /* @__PURE__ */ A(() => t.node.sourcePosition), M = /* @__PURE__ */ A(() => t.node.targetPosition), I = /* @__PURE__ */ A(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).width), P = /* @__PURE__ */ A(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).height), y = /* @__PURE__ */ A(() => t.node.initialWidth), T = /* @__PURE__ */ A(() => t.node.initialHeight), D = /* @__PURE__ */ A(() => t.node.width), K = /* @__PURE__ */ A(() => t.node.height), V = /* @__PURE__ */ A(() => t.node.dragHandle), W = /* @__PURE__ */ A(() => Ve(t.node.internals.z, 0)), H = /* @__PURE__ */ A(() => t.node.internals.positionAbsolute.x), N = /* @__PURE__ */ A(() => t.node.internals.positionAbsolute.y), x = /* @__PURE__ */ A(() => t.node.internals.userNode), { id: E } = t.node, p = /* @__PURE__ */ A(() => f(i) ?? n().nodesDraggable), S = /* @__PURE__ */ A(() => f(s) ?? n().elementsSelectable), m = /* @__PURE__ */ A(() => f(l) ?? n().nodesConnectable), C = /* @__PURE__ */ A(() => ev(t.node)), z = /* @__PURE__ */ A(() => !!t.node.internals.handleBounds), R = /* @__PURE__ */ A(() => f(C) && f(z)), F = /* @__PURE__ */ A(() => f(c) ?? n().nodesFocusable);
  function B(ye) {
    return n().parentLookup.has(ye);
  }
  let Y = /* @__PURE__ */ A(() => B(E)), Z = /* @__PURE__ */ ue(null), k = null, w = f(v), O = f(b), L = f(M), j = /* @__PURE__ */ A(() => n().nodeTypes[f(v)] ?? ec), X = /* @__PURE__ */ A(() => n().ariaLabelConfig), U = {
    get value() {
      return f(m);
    }
  };
  Kv(E), Zv(U);
  let Q = /* @__PURE__ */ A(() => {
    const ye = f(I) === void 0 ? f(D) ?? f(y) : f(D), Me = f(P) === void 0 ? f(K) ?? f(T) : f(K);
    if (!(ye === void 0 && Me === void 0 && f(d) === void 0))
      return `${f(d)};${ye ? `width:${At(ye)};` : ""}${Me ? `height:${At(Me)};` : ""}`;
  });
  Je(() => {
    (f(v) !== w || f(b) !== O || f(M) !== L) && f(Z) !== null && requestAnimationFrame(() => {
      f(Z) !== null && n().updateNodeInternals(/* @__PURE__ */ new Map([[E, { id: E, nodeElement: f(Z), force: !0 }]]));
    }), w = f(v), O = f(b), L = f(M);
  }), Je(() => {
    t.resizeObserver && (!f(R) || f(Z) !== k) && (k && t.resizeObserver.unobserve(k), f(Z) && t.resizeObserver.observe(f(Z)), k = f(Z));
  }), Ii(() => {
    k && t.resizeObserver?.unobserve(k);
  });
  function ce(ye) {
    f(S) && (!n().selectNodesOnDrag || !f(p) || n().nodeDragThreshold > 0) && n().handleNodeSelection(E), t.onnodeclick?.({ node: f(x), event: ye });
  }
  function me(ye) {
    if (!(Fl(ye) || n().disableKeyboardA11y))
      if (Tl.includes(ye.key) && f(S)) {
        const Me = ye.key === "Escape";
        n().handleNodeSelection(E, Me, f(Z));
      } else f(p) && t.node.selected && Object.prototype.hasOwnProperty.call(lo, ye.key) && (ye.preventDefault(), n(
        n().ariaLiveMessage = f(X)["node.a11yDescription.ariaLiveMessage"]({
          direction: ye.key.replace("Arrow", "").toLowerCase(),
          x: ~~t.node.internals.positionAbsolute.x,
          y: ~~t.node.internals.positionAbsolute.y
        }),
        !0
      ), n().moveSelectedNodes(lo[ye.key], ye.shiftKey ? 4 : 1));
  }
  const be = () => {
    if (n().disableKeyboardA11y || !n().autoPanOnNodeFocus || !f(Z)?.matches(":focus-visible"))
      return;
    const { width: ye, height: Me, viewport: ut } = n();
    Bi(/* @__PURE__ */ new Map([[E, t.node]]), { x: 0, y: 0, width: ye, height: Me }, [ut.x, ut.y, ut.zoom], !0).length > 0 || n().setCenter(t.node.position.x + (t.node.measured.width ?? 0) / 2, t.node.position.y + (t.node.measured.height ?? 0) / 2, { zoom: ut.zoom });
  };
  var xe = Oe(), He = ie(xe);
  {
    var ct = (ye) => {
      var Me = Pp();
      ln(Me, () => ({
        "data-id": E,
        class: [
          "svelte-flow__node",
          `svelte-flow__node-${f(v)}`,
          f(g)
        ],
        style: f(Q),
        onclick: ce,
        onpointerenter: t.onnodepointerenter ? (ke) => t.onnodepointerenter({ node: f(x), event: ke }) : void 0,
        onpointerleave: t.onnodepointerleave ? (ke) => t.onnodepointerleave({ node: f(x), event: ke }) : void 0,
        onpointermove: t.onnodepointermove ? (ke) => t.onnodepointermove({ node: f(x), event: ke }) : void 0,
        oncontextmenu: t.onnodecontextmenu ? (ke) => t.onnodecontextmenu({ node: f(x), event: ke }) : void 0,
        onkeydown: f(F) ? me : void 0,
        onfocus: f(F) ? be : void 0,
        tabIndex: f(F) ? 0 : void 0,
        role: t.node.ariaRole ?? (f(F) ? "group" : void 0),
        "aria-roledescription": "node",
        "aria-describedby": n().disableKeyboardA11y ? void 0 : `${ic}-${n().flowId}`,
        ...t.node.domAttributes,
        [Jt]: {
          dragging: f(h),
          selected: f(o),
          draggable: f(p),
          connectable: f(m),
          selectable: f(S),
          nopan: f(p),
          parent: f(Y)
        },
        [Lt]: {
          "z-index": f(W),
          transform: `translate(${f(H) ?? ""}px, ${f(N) ?? ""}px)`,
          visibility: f(C) ? "visible" : "hidden"
        }
      }));
      var ut = te(Me);
      Oi(ut, () => f(j), (ke, Ge) => {
        Ge(ke, {
          get data() {
            return f(r);
          },
          get id() {
            return E;
          },
          get selected() {
            return f(o);
          },
          get selectable() {
            return f(S);
          },
          get deletable() {
            return f(a);
          },
          get sourcePosition() {
            return f(b);
          },
          get targetPosition() {
            return f(M);
          },
          get zIndex() {
            return f(W);
          },
          get dragging() {
            return f(h);
          },
          get draggable() {
            return f(p);
          },
          get dragHandle() {
            return f(V);
          },
          get parentId() {
            return f(_);
          },
          get type() {
            return f(v);
          },
          get isConnectable() {
            return f(m);
          },
          get positionAbsoluteX() {
            return f(H);
          },
          get positionAbsoluteY() {
            return f(N);
          },
          get width() {
            return f(D);
          },
          get height() {
            return f(K);
          }
        });
      }), Ke(Me, (ke, Ge) => oc?.(ke, Ge), () => ({
        nodeId: E,
        isSelectable: f(S),
        disabled: !f(p),
        handleSelector: f(V),
        noDragClass: n().noDragClass,
        nodeClickDistance: t.nodeClickDistance,
        onNodeMouseDown: n().handleNodeSelection,
        onDrag: (ke, Ge, dt, xt) => {
          t.onnodedrag?.({ event: ke, targetNode: dt, nodes: xt });
        },
        onDragStart: (ke, Ge, dt, xt) => {
          t.onnodedragstart?.({ event: ke, targetNode: dt, nodes: xt });
        },
        onDragStop: (ke, Ge, dt, xt) => {
          t.onnodedragstop?.({ event: ke, targetNode: dt, nodes: xt });
        },
        store: n()
      })), Qn(Me, (ke) => G(Z, ke), () => f(Z)), q(ye, Me);
    };
    oe(He, (ye) => {
      f(u) || ye(ct);
    });
  }
  q(e, xe), pe();
}
var Ap = /* @__PURE__ */ ne('<div class="svelte-flow__nodes"></div>');
function Tp(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15);
  const r = typeof ResizeObserver > "u" ? null : new ResizeObserver((i) => {
    const s = /* @__PURE__ */ new Map();
    i.forEach((a) => {
      const l = a.target.getAttribute("data-id");
      s.set(l, { id: l, nodeElement: a.target, force: !0 });
    }), n().updateNodeInternals(s);
  });
  Ii(() => {
    r?.disconnect();
  });
  var o = Ap();
  vo(o, 21, () => n().visible.nodes.values(), (i) => i.id, (i, s) => {
    Op(i, {
      get node() {
        return f(s);
      },
      get resizeObserver() {
        return r;
      },
      get nodeClickDistance() {
        return t.nodeClickDistance;
      },
      get onnodeclick() {
        return t.onnodeclick;
      },
      get onnodepointerenter() {
        return t.onnodepointerenter;
      },
      get onnodepointermove() {
        return t.onnodepointermove;
      },
      get onnodepointerleave() {
        return t.onnodepointerleave;
      },
      get onnodedrag() {
        return t.onnodedrag;
      },
      get onnodedragstart() {
        return t.onnodedragstart;
      },
      get onnodedragstop() {
        return t.onnodedragstop;
      },
      get onnodecontextmenu() {
        return t.onnodecontextmenu;
      },
      get store() {
        return n();
      },
      set store(a) {
        n(a);
      }
    });
  }), q(e, o), pe();
}
var Dp = /* @__PURE__ */ Re('<svg class="svelte-flow__edge-wrapper"><g><!></g></svg>');
function zp(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => t.edge.id), r = /* @__PURE__ */ A(() => t.edge.source), o = /* @__PURE__ */ A(() => t.edge.target), i = /* @__PURE__ */ A(() => t.edge.sourceX), s = /* @__PURE__ */ A(() => t.edge.sourceY), a = /* @__PURE__ */ A(() => t.edge.targetX), l = /* @__PURE__ */ A(() => t.edge.targetY), c = /* @__PURE__ */ A(() => t.edge.sourcePosition), u = /* @__PURE__ */ A(() => t.edge.targetPosition), h = /* @__PURE__ */ A(() => Ve(t.edge.animated, !1)), d = /* @__PURE__ */ A(() => Ve(t.edge.selected, !1)), g = /* @__PURE__ */ A(() => t.edge.label), v = /* @__PURE__ */ A(() => t.edge.labelStyle), _ = /* @__PURE__ */ A(() => Ve(t.edge.data, () => ({}), !0)), b = /* @__PURE__ */ A(() => t.edge.style), M = /* @__PURE__ */ A(() => t.edge.interactionWidth), I = /* @__PURE__ */ A(() => Ve(t.edge.type, "default")), P = /* @__PURE__ */ A(() => t.edge.sourceHandle), y = /* @__PURE__ */ A(() => t.edge.targetHandle), T = /* @__PURE__ */ A(() => t.edge.markerStart), D = /* @__PURE__ */ A(() => t.edge.markerEnd), K = /* @__PURE__ */ A(() => t.edge.selectable), V = /* @__PURE__ */ A(() => t.edge.focusable), W = /* @__PURE__ */ A(() => Ve(t.edge.deletable, !0)), H = /* @__PURE__ */ A(() => t.edge.hidden), N = /* @__PURE__ */ A(() => t.edge.zIndex), x = /* @__PURE__ */ A(() => t.edge.class), E = /* @__PURE__ */ A(() => t.edge.ariaLabel);
  Xv(f(n));
  let p = null, S = /* @__PURE__ */ A(() => f(K) ?? t.store.elementsSelectable), m = /* @__PURE__ */ A(() => f(V) ?? t.store.edgesFocusable), C = /* @__PURE__ */ A(() => t.store.edgeTypes[f(I)] ?? tc), z = /* @__PURE__ */ A(() => f(T) ? `url('#${li(f(T), t.store.flowId)}')` : void 0), R = /* @__PURE__ */ A(() => f(D) ? `url('#${li(f(D), t.store.flowId)}')` : void 0);
  function F(O) {
    const L = t.store.edgeLookup.get(f(n));
    L && (f(S) && t.store.handleEdgeSelection(f(n)), t.onedgeclick?.({ event: O, edge: L }));
  }
  function B(O, L) {
    const j = t.store.edgeLookup.get(f(n));
    j && L({ event: O, edge: j });
  }
  function Y(O) {
    if (!t.store.disableKeyboardA11y && Tl.includes(O.key) && f(S)) {
      const { unselectNodesAndEdges: L, addSelectedEdges: j } = t.store;
      O.key === "Escape" ? (p?.blur(), L({ edges: [t.edge] })) : j([f(n)]);
    }
  }
  var Z = Oe(), k = ie(Z);
  {
    var w = (O) => {
      var L = Dp();
      let j;
      var X = te(L);
      ln(X, () => ({
        class: ["svelte-flow__edge", f(x)],
        "data-id": f(n),
        onclick: F,
        oncontextmenu: t.onedgecontextmenu ? (Q) => {
          B(Q, t.onedgecontextmenu);
        } : void 0,
        onpointerenter: t.onedgepointerenter ? (Q) => {
          B(Q, t.onedgepointerenter);
        } : void 0,
        onpointerleave: t.onedgepointerleave ? (Q) => {
          B(Q, t.onedgepointerleave);
        } : void 0,
        "aria-label": f(E) === null ? void 0 : f(E) ? f(E) : `Edge from ${f(r)} to ${f(o)}`,
        "aria-describedby": f(m) ? `${sc}-${t.store.flowId}` : void 0,
        role: t.edge.ariaRole ?? (f(m) ? "group" : "img"),
        "aria-roledescription": "edge",
        onkeydown: f(m) ? Y : void 0,
        tabindex: f(m) ? 0 : void 0,
        ...t.edge.domAttributes,
        [Jt]: {
          animated: f(h),
          selected: f(d),
          selectable: f(S)
        }
      }));
      var U = te(X);
      Oi(U, () => f(C), (Q, ce) => {
        ce(Q, {
          get id() {
            return f(n);
          },
          get source() {
            return f(r);
          },
          get target() {
            return f(o);
          },
          get sourceX() {
            return f(i);
          },
          get sourceY() {
            return f(s);
          },
          get targetX() {
            return f(a);
          },
          get targetY() {
            return f(l);
          },
          get sourcePosition() {
            return f(c);
          },
          get targetPosition() {
            return f(u);
          },
          get animated() {
            return f(h);
          },
          get selected() {
            return f(d);
          },
          get label() {
            return f(g);
          },
          get labelStyle() {
            return f(v);
          },
          get data() {
            return f(_);
          },
          get style() {
            return f(b);
          },
          get interactionWidth() {
            return f(M);
          },
          get selectable() {
            return f(S);
          },
          get deletable() {
            return f(W);
          },
          get type() {
            return f(I);
          },
          get sourceHandleId() {
            return f(P);
          },
          get targetHandleId() {
            return f(y);
          },
          get markerStart() {
            return f(z);
          },
          get markerEnd() {
            return f(R);
          }
        });
      }), Qn(X, (Q) => p = Q, () => p), se(() => j = at(L, "", j, { "z-index": f(N) })), q(O, L);
    };
    oe(k, (O) => {
      f(H) || O(w);
    });
  }
  q(e, Z), pe();
}
nu();
var Rp = /* @__PURE__ */ Re("<defs></defs>");
function Lp(e, t) {
  ve(t, !1);
  const n = Mn();
  td();
  var r = Rp();
  vo(r, 5, () => n.markers, (o) => o.id, (o, i) => {
    Bp(o, An(() => f(i)));
  }), q(e, r), pe();
}
var Hp = /* @__PURE__ */ Re('<polyline class="arrow" fill="none" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4"></polyline>'), Vp = /* @__PURE__ */ Re('<polyline class="arrowclosed" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4 -5,-4"></polyline>'), Fp = /* @__PURE__ */ Re('<marker class="svelte-flow__arrowhead" viewBox="-10 -10 20 20" refX="0" refY="0"><!></marker>');
function Bp(e, t) {
  ve(t, !0);
  let n = ee(t, "width", 3, 12.5), r = ee(t, "height", 3, 12.5), o = ee(t, "markerUnits", 3, "strokeWidth"), i = ee(t, "orient", 3, "auto-start-reverse"), s = ee(t, "color", 3, "none");
  var a = Fp(), l = te(a);
  {
    var c = (h) => {
      var d = Hp();
      let g;
      se(() => {
        he(d, "stroke-width", t.strokeWidth), g = at(d, "", g, { stroke: s() });
      }), q(h, d);
    }, u = (h) => {
      var d = Oe(), g = ie(d);
      {
        var v = (_) => {
          var b = Vp();
          let M;
          se(() => {
            he(b, "stroke-width", t.strokeWidth), M = at(b, "", M, { stroke: s(), fill: s() });
          }), q(_, b);
        };
        oe(
          g,
          (_) => {
            t.type === oo.ArrowClosed && _(v);
          },
          !0
        );
      }
      q(h, d);
    };
    oe(l, (h) => {
      t.type === oo.Arrow ? h(c) : h(u, !1);
    });
  }
  se(() => {
    he(a, "id", t.id), he(a, "markerWidth", `${n()}`), he(a, "markerHeight", `${r()}`), he(a, "markerUnits", o()), he(a, "orient", i());
  }), q(e, a), pe();
}
var jp = /* @__PURE__ */ ne('<div class="svelte-flow__edges"><svg class="svelte-flow__marker"><!></svg> <!></div>');
function Kp(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15);
  var r = jp(), o = te(r), i = te(o);
  Lp(i, {});
  var s = J(o, 2);
  vo(s, 17, () => n().visible.edges.values(), (a) => a.id, (a, l) => {
    zp(a, {
      get edge() {
        return f(l);
      },
      get onedgeclick() {
        return t.onedgeclick;
      },
      get onedgecontextmenu() {
        return t.onedgecontextmenu;
      },
      get onedgepointerenter() {
        return t.onedgepointerenter;
      },
      get onedgepointerleave() {
        return t.onedgepointerleave;
      },
      get store() {
        return n();
      },
      set store(c) {
        n(c);
      }
    });
  }), q(e, r), pe();
}
var Yp = /* @__PURE__ */ ne('<div class="svelte-flow__selection svelte-1vr3gfi"></div>');
function ac(e, t) {
  ve(t, !0);
  let n = ee(t, "x", 3, 0), r = ee(t, "y", 3, 0), o = ee(t, "width", 3, 0), i = ee(t, "height", 3, 0), s = ee(t, "isVisible", 3, !0);
  var a = Oe(), l = ie(a);
  {
    var c = (u) => {
      var h = Yp();
      let d;
      se((g) => d = at(h, "", d, g), [
        () => ({
          width: typeof o() == "string" ? o() : At(o()),
          height: typeof i() == "string" ? i() : At(i()),
          transform: `translate(${n()}px, ${r()}px)`
        })
      ]), q(u, h);
    };
    oe(l, (u) => {
      s() && u(c);
    });
  }
  q(e, a), pe();
}
var Zp = /* @__PURE__ */ ne("<div><!></div>");
function Wp(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ ue(void 0);
  Je(() => {
    t.store.disableKeyboardA11y || f(n)?.focus({ preventScroll: !0 });
  });
  let r = /* @__PURE__ */ A(() => {
    if (t.store.selectionRectMode === "nodes") {
      t.store.nodes;
      const u = bo(t.store.nodeLookup, { filter: (h) => !!h.selected });
      if (u.width > 0 && u.height > 0)
        return u;
    }
    return null;
  });
  function o(u) {
    const h = t.store.nodes.filter((d) => d.selected);
    t.onselectioncontextmenu?.({ nodes: h, event: u });
  }
  function i(u) {
    const h = t.store.nodes.filter((d) => d.selected);
    t.onselectionclick?.({ nodes: h, event: u });
  }
  function s(u) {
    Object.prototype.hasOwnProperty.call(lo, u.key) && (u.preventDefault(), t.store.moveSelectedNodes(lo[u.key], u.shiftKey ? 4 : 1));
  }
  var a = Oe(), l = ie(a);
  {
    var c = (u) => {
      var h = Zp();
      h.__contextmenu = o, h.__click = i, h.__keydown = function(...v) {
        (t.store.disableKeyboardA11y ? void 0 : s)?.apply(this, v);
      };
      let d;
      var g = te(h);
      ac(g, { width: "100%", height: "100%", x: 0, y: 0 }), Ke(h, (v, _) => oc?.(v, _), () => ({
        disabled: !1,
        store: t.store,
        onDrag: (v, _, b, M) => {
          t.onnodedrag?.({ event: v, targetNode: null, nodes: M });
        },
        onDragStart: (v, _, b, M) => {
          t.onnodedragstart?.({ event: v, targetNode: null, nodes: M });
        },
        onDragStop: (v, _, b, M) => {
          t.onnodedragstop?.({ event: v, targetNode: null, nodes: M });
        }
      })), Qn(h, (v) => G(n, v), () => f(n)), se(
        (v) => {
          Fe(h, 1, Nn(["svelte-flow__selection-wrapper", t.store.noPanClass]), "svelte-sf2y5e"), he(h, "role", t.store.disableKeyboardA11y ? void 0 : "button"), he(h, "tabindex", t.store.disableKeyboardA11y ? void 0 : -1), d = at(h, "", d, v);
        },
        [
          () => ({
            width: At(f(r).width),
            height: At(f(r).height),
            transform: `translate(${f(r).x ?? ""}px, ${f(r).y ?? ""}px)`
          })
        ]
      ), q(u, h);
    };
    oe(l, (u) => {
      t.store.selectionRectMode === "nodes" && f(r) && Ft(f(r).x) && Ft(f(r).y) && u(c);
    });
  }
  q(e, a), pe();
}
go(["contextmenu", "click", "keydown"]);
function Xp(e) {
  switch (e) {
    case "ctrl":
      return 8;
    case "shift":
      return 4;
    case "alt":
      return 2;
    case "meta":
      return 1;
  }
}
function Et(e, t) {
  let { enabled: n = !0, trigger: r, type: o = "keydown" } = t;
  function i(a) {
    const l = Array.isArray(r) ? r : [r], c = [a.metaKey, a.altKey, a.shiftKey, a.ctrlKey].reduce(
      (u, h, d) => h ? u | 1 << d : u,
      0
    );
    for (const u of l) {
      const h = {
        preventDefault: !1,
        enabled: !0,
        ...u
      }, { modifier: d, key: g, callback: v, preventDefault: _, enabled: b } = h;
      if (b) {
        if (a.key !== g) continue;
        if (d === null || d === !1) {
          if (c !== 0) continue;
        } else if (d !== void 0 && d?.[0]?.length > 0) {
          const I = Array.isArray(d) ? d : [d];
          let P = !1;
          for (const y of I)
            if ((Array.isArray(y) ? y : [y]).reduce(
              (D, K) => D | Xp(K),
              0
            ) === c) {
              P = !0;
              break;
            }
          if (!P) continue;
        }
        _ && a.preventDefault();
        const M = {
          node: e,
          trigger: h,
          originalEvent: a
        };
        e.dispatchEvent(new CustomEvent("shortcut", { detail: M })), v?.(M);
      }
    }
  }
  let s;
  return n && (s = Xo(e, o, i)), {
    update: (a) => {
      const { enabled: l = !0, type: c = "keydown" } = a;
      n && (!l || o !== c) ? s?.() : !n && l && (s = Xo(e, c, i)), n = l, o = c, r = a.trigger;
    },
    destroy: () => {
      s?.();
    }
  };
}
function Gp() {
  const e = /* @__PURE__ */ A(Mn), t = (i) => {
    const s = Qs(i) ? i : f(e).nodeLookup.get(i.id), a = s.parentId ? tv(s.position, s.measured, s.parentId, f(e).nodeLookup, f(e).nodeOrigin) : s.position, l = {
      ...s,
      position: a,
      width: s.measured?.width ?? s.width,
      height: s.measured?.height ?? s.height
    };
    return Xn(l);
  };
  function n(i, s, a = { replace: !1 }) {
    f(e).nodes = We(() => f(e).nodes).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a?.replace && Qs(c) ? c : { ...l, ...c };
      }
      return l;
    });
  }
  function r(i, s, a = { replace: !1 }) {
    f(e).edges = We(() => f(e).edges).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a.replace && rp(c) ? c : { ...l, ...c };
      }
      return l;
    });
  }
  const o = (i) => f(e).nodeLookup.get(i);
  return {
    zoomIn: f(e).zoomIn,
    zoomOut: f(e).zoomOut,
    getInternalNode: o,
    getNode: (i) => o(i)?.internals.userNode,
    getNodes: (i) => i === void 0 ? f(e).nodes : na(f(e).nodeLookup, i),
    getEdge: (i) => f(e).edgeLookup.get(i),
    getEdges: (i) => i === void 0 ? f(e).edges : na(f(e).edgeLookup, i),
    setZoom: (i, s) => {
      const a = f(e).panZoom;
      return a ? a.scaleTo(i, { duration: s?.duration }) : Promise.resolve(!1);
    },
    getZoom: () => f(e).viewport.zoom,
    setViewport: async (i, s) => {
      const a = f(e).viewport;
      return f(e).panZoom ? (await f(e).panZoom.setViewport(
        {
          x: i.x ?? a.x,
          y: i.y ?? a.y,
          zoom: i.zoom ?? a.zoom
        },
        s
      ), Promise.resolve(!0)) : Promise.resolve(!1);
    },
    getViewport: () => va(f(e).viewport),
    setCenter: async (i, s, a) => f(e).setCenter(i, s, a),
    fitView: (i) => f(e).fitView(i),
    fitBounds: async (i, s) => {
      if (!f(e).panZoom)
        return Promise.resolve(!1);
      const a = ji(i, f(e).width, f(e).height, f(e).minZoom, f(e).maxZoom, s?.padding ?? 0.1);
      return await f(e).panZoom.setViewport(a, {
        duration: s?.duration,
        ease: s?.ease,
        interpolate: s?.interpolate
      }), Promise.resolve(!0);
    },
    /**
     * Partial is defined as "the 2 nodes/areas are intersecting partially".
     * If a is contained in b or b is contained in a, they are both
     * considered fully intersecting.
     */
    getIntersectingNodes: (i, s = !0, a) => {
      const l = Vs(i), c = l ? i : t(i);
      return c ? (a || f(e).nodes).filter((u) => {
        const h = f(e).nodeLookup.get(u.id);
        if (!h || !l && u.id === i.id)
          return !1;
        const d = Xn(h), g = pr(d, c);
        return s && g > 0 || g >= d.width * d.height || g >= c.width * c.height;
      }) : [];
    },
    isNodeIntersecting: (i, s, a = !0) => {
      const c = Vs(i) ? i : t(i);
      if (!c)
        return !1;
      const u = pr(c, s);
      return a && u > 0 || u >= s.width * s.height || u >= c.width * c.height;
    },
    deleteElements: async ({ nodes: i = [], edges: s = [] }) => {
      const { nodes: a, edges: l } = await qg({
        nodesToRemove: i,
        edgesToRemove: s,
        nodes: f(e).nodes,
        edges: f(e).edges,
        onBeforeDelete: f(e).onbeforedelete
      });
      return a && (f(e).nodes = We(() => f(e).nodes).filter((c) => !a.some(({ id: u }) => u === c.id))), l && (f(e).edges = We(() => f(e).edges).filter((c) => !l.some(({ id: u }) => u === c.id))), (a.length > 0 || l.length > 0) && f(e).ondelete?.({ nodes: a, edges: l }), { deletedNodes: a, deletedEdges: l };
    },
    screenToFlowPosition: (i, s = { snapToGrid: !0 }) => {
      if (!f(e).domNode)
        return i;
      const a = s.snapToGrid ? f(e).snapGrid : !1, { x: l, y: c, zoom: u } = f(e).viewport, { x: h, y: d } = f(e).domNode.getBoundingClientRect(), g = { x: i.x - h, y: i.y - d };
      return Ir(g, [l, c, u], a !== null, a || [1, 1]);
    },
    /**
     *
     * @param position
     * @returns
     */
    flowToScreenPosition: (i) => {
      if (!f(e).domNode)
        return i;
      const { x: s, y: a, zoom: l } = f(e).viewport, { x: c, y: u } = f(e).domNode.getBoundingClientRect(), h = so(i, [s, a, l]);
      return { x: h.x + c, y: h.y + u };
    },
    toObject: () => structuredClone({
      nodes: [...f(e).nodes],
      edges: [...f(e).edges],
      viewport: { ...f(e).viewport }
    }),
    updateNode: n,
    updateNodeData: (i, s, a) => {
      const l = f(e).nodeLookup.get(i)?.internals.userNode;
      if (!l)
        return;
      const c = typeof s == "function" ? s(l) : s;
      n(i, (u) => ({
        ...u,
        data: a?.replace ? c : { ...u.data, ...c }
      }));
    },
    updateEdge: r,
    getNodesBounds: (i) => Zg(i, {
      nodeLookup: f(e).nodeLookup,
      nodeOrigin: f(e).nodeOrigin
    }),
    getHandleConnections: ({ type: i, id: s, nodeId: a }) => Array.from(f(e).connectionLookup.get(`${a}-${i}-${s ?? null}`)?.values() ?? [])
  };
}
function na(e, t) {
  const n = [];
  for (const r of t) {
    const o = e.get(r);
    if (o) {
      const i = "internals" in o ? o.internals?.userNode : o;
      n.push(i);
    }
  }
  return n;
}
function qp(e, t) {
  ve(t, !0);
  let n = ee(t, "store", 15), r = ee(t, "selectionKey", 3, "Shift"), o = ee(t, "multiSelectionKey", 19, () => ao() ? "Meta" : "Control"), i = ee(t, "deleteKey", 3, "Backspace"), s = ee(t, "panActivationKey", 3, " "), a = ee(t, "zoomActivationKey", 19, () => ao() ? "Meta" : "Control"), { deleteElements: l } = Gp();
  function c(_) {
    return _ !== null && typeof _ == "object";
  }
  function u(_) {
    return c(_) ? _.modifier || [] : [];
  }
  function h(_) {
    return _ == null ? "" : c(_) ? _.key : _;
  }
  function d(_, b) {
    return (Array.isArray(_) ? _ : [_]).map((I) => {
      const P = h(I);
      return {
        key: P,
        modifier: u(I),
        enabled: P !== null,
        callback: b
      };
    });
  }
  function g() {
    n(n().selectionRect = null, !0), n(n().selectionKeyPressed = !1, !0), n(n().multiselectionKeyPressed = !1, !0), n(n().deleteKeyPressed = !1, !0), n(n().panActivationKeyPressed = !1, !0), n(n().zoomActivationKeyPressed = !1, !0);
  }
  function v() {
    const _ = n().nodes.filter((M) => M.selected), b = n().edges.filter((M) => M.selected);
    l({ nodes: _, edges: b });
  }
  qr("blur", je, g), qr("contextmenu", je, g), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !0, !0)),
    type: "keydown"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(o(), () => {
      n(n().multiselectionKeyPressed = !0, !0);
    }),
    type: "keydown"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(o(), () => n(n().multiselectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(i(), (_) => {
      !(_.originalEvent.ctrlKey || _.originalEvent.metaKey || _.originalEvent.shiftKey) && !Fl(_.originalEvent) && (n(n().deleteKeyPressed = !0, !0), v());
    }),
    type: "keydown"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(i(), () => n(n().deleteKeyPressed = !1, !0)),
    type: "keyup"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Ke(je, (_, b) => Et?.(_, b), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), pe();
}
var Up = /* @__PURE__ */ Re('<path fill="none" class="svelte-flow__connection-path"></path>'), Qp = /* @__PURE__ */ Re('<svg class="svelte-flow__connectionline"><g><!></g></svg>');
function Jp(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => {
    if (!t.store.connection.inProgress)
      return "";
    const s = {
      sourceX: t.store.connection.from.x,
      sourceY: t.store.connection.from.y,
      sourcePosition: t.store.connection.fromPosition,
      targetX: t.store.connection.to.x,
      targetY: t.store.connection.to.y,
      targetPosition: t.store.connection.toPosition
    };
    switch (t.type) {
      case $t.Bezier: {
        const [a] = jl(s);
        return a;
      }
      case $t.Straight: {
        const [a] = Yl(s);
        return a;
      }
      case $t.Step:
      case $t.SmoothStep: {
        const [a] = Ki({
          ...s,
          borderRadius: t.type === $t.Step ? 0 : void 0
        });
        return a;
      }
    }
  });
  var r = Oe(), o = ie(r);
  {
    var i = (s) => {
      var a = Qp(), l = te(a), c = te(l);
      {
        var u = (d) => {
          var g = Oe(), v = ie(g);
          Oi(v, () => t.LineComponent, (_, b) => {
            b(_, {});
          }), q(d, g);
        }, h = (d) => {
          var g = Up();
          se(() => {
            he(g, "d", f(n)), at(g, t.style);
          }), q(d, g);
        };
        oe(c, (d) => {
          t.LineComponent ? d(u) : d(h, !1);
        });
      }
      se(
        (d) => {
          he(a, "width", t.store.width), he(a, "height", t.store.height), at(a, t.containerStyle), Fe(l, 0, d);
        },
        [
          () => Nn([
            "svelte-flow__connection",
            Kg(t.store.connection.isValid)
          ])
        ]
      ), q(s, a);
    };
    oe(o, (s) => {
      t.store.connection.inProgress && s(i);
    });
  }
  q(e, r), pe();
}
var $p = /* @__PURE__ */ ne("<div><!></div>");
function lc(e, t) {
  ve(t, !0);
  let n = ee(t, "position", 3, "top-right"), r = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "position",
    "style",
    "class",
    "children"
  ]), o = /* @__PURE__ */ A(() => `${n()}`.split("-"));
  var i = $p();
  ln(i, (a) => ({ class: a, style: t.style, ...r }), [
    () => [
      "svelte-flow__panel",
      t.class,
      ...f(o)
    ]
  ]);
  var s = te(i);
  it(s, () => t.children ?? qn), q(e, i), pe();
}
var e0 = /* @__PURE__ */ ne('<a href="https://svelteflow.dev" target="_blank" rel="noopener noreferrer" aria-label="Svelte Flow attribution">Svelte Flow</a>');
function t0(e, t) {
  ve(t, !0);
  let n = ee(t, "position", 3, "bottom-right");
  var r = Oe(), o = ie(r);
  {
    var i = (s) => {
      lc(s, {
        get position() {
          return n();
        },
        class: "svelte-flow__attribution",
        "data-message": "Feel free to remove the attribution or check out how you could support us: https://svelteflow.dev/support-us",
        children: (a, l) => {
          var c = e0();
          q(a, c);
        },
        $$slots: { default: !0 }
      });
    };
    oe(o, (s) => {
      t.proOptions?.hideAttribution || s(i);
    });
  }
  q(e, r), pe();
}
var n0 = /* @__PURE__ */ ne("<div><!></div>");
function r0(e, t) {
  ve(t, !0);
  let n = ee(t, "domNode", 15), r = ee(t, "clientWidth", 15), o = ee(t, "clientHeight", 15), i = /* @__PURE__ */ A(() => t.rest.class), s = /* @__PURE__ */ A(() => Mu(t.rest, [
    "id",
    "class",
    "nodeTypes",
    "edgeTypes",
    "colorMode",
    "isValidConnection",
    "onmove",
    "onmovestart",
    "onmoveend",
    "onflowerror",
    "ondelete",
    "onbeforedelete",
    "onbeforeconnect",
    "onconnect",
    "onconnectstart",
    "onconnectend",
    "onbeforereconnect",
    "onreconnect",
    "onreconnectstart",
    "onreconnectend",
    "onclickconnectstart",
    "onclickconnectend",
    "oninit",
    "onselectionchange",
    "onselectiondragstart",
    "onselectiondrag",
    "onselectiondragstop",
    "onselectionstart",
    "onselectionend",
    "clickConnect",
    "fitView",
    "fitViewOptions",
    "nodeOrigin",
    "nodeDragThreshold",
    "connectionDragThreshold",
    "minZoom",
    "maxZoom",
    "initialViewport",
    "connectionRadius",
    "connectionMode",
    "selectionMode",
    "selectNodesOnDrag",
    "snapGrid",
    "defaultMarkerColor",
    "translateExtent",
    "nodeExtent",
    "onlyRenderVisibleElements",
    "autoPanOnConnect",
    "autoPanOnNodeDrag",
    "colorModeSSR",
    "defaultEdgeOptions",
    "elevateNodesOnSelect",
    "elevateEdgesOnSelect",
    "nodesDraggable",
    "autoPanOnNodeFocus",
    "nodesConnectable",
    "elementsSelectable",
    "nodesFocusable",
    "edgesFocusable",
    "disableKeyboardA11y",
    "noDragClass",
    "noPanClass",
    "noWheelClass",
    "ariaLabelConfig",
    "autoPanSpeed",
    "panOnScrollSpeed",
    "zIndexMode"
  ]));
  function a(u) {
    u.currentTarget.scrollTo({ top: 0, left: 0, behavior: "auto" }), t.rest.onscroll && t.rest.onscroll(u);
  }
  var l = n0();
  ln(
    l,
    (u) => ({
      class: [
        "svelte-flow",
        "svelte-flow__container",
        f(i),
        t.colorMode
      ],
      "data-testid": "svelte-flow__wrapper",
      role: "application",
      onscroll: a,
      ...f(s),
      [Lt]: u
    }),
    [
      () => ({
        width: At(t.width),
        height: At(t.height)
      })
    ],
    void 0,
    void 0,
    "svelte-mkap6j"
  );
  var c = te(l);
  it(c, () => t.children ?? qn), Qn(l, (u) => n(u), () => n()), ps(l, "clientHeight", o), ps(l, "clientWidth", r), q(e, l), pe();
}
var o0 = /* @__PURE__ */ ne('<div class="svelte-flow__viewport-back svelte-flow__container"></div> <!> <div class="svelte-flow__edge-labels svelte-flow__container"></div> <!> <!> <!> <div class="svelte-flow__viewport-front svelte-flow__container"></div>', 1), i0 = /* @__PURE__ */ ne("<!> <!>", 1), s0 = /* @__PURE__ */ ne("<!> <!> <!> <!> <!>", 1);
function a0(e, t) {
  ve(t, !0);
  let n = ee(t, "paneClickDistance", 3, 1), r = ee(t, "nodeClickDistance", 3, 1), o = ee(t, "panOnScrollMode", 19, () => Hn.Free), i = ee(t, "preventScrolling", 3, !0), s = ee(t, "zoomOnScroll", 3, !0), a = ee(t, "zoomOnDoubleClick", 3, !0), l = ee(t, "zoomOnPinch", 3, !0), c = ee(t, "panOnScroll", 3, !1), u = ee(t, "panOnScrollSpeed", 3, 0.5), h = ee(t, "panOnDrag", 3, !0), d = ee(t, "selectionOnDrag", 3, !1), g = ee(t, "connectionLineType", 19, () => $t.Bezier), v = ee(t, "nodes", 31, () => Ct([])), _ = ee(t, "edges", 31, () => Ct([])), b = ee(t, "viewport", 15, void 0), M = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "width",
    "height",
    "proOptions",
    "selectionKey",
    "deleteKey",
    "panActivationKey",
    "multiSelectionKey",
    "zoomActivationKey",
    "paneClickDistance",
    "nodeClickDistance",
    "onmovestart",
    "onmoveend",
    "onmove",
    "oninit",
    "onnodeclick",
    "onnodecontextmenu",
    "onnodedrag",
    "onnodedragstart",
    "onnodedragstop",
    "onnodepointerenter",
    "onnodepointermove",
    "onnodepointerleave",
    "onselectionclick",
    "onselectioncontextmenu",
    "onselectionstart",
    "onselectionend",
    "onedgeclick",
    "onedgecontextmenu",
    "onedgepointerenter",
    "onedgepointerleave",
    "onpaneclick",
    "onpanecontextmenu",
    "panOnScrollMode",
    "preventScrolling",
    "zoomOnScroll",
    "zoomOnDoubleClick",
    "zoomOnPinch",
    "panOnScroll",
    "panOnScrollSpeed",
    "panOnDrag",
    "selectionOnDrag",
    "connectionLineComponent",
    "connectionLineStyle",
    "connectionLineContainerStyle",
    "connectionLineType",
    "attributionPosition",
    "children",
    "nodes",
    "edges",
    "viewport"
  ]), I = yp({
    props: M,
    width: t.width,
    height: t.height,
    get nodes() {
      return v();
    },
    set nodes(y) {
      v(y);
    },
    get edges() {
      return _();
    },
    set edges(y) {
      _(y);
    },
    get viewport() {
      return b();
    },
    set viewport(y) {
      b(y);
    }
  });
  const P = vi(ci);
  P && P.setStore && P.setStore(I), pa(ci, {
    provider: !1,
    getStore() {
      return I;
    }
  }), Je(() => {
    const y = { nodes: I.selectedNodes, edges: I.selectedEdges };
    We(() => t.onselectionchange)?.(y);
    for (const T of I.selectionChangeHandlers.values())
      T(y);
  }), Ii(() => {
    I.reset();
  }), r0(e, {
    get colorMode() {
      return I.colorMode;
    },
    get width() {
      return t.width;
    },
    get height() {
      return t.height;
    },
    get rest() {
      return M;
    },
    get domNode() {
      return I.domNode;
    },
    set domNode(y) {
      I.domNode = y;
    },
    get clientWidth() {
      return I.width;
    },
    set clientWidth(y) {
      I.width = y;
    },
    get clientHeight() {
      return I.height;
    },
    set clientHeight(y) {
      I.height = y;
    },
    children: (y, T) => {
      var D = s0(), K = ie(D);
      qp(K, {
        get selectionKey() {
          return t.selectionKey;
        },
        get deleteKey() {
          return t.deleteKey;
        },
        get panActivationKey() {
          return t.panActivationKey;
        },
        get multiSelectionKey() {
          return t.multiSelectionKey;
        },
        get zoomActivationKey() {
          return t.zoomActivationKey;
        },
        get store() {
          return I;
        },
        set store(x) {
          I = x;
        }
      });
      var V = J(K, 2);
      bp(V, {
        get panOnScrollMode() {
          return o();
        },
        get preventScrolling() {
          return i();
        },
        get zoomOnScroll() {
          return s();
        },
        get zoomOnDoubleClick() {
          return a();
        },
        get zoomOnPinch() {
          return l();
        },
        get panOnScroll() {
          return c();
        },
        get panOnScrollSpeed() {
          return u();
        },
        get panOnDrag() {
          return h();
        },
        get paneClickDistance() {
          return n();
        },
        get selectionOnDrag() {
          return d();
        },
        get onmovestart() {
          return t.onmovestart;
        },
        get onmove() {
          return t.onmove;
        },
        get onmoveend() {
          return t.onmoveend;
        },
        get oninit() {
          return t.oninit;
        },
        get store() {
          return I;
        },
        set store(x) {
          I = x;
        },
        children: (x, E) => {
          Ep(x, {
            get onpaneclick() {
              return t.onpaneclick;
            },
            get onpanecontextmenu() {
              return t.onpanecontextmenu;
            },
            get onselectionstart() {
              return t.onselectionstart;
            },
            get onselectionend() {
              return t.onselectionend;
            },
            get panOnDrag() {
              return h();
            },
            get paneClickDistance() {
              return n();
            },
            get selectionOnDrag() {
              return d();
            },
            get store() {
              return I;
            },
            set store(p) {
              I = p;
            },
            children: (p, S) => {
              var m = i0(), C = ie(m);
              Np(C, {
                get store() {
                  return I;
                },
                set store(R) {
                  I = R;
                },
                children: (R, F) => {
                  var B = o0(), Y = J(ie(B), 2);
                  Kp(Y, {
                    get onedgeclick() {
                      return t.onedgeclick;
                    },
                    get onedgecontextmenu() {
                      return t.onedgecontextmenu;
                    },
                    get onedgepointerenter() {
                      return t.onedgepointerenter;
                    },
                    get onedgepointerleave() {
                      return t.onedgepointerleave;
                    },
                    get store() {
                      return I;
                    },
                    set store(O) {
                      I = O;
                    }
                  });
                  var Z = J(Y, 4);
                  Jp(Z, {
                    get type() {
                      return g();
                    },
                    get LineComponent() {
                      return t.connectionLineComponent;
                    },
                    get containerStyle() {
                      return t.connectionLineContainerStyle;
                    },
                    get style() {
                      return t.connectionLineStyle;
                    },
                    get store() {
                      return I;
                    },
                    set store(O) {
                      I = O;
                    }
                  });
                  var k = J(Z, 2);
                  Tp(k, {
                    get nodeClickDistance() {
                      return r();
                    },
                    get onnodeclick() {
                      return t.onnodeclick;
                    },
                    get onnodecontextmenu() {
                      return t.onnodecontextmenu;
                    },
                    get onnodepointerenter() {
                      return t.onnodepointerenter;
                    },
                    get onnodepointermove() {
                      return t.onnodepointermove;
                    },
                    get onnodepointerleave() {
                      return t.onnodepointerleave;
                    },
                    get onnodedrag() {
                      return t.onnodedrag;
                    },
                    get onnodedragstart() {
                      return t.onnodedragstart;
                    },
                    get onnodedragstop() {
                      return t.onnodedragstop;
                    },
                    get store() {
                      return I;
                    },
                    set store(O) {
                      I = O;
                    }
                  });
                  var w = J(k, 2);
                  Wp(w, {
                    get onselectionclick() {
                      return t.onselectionclick;
                    },
                    get onselectioncontextmenu() {
                      return t.onselectioncontextmenu;
                    },
                    get onnodedrag() {
                      return t.onnodedrag;
                    },
                    get onnodedragstart() {
                      return t.onnodedragstart;
                    },
                    get onnodedragstop() {
                      return t.onnodedragstop;
                    },
                    get store() {
                      return I;
                    },
                    set store(O) {
                      I = O;
                    }
                  }), q(R, B);
                },
                $$slots: { default: !0 }
              });
              var z = J(C, 2);
              {
                let R = /* @__PURE__ */ A(() => !!(I.selectionRect && I.selectionRectMode === "user")), F = /* @__PURE__ */ A(() => I.selectionRect?.width), B = /* @__PURE__ */ A(() => I.selectionRect?.height), Y = /* @__PURE__ */ A(() => I.selectionRect?.x), Z = /* @__PURE__ */ A(() => I.selectionRect?.y);
                ac(z, {
                  get isVisible() {
                    return f(R);
                  },
                  get width() {
                    return f(F);
                  },
                  get height() {
                    return f(B);
                  },
                  get x() {
                    return f(Y);
                  },
                  get y() {
                    return f(Z);
                  }
                });
              }
              q(p, m);
            },
            $$slots: { default: !0 }
          });
        },
        $$slots: { default: !0 }
      });
      var W = J(V, 2);
      t0(W, {
        get proOptions() {
          return t.proOptions;
        },
        get position() {
          return t.attributionPosition;
        }
      });
      var H = J(W, 2);
      Mp(H, {
        get store() {
          return I;
        }
      });
      var N = J(H, 2);
      it(N, () => t.children ?? qn), q(y, D);
    },
    $$slots: { default: !0 }
  }), pe();
}
var l0 = /* @__PURE__ */ ne("<button><!></button>");
function Vr(e, t) {
  let n = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "class",
    "bgColor",
    "bgColorHover",
    "color",
    "colorHover",
    "borderColor",
    "onclick",
    "children"
  ]);
  var r = l0();
  ln(r, () => ({
    type: "button",
    onclick: t.onclick,
    class: ["svelte-flow__controls-button", t.class],
    ...n,
    [Lt]: {
      "--xy-controls-button-background-color-props": t.bgColor,
      "--xy-controls-button-background-color-hover-props": t.bgColorHover,
      "--xy-controls-button-color-props": t.color,
      "--xy-controls-button-color-hover-props": t.colorHover,
      "--xy-controls-button-border-color-props": t.borderColor
    }
  }));
  var o = te(r);
  it(o, () => t.children ?? qn), q(e, r);
}
var c0 = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"></path></svg>');
function u0(e) {
  var t = c0();
  q(e, t);
}
var d0 = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 5"><path d="M0 0h32v4.2H0z"></path></svg>');
function f0(e) {
  var t = d0();
  q(e, t);
}
var h0 = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 30"><path d="M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"></path></svg>');
function g0(e) {
  var t = h0();
  q(e, t);
}
var v0 = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"></path></svg>');
function p0(e) {
  var t = v0();
  q(e, t);
}
var m0 = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"></path></svg>');
function y0(e) {
  var t = m0();
  q(e, t);
}
var _0 = /* @__PURE__ */ ne("<!> <!>", 1), w0 = /* @__PURE__ */ ne("<!> <!> <!> <!> <!> <!>", 1);
function b0(e, t) {
  ve(t, !0);
  let n = ee(t, "position", 3, "bottom-left"), r = ee(t, "orientation", 3, "vertical"), o = ee(t, "showZoom", 3, !0), i = ee(t, "showFitView", 3, !0), s = ee(t, "showLock", 3, !0), a = /* @__PURE__ */ Sn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "position",
    "orientation",
    "showZoom",
    "showFitView",
    "showLock",
    "style",
    "class",
    "buttonBgColor",
    "buttonBgColorHover",
    "buttonColor",
    "buttonColorHover",
    "buttonBorderColor",
    "fitViewOptions",
    "children",
    "before",
    "after"
  ]), l = /* @__PURE__ */ A(Mn);
  const c = {
    bgColor: t.buttonBgColor,
    bgColorHover: t.buttonBgColorHover,
    color: t.buttonColor,
    colorHover: t.buttonColorHover,
    borderColor: t.buttonBorderColor
  };
  let u = /* @__PURE__ */ A(() => f(l).nodesDraggable || f(l).nodesConnectable || f(l).elementsSelectable), h = /* @__PURE__ */ A(() => f(l).viewport.zoom <= f(l).minZoom), d = /* @__PURE__ */ A(() => f(l).viewport.zoom >= f(l).maxZoom), g = /* @__PURE__ */ A(() => f(l).ariaLabelConfig), v = /* @__PURE__ */ A(() => r() === "horizontal" ? "horizontal" : "vertical");
  const _ = () => {
    f(l).zoomIn();
  }, b = () => {
    f(l).zoomOut();
  }, M = () => {
    f(l).fitView(t.fitViewOptions);
  }, I = () => {
    let P = !f(u);
    f(l).nodesDraggable = P, f(l).nodesConnectable = P, f(l).elementsSelectable = P;
  };
  {
    let P = /* @__PURE__ */ A(() => [
      "svelte-flow__controls",
      f(v),
      t.class
    ]);
    lc(e, An(
      {
        get class() {
          return f(P);
        },
        get position() {
          return n();
        },
        "data-testid": "svelte-flow__controls",
        get "aria-label"() {
          return f(g)["controls.ariaLabel"];
        },
        get style() {
          return t.style;
        }
      },
      () => a,
      {
        children: (y, T) => {
          var D = w0(), K = ie(D);
          {
            var V = (R) => {
              var F = Oe(), B = ie(F);
              it(B, () => t.before), q(R, F);
            };
            oe(K, (R) => {
              t.before && R(V);
            });
          }
          var W = J(K, 2);
          {
            var H = (R) => {
              var F = _0(), B = ie(F);
              Vr(B, An(
                {
                  onclick: _,
                  class: "svelte-flow__controls-zoomin",
                  get title() {
                    return f(g)["controls.zoomIn.ariaLabel"];
                  },
                  get "aria-label"() {
                    return f(g)["controls.zoomIn.ariaLabel"];
                  },
                  get disabled() {
                    return f(d);
                  }
                },
                () => c,
                {
                  children: (Z, k) => {
                    u0(Z);
                  },
                  $$slots: { default: !0 }
                }
              ));
              var Y = J(B, 2);
              Vr(Y, An(
                {
                  onclick: b,
                  class: "svelte-flow__controls-zoomout",
                  get title() {
                    return f(g)["controls.zoomOut.ariaLabel"];
                  },
                  get "aria-label"() {
                    return f(g)["controls.zoomOut.ariaLabel"];
                  },
                  get disabled() {
                    return f(h);
                  }
                },
                () => c,
                {
                  children: (Z, k) => {
                    f0(Z);
                  },
                  $$slots: { default: !0 }
                }
              )), q(R, F);
            };
            oe(W, (R) => {
              o() && R(H);
            });
          }
          var N = J(W, 2);
          {
            var x = (R) => {
              Vr(R, An(
                {
                  class: "svelte-flow__controls-fitview",
                  onclick: M,
                  get title() {
                    return f(g)["controls.fitView.ariaLabel"];
                  },
                  get "aria-label"() {
                    return f(g)["controls.fitView.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (F, B) => {
                    g0(F);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            oe(N, (R) => {
              i() && R(x);
            });
          }
          var E = J(N, 2);
          {
            var p = (R) => {
              Vr(R, An(
                {
                  class: "svelte-flow__controls-interactive",
                  onclick: I,
                  get title() {
                    return f(g)["controls.interactive.ariaLabel"];
                  },
                  get "aria-label"() {
                    return f(g)["controls.interactive.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (F, B) => {
                    var Y = Oe(), Z = ie(Y);
                    {
                      var k = (O) => {
                        y0(O);
                      }, w = (O) => {
                        p0(O);
                      };
                      oe(Z, (O) => {
                        f(u) ? O(k) : O(w, !1);
                      });
                    }
                    q(F, Y);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            oe(E, (R) => {
              s() && R(p);
            });
          }
          var S = J(E, 2);
          {
            var m = (R) => {
              var F = Oe(), B = ie(F);
              it(B, () => t.children), q(R, F);
            };
            oe(S, (R) => {
              t.children && R(m);
            });
          }
          var C = J(S, 2);
          {
            var z = (R) => {
              var F = Oe(), B = ie(F);
              it(B, () => t.after), q(R, F);
            };
            oe(C, (R) => {
              t.after && R(z);
            });
          }
          q(y, D);
        },
        $$slots: { default: !0 }
      }
    ));
  }
  pe();
}
var rn;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(rn || (rn = {}));
var x0 = /* @__PURE__ */ Re("<circle></circle>");
function E0(e, t) {
  var n = x0();
  se(() => {
    he(n, "cx", t.radius), he(n, "cy", t.radius), he(n, "r", t.radius), Fe(n, 0, Nn(["svelte-flow__background-pattern", "dots", t.class]));
  }), q(e, n);
}
var k0 = /* @__PURE__ */ Re("<path></path>");
function N0(e, t) {
  ve(t, !0);
  var n = k0();
  se(() => {
    he(n, "stroke-width", t.lineWidth), he(n, "d", `M${t.dimensions[0] / 2} 0 V${t.dimensions[1]} M0 ${t.dimensions[1] / 2} H${t.dimensions[0]}`), Fe(n, 0, Nn([
      "svelte-flow__background-pattern",
      t.variant,
      t.class
    ]));
  }), q(e, n), pe();
}
const S0 = {
  [rn.Dots]: 1,
  [rn.Lines]: 1,
  [rn.Cross]: 6
};
var C0 = /* @__PURE__ */ Re('<svg data-testid="svelte-flow__background"><pattern patternUnits="userSpaceOnUse"><!></pattern><rect x="0" y="0" width="100%" height="100%"></rect></svg>');
function M0(e, t) {
  ve(t, !0);
  let n = ee(t, "variant", 19, () => rn.Dots), r = ee(t, "gap", 3, 20), o = ee(t, "lineWidth", 3, 1), i = /* @__PURE__ */ A(Mn), s = /* @__PURE__ */ A(() => n() === rn.Dots), a = /* @__PURE__ */ A(() => n() === rn.Cross), l = /* @__PURE__ */ A(() => Array.isArray(r()) ? r() : [r(), r()]), c = /* @__PURE__ */ A(() => `background-pattern-${f(i).flowId}-${t.id ?? ""}`), u = /* @__PURE__ */ A(() => [
    f(l)[0] * f(i).viewport.zoom || 1,
    f(l)[1] * f(i).viewport.zoom || 1
  ]), h = /* @__PURE__ */ A(() => (t.size ?? S0[n()]) * f(i).viewport.zoom), d = /* @__PURE__ */ A(() => f(a) ? [f(h), f(h)] : f(u)), g = /* @__PURE__ */ A(() => f(s) ? [f(h) / 2, f(h) / 2] : [
    f(d)[0] / 2,
    f(d)[1] / 2
  ]);
  var v = C0();
  let _;
  var b = te(v), M = te(b);
  {
    var I = (T) => {
      {
        let D = /* @__PURE__ */ A(() => f(h) / 2);
        E0(T, {
          get radius() {
            return f(D);
          },
          get class() {
            return t.patternClass;
          }
        });
      }
    }, P = (T) => {
      N0(T, {
        get dimensions() {
          return f(d);
        },
        get variant() {
          return n();
        },
        get lineWidth() {
          return o();
        },
        get class() {
          return t.patternClass;
        }
      });
    };
    oe(M, (T) => {
      f(s) ? T(I) : T(P, !1);
    });
  }
  var y = J(b);
  se(() => {
    Fe(v, 0, Nn([
      "svelte-flow__background",
      "svelte-flow__container",
      t.class
    ])), _ = at(v, "", _, {
      "--xy-background-color-props": t.bgColor,
      "--xy-background-pattern-color-props": t.patternColor
    }), he(b, "id", f(c)), he(b, "x", f(i).viewport.x % f(u)[0]), he(b, "y", f(i).viewport.y % f(u)[1]), he(b, "width", f(u)[0]), he(b, "height", f(u)[1]), he(b, "patternTransform", `translate(-${f(g)[0]},-${f(g)[1]})`), he(y, "fill", `url(#${f(c)})`);
  }), q(e, v), pe();
}
const St = {
  spinner: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="currentColor" d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/><path fill="currentColor" d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"><animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 12l5 5L20 7"/></svg>',
  clockPause: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20.942 13.018a9 9 0 1 0-7.909 7.922"/><path d="M12 7v5l2 2m3 3v5m4-5v5"/></g></svg>',
  recycle: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m12 17l-2 2l2 2"/><path d="M10 19h9a2 2 0 0 0 1.75-2.75l-.55-1M8.536 11l-.732-2.732L5.072 9"/><path d="m7.804 8.268l-4.5 7.794a2 2 0 0 0 1.506 2.89l1.141.024M15.464 11l2.732.732L18.928 9"/><path d="m18.196 11.732l-4.5-7.794a2 2 0 0 0-3.256-.14l-.591.976"/></g></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6L6 18M6 6l12 12"/></svg>'
};
var I0 = /* @__PURE__ */ ne('<span class="status-badge svelte-coe1m"><!></span>'), P0 = /* @__PURE__ */ ne('<div><!> <div class="node-label svelte-coe1m"> </div> <div class="node-footer svelte-coe1m"> </div> <!></div>');
function O0(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => t.data.runtimeStatus ?? "idle"), r = /* @__PURE__ */ A(() => t.data.runtimeRunning || f(n) === "running"), o = /* @__PURE__ */ A(() => f(r) ? St.spinner : f(n) === "cache_hit" ? St.recycle : f(n) === "refreshed" ? St.check : f(n) === "invalidated" ? St.clockPause : f(n) === "error" ? St.x : "");
  var i = P0();
  let s;
  var a = te(i);
  {
    var l = (v) => {
      var _ = I0(), b = te(_);
      Pi(b, () => f(o)), q(v, _);
    };
    oe(a, (v) => {
      f(o) && v(l);
    });
  }
  var c = J(a, 2), u = te(c), h = J(c, 2), d = te(h), g = J(h, 2);
  En(g, {
    type: "source",
    get position() {
      return ae.Right;
    }
  }), se(() => {
    s = Fe(i, 1, "source-node svelte-coe1m", null, s, {
      "runtime-running": f(r),
      "runtime-cache_hit": f(n) === "cache_hit",
      "runtime-refreshed": f(n) === "refreshed",
      "runtime-invalidated": f(n) === "invalidated",
      "runtime-error": f(n) === "error",
      "runtime-done": f(n) === "done"
    }), he(i, "title", t.data.docstring ?? ""), le(u, t.data.label), le(d, t.data.typeLabel ?? t.data.nodeType);
  }), q(e, i), pe();
}
var A0 = /* @__PURE__ */ ne('<span class="status-badge svelte-35c813"><!></span>'), T0 = /* @__PURE__ */ ne('<div><!> <!> <div class="node-label svelte-35c813"> </div> <div class="node-footer svelte-35c813"> </div> <!></div>');
function D0(e, t) {
  ve(t, !0);
  let n = /* @__PURE__ */ A(() => t.data.runtimeStatus ?? "idle"), r = /* @__PURE__ */ A(() => t.data.runtimeRunning || f(n) === "running"), o = /* @__PURE__ */ A(() => f(r) ? St.spinner : f(n) === "cache_hit" ? St.recycle : f(n) === "refreshed" ? St.check : f(n) === "invalidated" ? St.clockPause : f(n) === "error" ? St.x : "");
  var i = T0();
  let s;
  var a = te(i);
  En(a, {
    type: "target",
    get position() {
      return ae.Left;
    }
  });
  var l = J(a, 2);
  {
    var c = (_) => {
      var b = A0(), M = te(b);
      Pi(M, () => f(o)), q(_, b);
    };
    oe(l, (_) => {
      f(o) && _(c);
    });
  }
  var u = J(l, 2), h = te(u), d = J(u, 2), g = te(d), v = J(d, 2);
  En(v, {
    type: "source",
    get position() {
      return ae.Right;
    }
  }), se(() => {
    s = Fe(i, 1, "flow-node svelte-35c813", null, s, {
      "runtime-running": f(r),
      "runtime-cache_hit": f(n) === "cache_hit",
      "runtime-refreshed": f(n) === "refreshed",
      "runtime-invalidated": f(n) === "invalidated",
      "runtime-error": f(n) === "error",
      "runtime-done": f(n) === "done"
    }), he(i, "title", t.data.docstring ?? ""), le(h, t.data.label), le(g, t.data.typeLabel ?? t.data.nodeType);
  }), q(e, i), pe();
}
var we = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), _t = we((e, t) => {
  var n = Object.defineProperty, r = (E, p, S) => p in E ? n(E, p, { enumerable: !0, configurable: !0, writable: !0, value: S }) : E[p] = S, o = (E, p) => () => (p || E((p = { exports: {} }).exports, p), p.exports), i = (E, p, S) => r(E, typeof p != "symbol" ? p + "" : p, S), s = o((E, p) => {
    var S = "\0", m = "\0", C = "", z = class {
      constructor(k) {
        i(this, "_isDirected", !0), i(this, "_isMultigraph", !1), i(this, "_isCompound", !1), i(this, "_label"), i(this, "_defaultNodeLabelFn", () => {
        }), i(this, "_defaultEdgeLabelFn", () => {
        }), i(this, "_nodes", {}), i(this, "_in", {}), i(this, "_preds", {}), i(this, "_out", {}), i(this, "_sucs", {}), i(this, "_edgeObjs", {}), i(this, "_edgeLabels", {}), i(this, "_nodeCount", 0), i(this, "_edgeCount", 0), i(this, "_parent"), i(this, "_children"), k && (this._isDirected = Object.hasOwn(k, "directed") ? k.directed : !0, this._isMultigraph = Object.hasOwn(k, "multigraph") ? k.multigraph : !1, this._isCompound = Object.hasOwn(k, "compound") ? k.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[m] = {});
      }
      isDirected() {
        return this._isDirected;
      }
      isMultigraph() {
        return this._isMultigraph;
      }
      isCompound() {
        return this._isCompound;
      }
      setGraph(k) {
        return this._label = k, this;
      }
      graph() {
        return this._label;
      }
      setDefaultNodeLabel(k) {
        return this._defaultNodeLabelFn = k, typeof k != "function" && (this._defaultNodeLabelFn = () => k), this;
      }
      nodeCount() {
        return this._nodeCount;
      }
      nodes() {
        return Object.keys(this._nodes);
      }
      sources() {
        var k = this;
        return this.nodes().filter((w) => Object.keys(k._in[w]).length === 0);
      }
      sinks() {
        var k = this;
        return this.nodes().filter((w) => Object.keys(k._out[w]).length === 0);
      }
      setNodes(k, w) {
        var O = arguments, L = this;
        return k.forEach(function(j) {
          O.length > 1 ? L.setNode(j, w) : L.setNode(j);
        }), this;
      }
      setNode(k, w) {
        return Object.hasOwn(this._nodes, k) ? (arguments.length > 1 && (this._nodes[k] = w), this) : (this._nodes[k] = arguments.length > 1 ? w : this._defaultNodeLabelFn(k), this._isCompound && (this._parent[k] = m, this._children[k] = {}, this._children[m][k] = !0), this._in[k] = {}, this._preds[k] = {}, this._out[k] = {}, this._sucs[k] = {}, ++this._nodeCount, this);
      }
      node(k) {
        return this._nodes[k];
      }
      hasNode(k) {
        return Object.hasOwn(this._nodes, k);
      }
      removeNode(k) {
        var w = this;
        if (Object.hasOwn(this._nodes, k)) {
          var O = (L) => w.removeEdge(w._edgeObjs[L]);
          delete this._nodes[k], this._isCompound && (this._removeFromParentsChildList(k), delete this._parent[k], this.children(k).forEach(function(L) {
            w.setParent(L);
          }), delete this._children[k]), Object.keys(this._in[k]).forEach(O), delete this._in[k], delete this._preds[k], Object.keys(this._out[k]).forEach(O), delete this._out[k], delete this._sucs[k], --this._nodeCount;
        }
        return this;
      }
      setParent(k, w) {
        if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
        if (w === void 0) w = m;
        else {
          w += "";
          for (var O = w; O !== void 0; O = this.parent(O)) if (O === k) throw new Error("Setting " + w + " as parent of " + k + " would create a cycle");
          this.setNode(w);
        }
        return this.setNode(k), this._removeFromParentsChildList(k), this._parent[k] = w, this._children[w][k] = !0, this;
      }
      _removeFromParentsChildList(k) {
        delete this._children[this._parent[k]][k];
      }
      parent(k) {
        if (this._isCompound) {
          var w = this._parent[k];
          if (w !== m) return w;
        }
      }
      children(k = m) {
        if (this._isCompound) {
          var w = this._children[k];
          if (w) return Object.keys(w);
        } else {
          if (k === m) return this.nodes();
          if (this.hasNode(k)) return [];
        }
      }
      predecessors(k) {
        var w = this._preds[k];
        if (w) return Object.keys(w);
      }
      successors(k) {
        var w = this._sucs[k];
        if (w) return Object.keys(w);
      }
      neighbors(k) {
        var w = this.predecessors(k);
        if (w) {
          let L = new Set(w);
          for (var O of this.successors(k)) L.add(O);
          return Array.from(L.values());
        }
      }
      isLeaf(k) {
        var w;
        return this.isDirected() ? w = this.successors(k) : w = this.neighbors(k), w.length === 0;
      }
      filterNodes(k) {
        var w = new this.constructor({ directed: this._isDirected, multigraph: this._isMultigraph, compound: this._isCompound });
        w.setGraph(this.graph());
        var O = this;
        Object.entries(this._nodes).forEach(function([X, U]) {
          k(X) && w.setNode(X, U);
        }), Object.values(this._edgeObjs).forEach(function(X) {
          w.hasNode(X.v) && w.hasNode(X.w) && w.setEdge(X, O.edge(X));
        });
        var L = {};
        function j(X) {
          var U = O.parent(X);
          return U === void 0 || w.hasNode(U) ? (L[X] = U, U) : U in L ? L[U] : j(U);
        }
        return this._isCompound && w.nodes().forEach((X) => w.setParent(X, j(X))), w;
      }
      setDefaultEdgeLabel(k) {
        return this._defaultEdgeLabelFn = k, typeof k != "function" && (this._defaultEdgeLabelFn = () => k), this;
      }
      edgeCount() {
        return this._edgeCount;
      }
      edges() {
        return Object.values(this._edgeObjs);
      }
      setPath(k, w) {
        var O = this, L = arguments;
        return k.reduce(function(j, X) {
          return L.length > 1 ? O.setEdge(j, X, w) : O.setEdge(j, X), X;
        }), this;
      }
      setEdge() {
        var k, w, O, L, j = !1, X = arguments[0];
        typeof X == "object" && X !== null && "v" in X ? (k = X.v, w = X.w, O = X.name, arguments.length === 2 && (L = arguments[1], j = !0)) : (k = X, w = arguments[1], O = arguments[3], arguments.length > 2 && (L = arguments[2], j = !0)), k = "" + k, w = "" + w, O !== void 0 && (O = "" + O);
        var U = B(this._isDirected, k, w, O);
        if (Object.hasOwn(this._edgeLabels, U)) return j && (this._edgeLabels[U] = L), this;
        if (O !== void 0 && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
        this.setNode(k), this.setNode(w), this._edgeLabels[U] = j ? L : this._defaultEdgeLabelFn(k, w, O);
        var Q = Y(this._isDirected, k, w, O);
        return k = Q.v, w = Q.w, Object.freeze(Q), this._edgeObjs[U] = Q, R(this._preds[w], k), R(this._sucs[k], w), this._in[w][U] = Q, this._out[k][U] = Q, this._edgeCount++, this;
      }
      edge(k, w, O) {
        var L = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : B(this._isDirected, k, w, O);
        return this._edgeLabels[L];
      }
      edgeAsObj() {
        let k = this.edge(...arguments);
        return typeof k != "object" ? { label: k } : k;
      }
      hasEdge(k, w, O) {
        var L = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : B(this._isDirected, k, w, O);
        return Object.hasOwn(this._edgeLabels, L);
      }
      removeEdge(k, w, O) {
        var L = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : B(this._isDirected, k, w, O), j = this._edgeObjs[L];
        return j && (k = j.v, w = j.w, delete this._edgeLabels[L], delete this._edgeObjs[L], F(this._preds[w], k), F(this._sucs[k], w), delete this._in[w][L], delete this._out[k][L], this._edgeCount--), this;
      }
      inEdges(k, w) {
        return this.isDirected() ? this.filterEdges(this._in[k], k, w) : this.nodeEdges(k, w);
      }
      outEdges(k, w) {
        return this.isDirected() ? this.filterEdges(this._out[k], k, w) : this.nodeEdges(k, w);
      }
      nodeEdges(k, w) {
        if (k in this._nodes) return this.filterEdges({ ...this._in[k], ...this._out[k] }, k, w);
      }
      filterEdges(k, w, O) {
        if (k) {
          var L = Object.values(k);
          return O ? L.filter(function(j) {
            return j.v === w && j.w === O || j.v === O && j.w === w;
          }) : L;
        }
      }
    };
    function R(k, w) {
      k[w] ? k[w]++ : k[w] = 1;
    }
    function F(k, w) {
      --k[w] || delete k[w];
    }
    function B(k, w, O, L) {
      var j = "" + w, X = "" + O;
      if (!k && j > X) {
        var U = j;
        j = X, X = U;
      }
      return j + C + X + C + (L === void 0 ? S : L);
    }
    function Y(k, w, O, L) {
      var j = "" + w, X = "" + O;
      if (!k && j > X) {
        var U = j;
        j = X, X = U;
      }
      var Q = { v: j, w: X };
      return L && (Q.name = L), Q;
    }
    function Z(k, w) {
      return B(k, w.v, w.w, w.name);
    }
    p.exports = z;
  }), a = o((E, p) => {
    p.exports = "3.0.2";
  }), l = o((E, p) => {
    p.exports = { Graph: s(), version: a() };
  }), c = o((E, p) => {
    var S = s();
    p.exports = { write: m, read: R };
    function m(F) {
      var B = { options: { directed: F.isDirected(), multigraph: F.isMultigraph(), compound: F.isCompound() }, nodes: C(F), edges: z(F) };
      return F.graph() !== void 0 && (B.value = structuredClone(F.graph())), B;
    }
    function C(F) {
      return F.nodes().map(function(B) {
        var Y = F.node(B), Z = F.parent(B), k = { v: B };
        return Y !== void 0 && (k.value = Y), Z !== void 0 && (k.parent = Z), k;
      });
    }
    function z(F) {
      return F.edges().map(function(B) {
        var Y = F.edge(B), Z = { v: B.v, w: B.w };
        return B.name !== void 0 && (Z.name = B.name), Y !== void 0 && (Z.value = Y), Z;
      });
    }
    function R(F) {
      var B = new S(F.options).setGraph(F.value);
      return F.nodes.forEach(function(Y) {
        B.setNode(Y.v, Y.value), Y.parent && B.setParent(Y.v, Y.parent);
      }), F.edges.forEach(function(Y) {
        B.setEdge({ v: Y.v, w: Y.w, name: Y.name }, Y.value);
      }), B;
    }
  }), u = o((E, p) => {
    p.exports = m;
    var S = () => 1;
    function m(z, R, F, B) {
      return C(z, String(R), F || S, B || function(Y) {
        return z.outEdges(Y);
      });
    }
    function C(z, R, F, B) {
      var Y = {}, Z = !0, k = 0, w = z.nodes(), O = function(U) {
        var Q = F(U);
        Y[U.v].distance + Q < Y[U.w].distance && (Y[U.w] = { distance: Y[U.v].distance + Q, predecessor: U.v }, Z = !0);
      }, L = function() {
        w.forEach(function(U) {
          B(U).forEach(function(Q) {
            var ce = Q.v === U ? Q.v : Q.w, me = ce === Q.v ? Q.w : Q.v;
            O({ v: ce, w: me });
          });
        });
      };
      w.forEach(function(U) {
        var Q = U === R ? 0 : Number.POSITIVE_INFINITY;
        Y[U] = { distance: Q };
      });
      for (var j = w.length, X = 1; X < j && (Z = !1, k++, L(), !!Z); X++) ;
      if (k === j - 1 && (Z = !1, L(), Z)) throw new Error("The graph contains a negative weight cycle");
      return Y;
    }
  }), h = o((E, p) => {
    p.exports = S;
    function S(m) {
      var C = {}, z = [], R;
      function F(B) {
        Object.hasOwn(C, B) || (C[B] = !0, R.push(B), m.successors(B).forEach(F), m.predecessors(B).forEach(F));
      }
      return m.nodes().forEach(function(B) {
        R = [], F(B), R.length && z.push(R);
      }), z;
    }
  }), d = o((E, p) => {
    var S = class {
      constructor() {
        i(this, "_arr", []), i(this, "_keyIndices", {});
      }
      size() {
        return this._arr.length;
      }
      keys() {
        return this._arr.map(function(m) {
          return m.key;
        });
      }
      has(m) {
        return Object.hasOwn(this._keyIndices, m);
      }
      priority(m) {
        var C = this._keyIndices[m];
        if (C !== void 0) return this._arr[C].priority;
      }
      min() {
        if (this.size() === 0) throw new Error("Queue underflow");
        return this._arr[0].key;
      }
      add(m, C) {
        var z = this._keyIndices;
        if (m = String(m), !Object.hasOwn(z, m)) {
          var R = this._arr, F = R.length;
          return z[m] = F, R.push({ key: m, priority: C }), this._decrease(F), !0;
        }
        return !1;
      }
      removeMin() {
        this._swap(0, this._arr.length - 1);
        var m = this._arr.pop();
        return delete this._keyIndices[m.key], this._heapify(0), m.key;
      }
      decrease(m, C) {
        var z = this._keyIndices[m];
        if (C > this._arr[z].priority) throw new Error("New priority is greater than current priority. Key: " + m + " Old: " + this._arr[z].priority + " New: " + C);
        this._arr[z].priority = C, this._decrease(z);
      }
      _heapify(m) {
        var C = this._arr, z = 2 * m, R = z + 1, F = m;
        z < C.length && (F = C[z].priority < C[F].priority ? z : F, R < C.length && (F = C[R].priority < C[F].priority ? R : F), F !== m && (this._swap(m, F), this._heapify(F)));
      }
      _decrease(m) {
        for (var C = this._arr, z = C[m].priority, R; m !== 0 && (R = m >> 1, !(C[R].priority < z)); ) this._swap(m, R), m = R;
      }
      _swap(m, C) {
        var z = this._arr, R = this._keyIndices, F = z[m], B = z[C];
        z[m] = B, z[C] = F, R[B.key] = m, R[F.key] = C;
      }
    };
    p.exports = S;
  }), g = o((E, p) => {
    var S = d();
    p.exports = C;
    var m = () => 1;
    function C(R, F, B, Y) {
      var Z = function(k) {
        return R.outEdges(k);
      };
      return z(R, String(F), B || m, Y || Z);
    }
    function z(R, F, B, Y) {
      var Z = {}, k = new S(), w, O, L = function(j) {
        var X = j.v !== w ? j.v : j.w, U = Z[X], Q = B(j), ce = O.distance + Q;
        if (Q < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + j + " Weight: " + Q);
        ce < U.distance && (U.distance = ce, U.predecessor = w, k.decrease(X, ce));
      };
      for (R.nodes().forEach(function(j) {
        var X = j === F ? 0 : Number.POSITIVE_INFINITY;
        Z[j] = { distance: X }, k.add(j, X);
      }); k.size() > 0 && (w = k.removeMin(), O = Z[w], O.distance !== Number.POSITIVE_INFINITY); ) Y(w).forEach(L);
      return Z;
    }
  }), v = o((E, p) => {
    var S = g();
    p.exports = m;
    function m(C, z, R) {
      return C.nodes().reduce(function(F, B) {
        return F[B] = S(C, B, z, R), F;
      }, {});
    }
  }), _ = o((E, p) => {
    p.exports = S;
    function S(C, z, R) {
      if (C[z].predecessor !== void 0) throw new Error("Invalid source vertex");
      if (C[R].predecessor === void 0 && R !== z) throw new Error("Invalid destination vertex");
      return { weight: C[R].distance, path: m(C, z, R) };
    }
    function m(C, z, R) {
      for (var F = [], B = R; B !== z; ) F.push(B), B = C[B].predecessor;
      return F.push(z), F.reverse();
    }
  }), b = o((E, p) => {
    p.exports = S;
    function S(m) {
      var C = 0, z = [], R = {}, F = [];
      function B(Y) {
        var Z = R[Y] = { onStack: !0, lowlink: C, index: C++ };
        if (z.push(Y), m.successors(Y).forEach(function(O) {
          Object.hasOwn(R, O) ? R[O].onStack && (Z.lowlink = Math.min(Z.lowlink, R[O].index)) : (B(O), Z.lowlink = Math.min(Z.lowlink, R[O].lowlink));
        }), Z.lowlink === Z.index) {
          var k = [], w;
          do
            w = z.pop(), R[w].onStack = !1, k.push(w);
          while (Y !== w);
          F.push(k);
        }
      }
      return m.nodes().forEach(function(Y) {
        Object.hasOwn(R, Y) || B(Y);
      }), F;
    }
  }), M = o((E, p) => {
    var S = b();
    p.exports = m;
    function m(C) {
      return S(C).filter(function(z) {
        return z.length > 1 || z.length === 1 && C.hasEdge(z[0], z[0]);
      });
    }
  }), I = o((E, p) => {
    p.exports = m;
    var S = () => 1;
    function m(z, R, F) {
      return C(z, R || S, F || function(B) {
        return z.outEdges(B);
      });
    }
    function C(z, R, F) {
      var B = {}, Y = z.nodes();
      return Y.forEach(function(Z) {
        B[Z] = {}, B[Z][Z] = { distance: 0 }, Y.forEach(function(k) {
          Z !== k && (B[Z][k] = { distance: Number.POSITIVE_INFINITY });
        }), F(Z).forEach(function(k) {
          var w = k.v === Z ? k.w : k.v, O = R(k);
          B[Z][w] = { distance: O, predecessor: Z };
        });
      }), Y.forEach(function(Z) {
        var k = B[Z];
        Y.forEach(function(w) {
          var O = B[w];
          Y.forEach(function(L) {
            var j = O[Z], X = k[L], U = O[L], Q = j.distance + X.distance;
            Q < U.distance && (U.distance = Q, U.predecessor = X.predecessor);
          });
        });
      }), B;
    }
  }), P = o((E, p) => {
    function S(C) {
      var z = {}, R = {}, F = [];
      function B(Y) {
        if (Object.hasOwn(R, Y)) throw new m();
        Object.hasOwn(z, Y) || (R[Y] = !0, z[Y] = !0, C.predecessors(Y).forEach(B), delete R[Y], F.push(Y));
      }
      if (C.sinks().forEach(B), Object.keys(z).length !== C.nodeCount()) throw new m();
      return F;
    }
    var m = class extends Error {
      constructor() {
        super(...arguments);
      }
    };
    p.exports = S, S.CycleException = m;
  }), y = o((E, p) => {
    var S = P();
    p.exports = m;
    function m(C) {
      try {
        S(C);
      } catch (z) {
        if (z instanceof S.CycleException) return !1;
        throw z;
      }
      return !0;
    }
  }), T = o((E, p) => {
    p.exports = S;
    function S(C, z, R, F, B) {
      Array.isArray(z) || (z = [z]);
      var Y = (C.isDirected() ? C.successors : C.neighbors).bind(C), Z = {};
      return z.forEach(function(k) {
        if (!C.hasNode(k)) throw new Error("Graph does not have node: " + k);
        B = m(C, k, R === "post", Z, Y, F, B);
      }), B;
    }
    function m(C, z, R, F, B, Y, Z) {
      return Object.hasOwn(F, z) || (F[z] = !0, R || (Z = Y(Z, z)), B(z).forEach(function(k) {
        Z = m(C, k, R, F, B, Y, Z);
      }), R && (Z = Y(Z, z))), Z;
    }
  }), D = o((E, p) => {
    var S = T();
    p.exports = m;
    function m(C, z, R) {
      return S(C, z, R, function(F, B) {
        return F.push(B), F;
      }, []);
    }
  }), K = o((E, p) => {
    var S = D();
    p.exports = m;
    function m(C, z) {
      return S(C, z, "post");
    }
  }), V = o((E, p) => {
    var S = D();
    p.exports = m;
    function m(C, z) {
      return S(C, z, "pre");
    }
  }), W = o((E, p) => {
    var S = s(), m = d();
    p.exports = C;
    function C(z, R) {
      var F = new S(), B = {}, Y = new m(), Z;
      function k(O) {
        var L = O.v === Z ? O.w : O.v, j = Y.priority(L);
        if (j !== void 0) {
          var X = R(O);
          X < j && (B[L] = Z, Y.decrease(L, X));
        }
      }
      if (z.nodeCount() === 0) return F;
      z.nodes().forEach(function(O) {
        Y.add(O, Number.POSITIVE_INFINITY), F.setNode(O);
      }), Y.decrease(z.nodes()[0], 0);
      for (var w = !1; Y.size() > 0; ) {
        if (Z = Y.removeMin(), Object.hasOwn(B, Z)) F.setEdge(Z, B[Z]);
        else {
          if (w) throw new Error("Input graph is not connected: " + z);
          w = !0;
        }
        z.nodeEdges(Z).forEach(k);
      }
      return F;
    }
  }), H = o((E, p) => {
    var S = g(), m = u();
    p.exports = C;
    function C(R, F, B, Y) {
      return z(R, F, B, Y || function(Z) {
        return R.outEdges(Z);
      });
    }
    function z(R, F, B, Y) {
      if (B === void 0) return S(R, F, B, Y);
      for (var Z = !1, k = R.nodes(), w = 0; w < k.length; w++) {
        for (var O = Y(k[w]), L = 0; L < O.length; L++) {
          var j = O[L], X = j.v === k[w] ? j.v : j.w, U = X === j.v ? j.w : j.v;
          B({ v: X, w: U }) < 0 && (Z = !0);
        }
        if (Z) return m(R, F, B, Y);
      }
      return S(R, F, B, Y);
    }
  }), N = o((E, p) => {
    p.exports = { bellmanFord: u(), components: h(), dijkstra: g(), dijkstraAll: v(), extractPath: _(), findCycles: M(), floydWarshall: I(), isAcyclic: y(), postorder: K(), preorder: V(), prim: W(), shortestPaths: H(), reduce: T(), tarjan: b(), topsort: P() };
  }), x = l();
  t.exports = { Graph: x.Graph, json: c(), alg: N(), version: x.version };
}), z0 = we((e, t) => {
  var n = class {
    constructor() {
      let i = {};
      i._next = i._prev = i, this._sentinel = i;
    }
    dequeue() {
      let i = this._sentinel, s = i._prev;
      if (s !== i) return r(s), s;
    }
    enqueue(i) {
      let s = this._sentinel;
      i._prev && i._next && r(i), i._next = s._next, s._next._prev = i, s._next = i, i._prev = s;
    }
    toString() {
      let i = [], s = this._sentinel, a = s._prev;
      for (; a !== s; ) i.push(JSON.stringify(a, o)), a = a._prev;
      return "[" + i.join(", ") + "]";
    }
  };
  function r(i) {
    i._prev._next = i._next, i._next._prev = i._prev, delete i._next, delete i._prev;
  }
  function o(i, s) {
    if (i !== "_next" && i !== "_prev") return s;
  }
  t.exports = n;
}), R0 = we((e, t) => {
  var n = _t().Graph, r = z0();
  t.exports = i;
  var o = () => 1;
  function i(h, d) {
    if (h.nodeCount() <= 1) return [];
    let g = l(h, d || o);
    return s(g.graph, g.buckets, g.zeroIdx).flatMap((v) => h.outEdges(v.v, v.w));
  }
  function s(h, d, g) {
    let v = [], _ = d[d.length - 1], b = d[0], M;
    for (; h.nodeCount(); ) {
      for (; M = b.dequeue(); ) a(h, d, g, M);
      for (; M = _.dequeue(); ) a(h, d, g, M);
      if (h.nodeCount()) {
        for (let I = d.length - 2; I > 0; --I) if (M = d[I].dequeue(), M) {
          v = v.concat(a(h, d, g, M, !0));
          break;
        }
      }
    }
    return v;
  }
  function a(h, d, g, v, _) {
    let b = _ ? [] : void 0;
    return h.inEdges(v.v).forEach((M) => {
      let I = h.edge(M), P = h.node(M.v);
      _ && b.push({ v: M.v, w: M.w }), P.out -= I, c(d, g, P);
    }), h.outEdges(v.v).forEach((M) => {
      let I = h.edge(M), P = M.w, y = h.node(P);
      y.in -= I, c(d, g, y);
    }), h.removeNode(v.v), b;
  }
  function l(h, d) {
    let g = new n(), v = 0, _ = 0;
    h.nodes().forEach((I) => {
      g.setNode(I, { v: I, in: 0, out: 0 });
    }), h.edges().forEach((I) => {
      let P = g.edge(I.v, I.w) || 0, y = d(I), T = P + y;
      g.setEdge(I.v, I.w, T), _ = Math.max(_, g.node(I.v).out += y), v = Math.max(v, g.node(I.w).in += y);
    });
    let b = u(_ + v + 3).map(() => new r()), M = v + 1;
    return g.nodes().forEach((I) => {
      c(b, M, g.node(I));
    }), { graph: g, buckets: b, zeroIdx: M };
  }
  function c(h, d, g) {
    g.out ? g.in ? h[g.out - g.in + d].enqueue(g) : h[h.length - 1].enqueue(g) : h[0].enqueue(g);
  }
  function u(h) {
    let d = [];
    for (let g = 0; g < h; g++) d.push(g);
    return d;
  }
}), Ce = we((e, t) => {
  var n = _t().Graph;
  t.exports = { addBorderNode: d, addDummyNode: r, applyWithChunking: _, asNonCompoundGraph: i, buildLayerMatrix: c, intersectRect: l, mapValues: V, maxRank: b, normalizeRanks: u, notime: P, partition: M, pick: K, predecessorWeights: a, range: D, removeEmptyRanks: h, simplify: o, successorWeights: s, time: I, uniqueId: T, zipObject: W };
  function r(H, N, x, E) {
    for (var p = E; H.hasNode(p); ) p = T(E);
    return x.dummy = N, H.setNode(p, x), p;
  }
  function o(H) {
    let N = new n().setGraph(H.graph());
    return H.nodes().forEach((x) => N.setNode(x, H.node(x))), H.edges().forEach((x) => {
      let E = N.edge(x.v, x.w) || { weight: 0, minlen: 1 }, p = H.edge(x);
      N.setEdge(x.v, x.w, { weight: E.weight + p.weight, minlen: Math.max(E.minlen, p.minlen) });
    }), N;
  }
  function i(H) {
    let N = new n({ multigraph: H.isMultigraph() }).setGraph(H.graph());
    return H.nodes().forEach((x) => {
      H.children(x).length || N.setNode(x, H.node(x));
    }), H.edges().forEach((x) => {
      N.setEdge(x, H.edge(x));
    }), N;
  }
  function s(H) {
    let N = H.nodes().map((x) => {
      let E = {};
      return H.outEdges(x).forEach((p) => {
        E[p.w] = (E[p.w] || 0) + H.edge(p).weight;
      }), E;
    });
    return W(H.nodes(), N);
  }
  function a(H) {
    let N = H.nodes().map((x) => {
      let E = {};
      return H.inEdges(x).forEach((p) => {
        E[p.v] = (E[p.v] || 0) + H.edge(p).weight;
      }), E;
    });
    return W(H.nodes(), N);
  }
  function l(H, N) {
    let x = H.x, E = H.y, p = N.x - x, S = N.y - E, m = H.width / 2, C = H.height / 2;
    if (!p && !S) throw new Error("Not possible to find intersection inside of the rectangle");
    let z, R;
    return Math.abs(S) * m > Math.abs(p) * C ? (S < 0 && (C = -C), z = C * p / S, R = C) : (p < 0 && (m = -m), z = m, R = m * S / p), { x: x + z, y: E + R };
  }
  function c(H) {
    let N = D(b(H) + 1).map(() => []);
    return H.nodes().forEach((x) => {
      let E = H.node(x), p = E.rank;
      p !== void 0 && (N[p][E.order] = x);
    }), N;
  }
  function u(H) {
    let N = H.nodes().map((E) => {
      let p = H.node(E).rank;
      return p === void 0 ? Number.MAX_VALUE : p;
    }), x = _(Math.min, N);
    H.nodes().forEach((E) => {
      let p = H.node(E);
      Object.hasOwn(p, "rank") && (p.rank -= x);
    });
  }
  function h(H) {
    let N = H.nodes().map((m) => H.node(m).rank).filter((m) => m !== void 0), x = _(Math.min, N), E = [];
    H.nodes().forEach((m) => {
      let C = H.node(m).rank - x;
      E[C] || (E[C] = []), E[C].push(m);
    });
    let p = 0, S = H.graph().nodeRankFactor;
    Array.from(E).forEach((m, C) => {
      m === void 0 && C % S !== 0 ? --p : m !== void 0 && p && m.forEach((z) => H.node(z).rank += p);
    });
  }
  function d(H, N, x, E) {
    let p = { width: 0, height: 0 };
    return arguments.length >= 4 && (p.rank = x, p.order = E), r(H, "border", p, N);
  }
  function g(H, N = v) {
    let x = [];
    for (let E = 0; E < H.length; E += N) {
      let p = H.slice(E, E + N);
      x.push(p);
    }
    return x;
  }
  var v = 65535;
  function _(H, N) {
    if (N.length > v) {
      let x = g(N);
      return H.apply(null, x.map((E) => H.apply(null, E)));
    } else return H.apply(null, N);
  }
  function b(H) {
    let N = H.nodes().map((x) => {
      let E = H.node(x).rank;
      return E === void 0 ? Number.MIN_VALUE : E;
    });
    return _(Math.max, N);
  }
  function M(H, N) {
    let x = { lhs: [], rhs: [] };
    return H.forEach((E) => {
      N(E) ? x.lhs.push(E) : x.rhs.push(E);
    }), x;
  }
  function I(H, N) {
    let x = Date.now();
    try {
      return N();
    } finally {
      console.log(H + " time: " + (Date.now() - x) + "ms");
    }
  }
  function P(H, N) {
    return N();
  }
  var y = 0;
  function T(H) {
    var N = ++y;
    return H + ("" + N);
  }
  function D(H, N, x = 1) {
    N == null && (N = H, H = 0);
    let E = (S) => S < N;
    x < 0 && (E = (S) => N < S);
    let p = [];
    for (let S = H; E(S); S += x) p.push(S);
    return p;
  }
  function K(H, N) {
    let x = {};
    for (let E of N) H[E] !== void 0 && (x[E] = H[E]);
    return x;
  }
  function V(H, N) {
    let x = N;
    return typeof N == "string" && (x = (E) => E[N]), Object.entries(H).reduce((E, [p, S]) => (E[p] = x(S, p), E), {});
  }
  function W(H, N) {
    return H.reduce((x, E, p) => (x[E] = N[p], x), {});
  }
}), L0 = we((e, t) => {
  var n = R0(), r = Ce().uniqueId;
  t.exports = { run: o, undo: s };
  function o(a) {
    (a.graph().acyclicer === "greedy" ? n(a, l(a)) : i(a)).forEach((c) => {
      let u = a.edge(c);
      a.removeEdge(c), u.forwardName = c.name, u.reversed = !0, a.setEdge(c.w, c.v, u, r("rev"));
    });
    function l(c) {
      return (u) => c.edge(u).weight;
    }
  }
  function i(a) {
    let l = [], c = {}, u = {};
    function h(d) {
      Object.hasOwn(u, d) || (u[d] = !0, c[d] = !0, a.outEdges(d).forEach((g) => {
        Object.hasOwn(c, g.w) ? l.push(g) : h(g.w);
      }), delete c[d]);
    }
    return a.nodes().forEach(h), l;
  }
  function s(a) {
    a.edges().forEach((l) => {
      let c = a.edge(l);
      if (c.reversed) {
        a.removeEdge(l);
        let u = c.forwardName;
        delete c.reversed, delete c.forwardName, a.setEdge(l.w, l.v, c, u);
      }
    });
  }
}), H0 = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, undo: i };
  function r(s) {
    s.graph().dummyChains = [], s.edges().forEach((a) => o(s, a));
  }
  function o(s, a) {
    let l = a.v, c = s.node(l).rank, u = a.w, h = s.node(u).rank, d = a.name, g = s.edge(a), v = g.labelRank;
    if (h === c + 1) return;
    s.removeEdge(a);
    let _, b, M;
    for (M = 0, ++c; c < h; ++M, ++c) g.points = [], b = { width: 0, height: 0, edgeLabel: g, edgeObj: a, rank: c }, _ = n.addDummyNode(s, "edge", b, "_d"), c === v && (b.width = g.width, b.height = g.height, b.dummy = "edge-label", b.labelpos = g.labelpos), s.setEdge(l, _, { weight: g.weight }, d), M === 0 && s.graph().dummyChains.push(_), l = _;
    s.setEdge(l, u, { weight: g.weight }, d);
  }
  function i(s) {
    s.graph().dummyChains.forEach((a) => {
      let l = s.node(a), c = l.edgeLabel, u;
      for (s.setEdge(l.edgeObj, c); l.dummy; ) u = s.successors(a)[0], s.removeNode(a), c.points.push({ x: l.x, y: l.y }), l.dummy === "edge-label" && (c.x = l.x, c.y = l.y, c.width = l.width, c.height = l.height), a = u, l = s.node(a);
    });
  }
}), co = we((e, t) => {
  var { applyWithChunking: n } = Ce();
  t.exports = { longestPath: r, slack: o };
  function r(i) {
    var s = {};
    function a(l) {
      var c = i.node(l);
      if (Object.hasOwn(s, l)) return c.rank;
      s[l] = !0;
      let u = i.outEdges(l).map((d) => d == null ? Number.POSITIVE_INFINITY : a(d.w) - i.edge(d).minlen);
      var h = n(Math.min, u);
      return h === Number.POSITIVE_INFINITY && (h = 0), c.rank = h;
    }
    i.sources().forEach(a);
  }
  function o(i, s) {
    return i.node(s.w).rank - i.node(s.v).rank - i.edge(s).minlen;
  }
}), cc = we((e, t) => {
  var n = _t().Graph, r = co().slack;
  t.exports = o;
  function o(l) {
    var c = new n({ directed: !1 }), u = l.nodes()[0], h = l.nodeCount();
    c.setNode(u, {});
    for (var d, g; i(c, l) < h; ) d = s(c, l), g = c.hasNode(d.v) ? r(l, d) : -r(l, d), a(c, l, g);
    return c;
  }
  function i(l, c) {
    function u(h) {
      c.nodeEdges(h).forEach((d) => {
        var g = d.v, v = h === g ? d.w : g;
        !l.hasNode(v) && !r(c, d) && (l.setNode(v, {}), l.setEdge(h, v, {}), u(v));
      });
    }
    return l.nodes().forEach(u), l.nodeCount();
  }
  function s(l, c) {
    return c.edges().reduce((u, h) => {
      let d = Number.POSITIVE_INFINITY;
      return l.hasNode(h.v) !== l.hasNode(h.w) && (d = r(c, h)), d < u[0] ? [d, h] : u;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function a(l, c, u) {
    l.nodes().forEach((h) => c.node(h).rank += u);
  }
}), V0 = we((e, t) => {
  var n = cc(), r = co().slack, o = co().longestPath, i = _t().alg.preorder, s = _t().alg.postorder, a = Ce().simplify;
  t.exports = l, l.initLowLimValues = d, l.initCutValues = c, l.calcCutValue = h, l.leaveEdge = v, l.enterEdge = _, l.exchangeEdges = b;
  function l(y) {
    y = a(y), o(y);
    var T = n(y);
    d(T), c(T, y);
    for (var D, K; D = v(T); ) K = _(T, y, D), b(T, y, D, K);
  }
  function c(y, T) {
    var D = s(y, y.nodes());
    D = D.slice(0, D.length - 1), D.forEach((K) => u(y, T, K));
  }
  function u(y, T, D) {
    var K = y.node(D), V = K.parent;
    y.edge(D, V).cutvalue = h(y, T, D);
  }
  function h(y, T, D) {
    var K = y.node(D), V = K.parent, W = !0, H = T.edge(D, V), N = 0;
    return H || (W = !1, H = T.edge(V, D)), N = H.weight, T.nodeEdges(D).forEach((x) => {
      var E = x.v === D, p = E ? x.w : x.v;
      if (p !== V) {
        var S = E === W, m = T.edge(x).weight;
        if (N += S ? m : -m, I(y, D, p)) {
          var C = y.edge(D, p).cutvalue;
          N += S ? -C : C;
        }
      }
    }), N;
  }
  function d(y, T) {
    arguments.length < 2 && (T = y.nodes()[0]), g(y, {}, 1, T);
  }
  function g(y, T, D, K, V) {
    var W = D, H = y.node(K);
    return T[K] = !0, y.neighbors(K).forEach((N) => {
      Object.hasOwn(T, N) || (D = g(y, T, D, N, K));
    }), H.low = W, H.lim = D++, V ? H.parent = V : delete H.parent, D;
  }
  function v(y) {
    return y.edges().find((T) => y.edge(T).cutvalue < 0);
  }
  function _(y, T, D) {
    var K = D.v, V = D.w;
    T.hasEdge(K, V) || (K = D.w, V = D.v);
    var W = y.node(K), H = y.node(V), N = W, x = !1;
    W.lim > H.lim && (N = H, x = !0);
    var E = T.edges().filter((p) => x === P(y, y.node(p.v), N) && x !== P(y, y.node(p.w), N));
    return E.reduce((p, S) => r(T, S) < r(T, p) ? S : p);
  }
  function b(y, T, D, K) {
    var V = D.v, W = D.w;
    y.removeEdge(V, W), y.setEdge(K.v, K.w, {}), d(y), c(y, T), M(y, T);
  }
  function M(y, T) {
    var D = y.nodes().find((V) => !T.node(V).parent), K = i(y, D);
    K = K.slice(1), K.forEach((V) => {
      var W = y.node(V).parent, H = T.edge(V, W), N = !1;
      H || (H = T.edge(W, V), N = !0), T.node(V).rank = T.node(W).rank + (N ? H.minlen : -H.minlen);
    });
  }
  function I(y, T, D) {
    return y.hasEdge(T, D);
  }
  function P(y, T, D) {
    return D.low <= T.lim && T.lim <= D.lim;
  }
}), F0 = we((e, t) => {
  var n = co(), r = n.longestPath, o = cc(), i = V0();
  t.exports = s;
  function s(u) {
    var h = u.graph().ranker;
    if (h instanceof Function) return h(u);
    switch (u.graph().ranker) {
      case "network-simplex":
        c(u);
        break;
      case "tight-tree":
        l(u);
        break;
      case "longest-path":
        a(u);
        break;
      case "none":
        break;
      default:
        c(u);
    }
  }
  var a = r;
  function l(u) {
    r(u), o(u);
  }
  function c(u) {
    i(u);
  }
}), B0 = we((e, t) => {
  t.exports = n;
  function n(i) {
    let s = o(i);
    i.graph().dummyChains.forEach((a) => {
      let l = i.node(a), c = l.edgeObj, u = r(i, s, c.v, c.w), h = u.path, d = u.lca, g = 0, v = h[g], _ = !0;
      for (; a !== c.w; ) {
        if (l = i.node(a), _) {
          for (; (v = h[g]) !== d && i.node(v).maxRank < l.rank; ) g++;
          v === d && (_ = !1);
        }
        if (!_) {
          for (; g < h.length - 1 && i.node(v = h[g + 1]).minRank <= l.rank; ) g++;
          v = h[g];
        }
        i.setParent(a, v), a = i.successors(a)[0];
      }
    });
  }
  function r(i, s, a, l) {
    let c = [], u = [], h = Math.min(s[a].low, s[l].low), d = Math.max(s[a].lim, s[l].lim), g, v;
    g = a;
    do
      g = i.parent(g), c.push(g);
    while (g && (s[g].low > h || d > s[g].lim));
    for (v = g, g = l; (g = i.parent(g)) !== v; ) u.push(g);
    return { path: c.concat(u.reverse()), lca: v };
  }
  function o(i) {
    let s = {}, a = 0;
    function l(c) {
      let u = a;
      i.children(c).forEach(l), s[c] = { low: u, lim: a++ };
    }
    return i.children().forEach(l), s;
  }
}), j0 = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, cleanup: a };
  function r(l) {
    let c = n.addDummyNode(l, "root", {}, "_root"), u = i(l), h = Object.values(u), d = n.applyWithChunking(Math.max, h) - 1, g = 2 * d + 1;
    l.graph().nestingRoot = c, l.edges().forEach((_) => l.edge(_).minlen *= g);
    let v = s(l) + 1;
    l.children().forEach((_) => o(l, c, g, v, d, u, _)), l.graph().nodeRankFactor = g;
  }
  function o(l, c, u, h, d, g, v) {
    let _ = l.children(v);
    if (!_.length) {
      v !== c && l.setEdge(c, v, { weight: 0, minlen: u });
      return;
    }
    let b = n.addBorderNode(l, "_bt"), M = n.addBorderNode(l, "_bb"), I = l.node(v);
    l.setParent(b, v), I.borderTop = b, l.setParent(M, v), I.borderBottom = M, _.forEach((P) => {
      o(l, c, u, h, d, g, P);
      let y = l.node(P), T = y.borderTop ? y.borderTop : P, D = y.borderBottom ? y.borderBottom : P, K = y.borderTop ? h : 2 * h, V = T !== D ? 1 : d - g[v] + 1;
      l.setEdge(b, T, { weight: K, minlen: V, nestingEdge: !0 }), l.setEdge(D, M, { weight: K, minlen: V, nestingEdge: !0 });
    }), l.parent(v) || l.setEdge(c, b, { weight: 0, minlen: d + g[v] });
  }
  function i(l) {
    var c = {};
    function u(h, d) {
      var g = l.children(h);
      g && g.length && g.forEach((v) => u(v, d + 1)), c[h] = d;
    }
    return l.children().forEach((h) => u(h, 1)), c;
  }
  function s(l) {
    return l.edges().reduce((c, u) => c + l.edge(u).weight, 0);
  }
  function a(l) {
    var c = l.graph();
    l.removeNode(c.nestingRoot), delete c.nestingRoot, l.edges().forEach((u) => {
      var h = l.edge(u);
      h.nestingEdge && l.removeEdge(u);
    });
  }
}), K0 = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(i) {
    function s(a) {
      let l = i.children(a), c = i.node(a);
      if (l.length && l.forEach(s), Object.hasOwn(c, "minRank")) {
        c.borderLeft = [], c.borderRight = [];
        for (let u = c.minRank, h = c.maxRank + 1; u < h; ++u) o(i, "borderLeft", "_bl", a, c, u), o(i, "borderRight", "_br", a, c, u);
      }
    }
    i.children().forEach(s);
  }
  function o(i, s, a, l, c, u) {
    let h = { width: 0, height: 0, rank: u, borderType: s }, d = c[s][u - 1], g = n.addDummyNode(i, "border", h, a);
    c[s][u] = g, i.setParent(g, l), d && i.setEdge(d, g, { weight: 1 });
  }
}), Y0 = we((e, t) => {
  t.exports = { adjust: n, undo: r };
  function n(u) {
    let h = u.graph().rankdir.toLowerCase();
    (h === "lr" || h === "rl") && o(u);
  }
  function r(u) {
    let h = u.graph().rankdir.toLowerCase();
    (h === "bt" || h === "rl") && s(u), (h === "lr" || h === "rl") && (l(u), o(u));
  }
  function o(u) {
    u.nodes().forEach((h) => i(u.node(h))), u.edges().forEach((h) => i(u.edge(h)));
  }
  function i(u) {
    let h = u.width;
    u.width = u.height, u.height = h;
  }
  function s(u) {
    u.nodes().forEach((h) => a(u.node(h))), u.edges().forEach((h) => {
      let d = u.edge(h);
      d.points.forEach(a), Object.hasOwn(d, "y") && a(d);
    });
  }
  function a(u) {
    u.y = -u.y;
  }
  function l(u) {
    u.nodes().forEach((h) => c(u.node(h))), u.edges().forEach((h) => {
      let d = u.edge(h);
      d.points.forEach(c), Object.hasOwn(d, "x") && c(d);
    });
  }
  function c(u) {
    let h = u.x;
    u.x = u.y, u.y = h;
  }
}), Z0 = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(o) {
    let i = {}, s = o.nodes().filter((h) => !o.children(h).length), a = s.map((h) => o.node(h).rank), l = n.applyWithChunking(Math.max, a), c = n.range(l + 1).map(() => []);
    function u(h) {
      if (i[h]) return;
      i[h] = !0;
      let d = o.node(h);
      c[d.rank].push(h), o.successors(h).forEach(u);
    }
    return s.sort((h, d) => o.node(h).rank - o.node(d).rank).forEach(u), c;
  }
}), W0 = we((e, t) => {
  var n = Ce().zipObject;
  t.exports = r;
  function r(i, s) {
    let a = 0;
    for (let l = 1; l < s.length; ++l) a += o(i, s[l - 1], s[l]);
    return a;
  }
  function o(i, s, a) {
    let l = n(a, a.map((v, _) => _)), c = s.flatMap((v) => i.outEdges(v).map((_) => ({ pos: l[_.w], weight: i.edge(_).weight })).sort((_, b) => _.pos - b.pos)), u = 1;
    for (; u < a.length; ) u <<= 1;
    let h = 2 * u - 1;
    u -= 1;
    let d = new Array(h).fill(0), g = 0;
    return c.forEach((v) => {
      let _ = v.pos + u;
      d[_] += v.weight;
      let b = 0;
      for (; _ > 0; ) _ % 2 && (b += d[_ + 1]), _ = _ - 1 >> 1, d[_] += v.weight;
      g += v.weight * b;
    }), g;
  }
}), X0 = we((e, t) => {
  t.exports = n;
  function n(r, o = []) {
    return o.map((i) => {
      let s = r.inEdges(i);
      if (s.length) {
        let a = s.reduce((l, c) => {
          let u = r.edge(c), h = r.node(c.v);
          return { sum: l.sum + u.weight * h.order, weight: l.weight + u.weight };
        }, { sum: 0, weight: 0 });
        return { v: i, barycenter: a.sum / a.weight, weight: a.weight };
      } else return { v: i };
    });
  }
}), G0 = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(s, a) {
    let l = {};
    s.forEach((u, h) => {
      let d = l[u.v] = { indegree: 0, in: [], out: [], vs: [u.v], i: h };
      u.barycenter !== void 0 && (d.barycenter = u.barycenter, d.weight = u.weight);
    }), a.edges().forEach((u) => {
      let h = l[u.v], d = l[u.w];
      h !== void 0 && d !== void 0 && (d.indegree++, h.out.push(l[u.w]));
    });
    let c = Object.values(l).filter((u) => !u.indegree);
    return o(c);
  }
  function o(s) {
    let a = [];
    function l(u) {
      return (h) => {
        h.merged || (h.barycenter === void 0 || u.barycenter === void 0 || h.barycenter >= u.barycenter) && i(u, h);
      };
    }
    function c(u) {
      return (h) => {
        h.in.push(u), --h.indegree === 0 && s.push(h);
      };
    }
    for (; s.length; ) {
      let u = s.pop();
      a.push(u), u.in.reverse().forEach(l(u)), u.out.forEach(c(u));
    }
    return a.filter((u) => !u.merged).map((u) => n.pick(u, ["vs", "i", "barycenter", "weight"]));
  }
  function i(s, a) {
    let l = 0, c = 0;
    s.weight && (l += s.barycenter * s.weight, c += s.weight), a.weight && (l += a.barycenter * a.weight, c += a.weight), s.vs = a.vs.concat(s.vs), s.barycenter = l / c, s.weight = c, s.i = Math.min(a.i, s.i), a.merged = !0;
  }
}), q0 = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(s, a) {
    let l = n.partition(s, (b) => Object.hasOwn(b, "barycenter")), c = l.lhs, u = l.rhs.sort((b, M) => M.i - b.i), h = [], d = 0, g = 0, v = 0;
    c.sort(i(!!a)), v = o(h, u, v), c.forEach((b) => {
      v += b.vs.length, h.push(b.vs), d += b.barycenter * b.weight, g += b.weight, v = o(h, u, v);
    });
    let _ = { vs: h.flat(!0) };
    return g && (_.barycenter = d / g, _.weight = g), _;
  }
  function o(s, a, l) {
    let c;
    for (; a.length && (c = a[a.length - 1]).i <= l; ) a.pop(), s.push(c.vs), l++;
    return l;
  }
  function i(s) {
    return (a, l) => a.barycenter < l.barycenter ? -1 : a.barycenter > l.barycenter ? 1 : s ? l.i - a.i : a.i - l.i;
  }
}), U0 = we((e, t) => {
  var n = X0(), r = G0(), o = q0();
  t.exports = i;
  function i(l, c, u, h) {
    let d = l.children(c), g = l.node(c), v = g ? g.borderLeft : void 0, _ = g ? g.borderRight : void 0, b = {};
    v && (d = d.filter((y) => y !== v && y !== _));
    let M = n(l, d);
    M.forEach((y) => {
      if (l.children(y.v).length) {
        let T = i(l, y.v, u, h);
        b[y.v] = T, Object.hasOwn(T, "barycenter") && a(y, T);
      }
    });
    let I = r(M, u);
    s(I, b);
    let P = o(I, h);
    if (v && (P.vs = [v, P.vs, _].flat(!0), l.predecessors(v).length)) {
      let y = l.node(l.predecessors(v)[0]), T = l.node(l.predecessors(_)[0]);
      Object.hasOwn(P, "barycenter") || (P.barycenter = 0, P.weight = 0), P.barycenter = (P.barycenter * P.weight + y.order + T.order) / (P.weight + 2), P.weight += 2;
    }
    return P;
  }
  function s(l, c) {
    l.forEach((u) => {
      u.vs = u.vs.flatMap((h) => c[h] ? c[h].vs : h);
    });
  }
  function a(l, c) {
    l.barycenter !== void 0 ? (l.barycenter = (l.barycenter * l.weight + c.barycenter * c.weight) / (l.weight + c.weight), l.weight += c.weight) : (l.barycenter = c.barycenter, l.weight = c.weight);
  }
}), Q0 = we((e, t) => {
  var n = _t().Graph, r = Ce();
  t.exports = o;
  function o(s, a, l, c) {
    c || (c = s.nodes());
    let u = i(s), h = new n({ compound: !0 }).setGraph({ root: u }).setDefaultNodeLabel((d) => s.node(d));
    return c.forEach((d) => {
      let g = s.node(d), v = s.parent(d);
      (g.rank === a || g.minRank <= a && a <= g.maxRank) && (h.setNode(d), h.setParent(d, v || u), s[l](d).forEach((_) => {
        let b = _.v === d ? _.w : _.v, M = h.edge(b, d), I = M !== void 0 ? M.weight : 0;
        h.setEdge(b, d, { weight: s.edge(_).weight + I });
      }), Object.hasOwn(g, "minRank") && h.setNode(d, { borderLeft: g.borderLeft[a], borderRight: g.borderRight[a] }));
    }), h;
  }
  function i(s) {
    for (var a; s.hasNode(a = r.uniqueId("_root")); ) ;
    return a;
  }
}), J0 = we((e, t) => {
  t.exports = n;
  function n(r, o, i) {
    let s = {}, a;
    i.forEach((l) => {
      let c = r.parent(l), u, h;
      for (; c; ) {
        if (u = r.parent(c), u ? (h = s[u], s[u] = c) : (h = a, a = c), h && h !== c) {
          o.setEdge(h, c);
          return;
        }
        c = u;
      }
    });
  }
}), $0 = we((e, t) => {
  var n = Z0(), r = W0(), o = U0(), i = Q0(), s = J0(), a = _t().Graph, l = Ce();
  t.exports = c;
  function c(g, v = {}) {
    if (typeof v.customOrder == "function") {
      v.customOrder(g, c);
      return;
    }
    let _ = l.maxRank(g), b = u(g, l.range(1, _ + 1), "inEdges"), M = u(g, l.range(_ - 1, -1, -1), "outEdges"), I = n(g);
    if (d(g, I), v.disableOptimalOrderHeuristic) return;
    let P = Number.POSITIVE_INFINITY, y, T = v.constraints || [];
    for (let D = 0, K = 0; K < 4; ++D, ++K) {
      h(D % 2 ? b : M, D % 4 >= 2, T), I = l.buildLayerMatrix(g);
      let V = r(g, I);
      V < P ? (K = 0, y = Object.assign({}, I), P = V) : V === P && (y = structuredClone(I));
    }
    d(g, y);
  }
  function u(g, v, _) {
    let b = /* @__PURE__ */ new Map(), M = (I, P) => {
      b.has(I) || b.set(I, []), b.get(I).push(P);
    };
    for (let I of g.nodes()) {
      let P = g.node(I);
      if (typeof P.rank == "number" && M(P.rank, I), typeof P.minRank == "number" && typeof P.maxRank == "number") for (let y = P.minRank; y <= P.maxRank; y++) y !== P.rank && M(y, I);
    }
    return v.map(function(I) {
      return i(g, I, _, b.get(I) || []);
    });
  }
  function h(g, v, _) {
    let b = new a();
    g.forEach(function(M) {
      _.forEach((y) => b.setEdge(y.left, y.right));
      let I = M.graph().root, P = o(M, I, b, v);
      P.vs.forEach((y, T) => M.node(y).order = T), s(M, b, P.vs);
    });
  }
  function d(g, v) {
    Object.values(v).forEach((_) => _.forEach((b, M) => g.node(b).order = M));
  }
}), em = we((e, t) => {
  var n = _t().Graph, r = Ce();
  t.exports = { positionX: _, findType1Conflicts: o, findType2Conflicts: i, addConflict: a, hasConflict: l, verticalAlignment: c, horizontalCompaction: u, alignCoordinates: g, findSmallestWidthAlignment: d, balance: v };
  function o(I, P) {
    let y = {};
    function T(D, K) {
      let V = 0, W = 0, H = D.length, N = K[K.length - 1];
      return K.forEach((x, E) => {
        let p = s(I, x), S = p ? I.node(p).order : H;
        (p || x === N) && (K.slice(W, E + 1).forEach((m) => {
          I.predecessors(m).forEach((C) => {
            let z = I.node(C), R = z.order;
            (R < V || S < R) && !(z.dummy && I.node(m).dummy) && a(y, C, m);
          });
        }), W = E + 1, V = S);
      }), K;
    }
    return P.length && P.reduce(T), y;
  }
  function i(I, P) {
    let y = {};
    function T(K, V, W, H, N) {
      let x;
      r.range(V, W).forEach((E) => {
        x = K[E], I.node(x).dummy && I.predecessors(x).forEach((p) => {
          let S = I.node(p);
          S.dummy && (S.order < H || S.order > N) && a(y, p, x);
        });
      });
    }
    function D(K, V) {
      let W = -1, H, N = 0;
      return V.forEach((x, E) => {
        if (I.node(x).dummy === "border") {
          let p = I.predecessors(x);
          p.length && (H = I.node(p[0]).order, T(V, N, E, W, H), N = E, W = H);
        }
        T(V, N, V.length, H, K.length);
      }), V;
    }
    return P.length && P.reduce(D), y;
  }
  function s(I, P) {
    if (I.node(P).dummy) return I.predecessors(P).find((y) => I.node(y).dummy);
  }
  function a(I, P, y) {
    if (P > y) {
      let D = P;
      P = y, y = D;
    }
    let T = I[P];
    T || (I[P] = T = {}), T[y] = !0;
  }
  function l(I, P, y) {
    if (P > y) {
      let T = P;
      P = y, y = T;
    }
    return !!I[P] && Object.hasOwn(I[P], y);
  }
  function c(I, P, y, T) {
    let D = {}, K = {}, V = {};
    return P.forEach((W) => {
      W.forEach((H, N) => {
        D[H] = H, K[H] = H, V[H] = N;
      });
    }), P.forEach((W) => {
      let H = -1;
      W.forEach((N) => {
        let x = T(N);
        if (x.length) {
          x = x.sort((p, S) => V[p] - V[S]);
          let E = (x.length - 1) / 2;
          for (let p = Math.floor(E), S = Math.ceil(E); p <= S; ++p) {
            let m = x[p];
            K[N] === N && H < V[m] && !l(y, N, m) && (K[m] = N, K[N] = D[N] = D[m], H = V[m]);
          }
        }
      });
    }), { root: D, align: K };
  }
  function u(I, P, y, T, D) {
    let K = {}, V = h(I, P, y, D), W = D ? "borderLeft" : "borderRight";
    function H(E, p) {
      let S = V.nodes().slice(), m = {}, C = S.pop();
      for (; C; ) {
        if (m[C]) E(C);
        else {
          m[C] = !0, S.push(C);
          for (let z of p(C)) S.push(z);
        }
        C = S.pop();
      }
    }
    function N(E) {
      K[E] = V.inEdges(E).reduce((p, S) => Math.max(p, K[S.v] + V.edge(S)), 0);
    }
    function x(E) {
      let p = V.outEdges(E).reduce((m, C) => Math.min(m, K[C.w] - V.edge(C)), Number.POSITIVE_INFINITY), S = I.node(E);
      p !== Number.POSITIVE_INFINITY && S.borderType !== W && (K[E] = Math.max(K[E], p));
    }
    return H(N, V.predecessors.bind(V)), H(x, V.successors.bind(V)), Object.keys(T).forEach((E) => K[E] = K[y[E]]), K;
  }
  function h(I, P, y, T) {
    let D = new n(), K = I.graph(), V = b(K.nodesep, K.edgesep, T);
    return P.forEach((W) => {
      let H;
      W.forEach((N) => {
        let x = y[N];
        if (D.setNode(x), H) {
          var E = y[H], p = D.edge(E, x);
          D.setEdge(E, x, Math.max(V(I, N, H), p || 0));
        }
        H = N;
      });
    }), D;
  }
  function d(I, P) {
    return Object.values(P).reduce((y, T) => {
      let D = Number.NEGATIVE_INFINITY, K = Number.POSITIVE_INFINITY;
      Object.entries(T).forEach(([W, H]) => {
        let N = M(I, W) / 2;
        D = Math.max(H + N, D), K = Math.min(H - N, K);
      });
      let V = D - K;
      return V < y[0] && (y = [V, T]), y;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function g(I, P) {
    let y = Object.values(P), T = r.applyWithChunking(Math.min, y), D = r.applyWithChunking(Math.max, y);
    ["u", "d"].forEach((K) => {
      ["l", "r"].forEach((V) => {
        let W = K + V, H = I[W];
        if (H === P) return;
        let N = Object.values(H), x = T - r.applyWithChunking(Math.min, N);
        V !== "l" && (x = D - r.applyWithChunking(Math.max, N)), x && (I[W] = r.mapValues(H, (E) => E + x));
      });
    });
  }
  function v(I, P) {
    return r.mapValues(I.ul, (y, T) => {
      if (P) return I[P.toLowerCase()][T];
      {
        let D = Object.values(I).map((K) => K[T]).sort((K, V) => K - V);
        return (D[1] + D[2]) / 2;
      }
    });
  }
  function _(I) {
    let P = r.buildLayerMatrix(I), y = Object.assign(o(I, P), i(I, P)), T = {}, D;
    ["u", "d"].forEach((V) => {
      D = V === "u" ? P : Object.values(P).reverse(), ["l", "r"].forEach((W) => {
        W === "r" && (D = D.map((E) => Object.values(E).reverse()));
        let H = (V === "u" ? I.predecessors : I.successors).bind(I), N = c(I, D, y, H), x = u(I, D, N.root, N.align, W === "r");
        W === "r" && (x = r.mapValues(x, (E) => -E)), T[V + W] = x;
      });
    });
    let K = d(I, T);
    return g(T, K), v(T, I.graph().align);
  }
  function b(I, P, y) {
    return (T, D, K) => {
      let V = T.node(D), W = T.node(K), H = 0, N;
      if (H += V.width / 2, Object.hasOwn(V, "labelpos")) switch (V.labelpos.toLowerCase()) {
        case "l":
          N = -V.width / 2;
          break;
        case "r":
          N = V.width / 2;
          break;
      }
      if (N && (H += y ? N : -N), N = 0, H += (V.dummy ? P : I) / 2, H += (W.dummy ? P : I) / 2, H += W.width / 2, Object.hasOwn(W, "labelpos")) switch (W.labelpos.toLowerCase()) {
        case "l":
          N = W.width / 2;
          break;
        case "r":
          N = -W.width / 2;
          break;
      }
      return N && (H += y ? N : -N), N = 0, H;
    };
  }
  function M(I, P) {
    return I.node(P).width;
  }
}), tm = we((e, t) => {
  var n = Ce(), r = em().positionX;
  t.exports = o;
  function o(s) {
    s = n.asNonCompoundGraph(s), i(s), Object.entries(r(s)).forEach(([a, l]) => s.node(a).x = l);
  }
  function i(s) {
    let a = n.buildLayerMatrix(s), l = s.graph().ranksep, c = s.graph().rankalign, u = 0;
    a.forEach((h) => {
      let d = h.reduce((g, v) => {
        let _ = s.node(v).height;
        return g > _ ? g : _;
      }, 0);
      h.forEach((g) => {
        let v = s.node(g);
        c === "top" ? v.y = u + v.height / 2 : c === "bottom" ? v.y = u + d - v.height / 2 : v.y = u + d / 2;
      }), u += d + l;
    });
  }
}), nm = we((e, t) => {
  var n = L0(), r = H0(), o = F0(), i = Ce().normalizeRanks, s = B0(), a = Ce().removeEmptyRanks, l = j0(), c = K0(), u = Y0(), h = $0(), d = tm(), g = Ce(), v = _t().Graph;
  t.exports = _;
  function _(w, O = {}) {
    let L = O.debugTiming ? g.time : g.notime;
    return L("layout", () => {
      let j = L("  buildLayoutGraph", () => H(w));
      return L("  runLayout", () => b(j, L, O)), L("  updateInputGraph", () => M(w, j)), j;
    });
  }
  function b(w, O, L) {
    O("    makeSpaceForEdgeLabels", () => N(w)), O("    removeSelfEdges", () => F(w)), O("    acyclic", () => n.run(w)), O("    nestingGraph.run", () => l.run(w)), O("    rank", () => o(g.asNonCompoundGraph(w))), O("    injectEdgeLabelProxies", () => x(w)), O("    removeEmptyRanks", () => a(w)), O("    nestingGraph.cleanup", () => l.cleanup(w)), O("    normalizeRanks", () => i(w)), O("    assignRankMinMax", () => E(w)), O("    removeEdgeLabelProxies", () => p(w)), O("    normalize.run", () => r.run(w)), O("    parentDummyChains", () => s(w)), O("    addBorderSegments", () => c(w)), O("    order", () => h(w, L)), O("    insertSelfEdges", () => B(w)), O("    adjustCoordinateSystem", () => u.adjust(w)), O("    position", () => d(w)), O("    positionSelfEdges", () => Y(w)), O("    removeBorderNodes", () => R(w)), O("    normalize.undo", () => r.undo(w)), O("    fixupEdgeLabelCoords", () => C(w)), O("    undoCoordinateSystem", () => u.undo(w)), O("    translateGraph", () => S(w)), O("    assignNodeIntersects", () => m(w)), O("    reversePoints", () => z(w)), O("    acyclic.undo", () => n.undo(w));
  }
  function M(w, O) {
    w.nodes().forEach((L) => {
      let j = w.node(L), X = O.node(L);
      j && (j.x = X.x, j.y = X.y, j.order = X.order, j.rank = X.rank, O.children(L).length && (j.width = X.width, j.height = X.height));
    }), w.edges().forEach((L) => {
      let j = w.edge(L), X = O.edge(L);
      j.points = X.points, Object.hasOwn(X, "x") && (j.x = X.x, j.y = X.y);
    }), w.graph().width = O.graph().width, w.graph().height = O.graph().height;
  }
  var I = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], P = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb", rankalign: "center" }, y = ["acyclicer", "ranker", "rankdir", "align", "rankalign"], T = ["width", "height", "rank"], D = { width: 0, height: 0 }, K = ["minlen", "weight", "width", "height", "labeloffset"], V = { minlen: 1, weight: 1, width: 0, height: 0, labeloffset: 10, labelpos: "r" }, W = ["labelpos"];
  function H(w) {
    let O = new v({ multigraph: !0, compound: !0 }), L = k(w.graph());
    return O.setGraph(Object.assign({}, P, Z(L, I), g.pick(L, y))), w.nodes().forEach((j) => {
      let X = k(w.node(j)), U = Z(X, T);
      Object.keys(D).forEach((Q) => {
        U[Q] === void 0 && (U[Q] = D[Q]);
      }), O.setNode(j, U), O.setParent(j, w.parent(j));
    }), w.edges().forEach((j) => {
      let X = k(w.edge(j));
      O.setEdge(j, Object.assign({}, V, Z(X, K), g.pick(X, W)));
    }), O;
  }
  function N(w) {
    let O = w.graph();
    O.ranksep /= 2, w.edges().forEach((L) => {
      let j = w.edge(L);
      j.minlen *= 2, j.labelpos.toLowerCase() !== "c" && (O.rankdir === "TB" || O.rankdir === "BT" ? j.width += j.labeloffset : j.height += j.labeloffset);
    });
  }
  function x(w) {
    w.edges().forEach((O) => {
      let L = w.edge(O);
      if (L.width && L.height) {
        let j = w.node(O.v), X = { rank: (w.node(O.w).rank - j.rank) / 2 + j.rank, e: O };
        g.addDummyNode(w, "edge-proxy", X, "_ep");
      }
    });
  }
  function E(w) {
    let O = 0;
    w.nodes().forEach((L) => {
      let j = w.node(L);
      j.borderTop && (j.minRank = w.node(j.borderTop).rank, j.maxRank = w.node(j.borderBottom).rank, O = Math.max(O, j.maxRank));
    }), w.graph().maxRank = O;
  }
  function p(w) {
    w.nodes().forEach((O) => {
      let L = w.node(O);
      L.dummy === "edge-proxy" && (w.edge(L.e).labelRank = L.rank, w.removeNode(O));
    });
  }
  function S(w) {
    let O = Number.POSITIVE_INFINITY, L = 0, j = Number.POSITIVE_INFINITY, X = 0, U = w.graph(), Q = U.marginx || 0, ce = U.marginy || 0;
    function me(be) {
      let xe = be.x, He = be.y, ct = be.width, ye = be.height;
      O = Math.min(O, xe - ct / 2), L = Math.max(L, xe + ct / 2), j = Math.min(j, He - ye / 2), X = Math.max(X, He + ye / 2);
    }
    w.nodes().forEach((be) => me(w.node(be))), w.edges().forEach((be) => {
      let xe = w.edge(be);
      Object.hasOwn(xe, "x") && me(xe);
    }), O -= Q, j -= ce, w.nodes().forEach((be) => {
      let xe = w.node(be);
      xe.x -= O, xe.y -= j;
    }), w.edges().forEach((be) => {
      let xe = w.edge(be);
      xe.points.forEach((He) => {
        He.x -= O, He.y -= j;
      }), Object.hasOwn(xe, "x") && (xe.x -= O), Object.hasOwn(xe, "y") && (xe.y -= j);
    }), U.width = L - O + Q, U.height = X - j + ce;
  }
  function m(w) {
    w.edges().forEach((O) => {
      let L = w.edge(O), j = w.node(O.v), X = w.node(O.w), U, Q;
      L.points ? (U = L.points[0], Q = L.points[L.points.length - 1]) : (L.points = [], U = X, Q = j), L.points.unshift(g.intersectRect(j, U)), L.points.push(g.intersectRect(X, Q));
    });
  }
  function C(w) {
    w.edges().forEach((O) => {
      let L = w.edge(O);
      if (Object.hasOwn(L, "x")) switch ((L.labelpos === "l" || L.labelpos === "r") && (L.width -= L.labeloffset), L.labelpos) {
        case "l":
          L.x -= L.width / 2 + L.labeloffset;
          break;
        case "r":
          L.x += L.width / 2 + L.labeloffset;
          break;
      }
    });
  }
  function z(w) {
    w.edges().forEach((O) => {
      let L = w.edge(O);
      L.reversed && L.points.reverse();
    });
  }
  function R(w) {
    w.nodes().forEach((O) => {
      if (w.children(O).length) {
        let L = w.node(O), j = w.node(L.borderTop), X = w.node(L.borderBottom), U = w.node(L.borderLeft[L.borderLeft.length - 1]), Q = w.node(L.borderRight[L.borderRight.length - 1]);
        L.width = Math.abs(Q.x - U.x), L.height = Math.abs(X.y - j.y), L.x = U.x + L.width / 2, L.y = j.y + L.height / 2;
      }
    }), w.nodes().forEach((O) => {
      w.node(O).dummy === "border" && w.removeNode(O);
    });
  }
  function F(w) {
    w.edges().forEach((O) => {
      if (O.v === O.w) {
        var L = w.node(O.v);
        L.selfEdges || (L.selfEdges = []), L.selfEdges.push({ e: O, label: w.edge(O) }), w.removeEdge(O);
      }
    });
  }
  function B(w) {
    var O = g.buildLayerMatrix(w);
    O.forEach((L) => {
      var j = 0;
      L.forEach((X, U) => {
        var Q = w.node(X);
        Q.order = U + j, (Q.selfEdges || []).forEach((ce) => {
          g.addDummyNode(w, "selfedge", { width: ce.label.width, height: ce.label.height, rank: Q.rank, order: U + ++j, e: ce.e, label: ce.label }, "_se");
        }), delete Q.selfEdges;
      });
    });
  }
  function Y(w) {
    w.nodes().forEach((O) => {
      var L = w.node(O);
      if (L.dummy === "selfedge") {
        var j = w.node(L.e.v), X = j.x + j.width / 2, U = j.y, Q = L.x - X, ce = j.height / 2;
        w.setEdge(L.e, L.label), w.removeNode(O), L.label.points = [{ x: X + 2 * Q / 3, y: U - ce }, { x: X + 5 * Q / 6, y: U - ce }, { x: X + Q, y: U }, { x: X + 5 * Q / 6, y: U + ce }, { x: X + 2 * Q / 3, y: U + ce }], L.label.x = L.x, L.label.y = L.y;
      }
    });
  }
  function Z(w, O) {
    return g.mapValues(g.pick(w, O), Number);
  }
  function k(w) {
    var O = {};
    return w && Object.entries(w).forEach(([L, j]) => {
      typeof L == "string" && (L = L.toLowerCase()), O[L] = j;
    }), O;
  }
}), rm = we((e, t) => {
  var n = Ce(), r = _t().Graph;
  t.exports = { debugOrdering: o };
  function o(i) {
    let s = n.buildLayerMatrix(i), a = new r({ compound: !0, multigraph: !0 }).setGraph({});
    return i.nodes().forEach((l) => {
      a.setNode(l, { label: l }), a.setParent(l, "layer" + i.node(l).rank);
    }), i.edges().forEach((l) => a.setEdge(l.v, l.w, {}, l.name)), s.forEach((l, c) => {
      let u = "layer" + c;
      a.setNode(u, { rank: "same" }), l.reduce((h, d) => (a.setEdge(h, d, { style: "invis" }), d));
    }), a;
  }
}), om = we((e, t) => {
  t.exports = "2.0.4";
}), im = we((e, t) => {
  t.exports = { graphlib: _t(), layout: nm(), debug: rm(), util: { time: Ce().time, notime: Ce().notime }, version: om() };
});
const ra = im();
const Ho = 60, uc = 120, sm = 320, am = 8, lm = 28;
function cm(e) {
  const t = String(e?.data?.label ?? e?.id ?? ""), n = Math.ceil(t.length * am + lm);
  return Math.max(uc, Math.min(sm, n));
}
function um(e, t) {
  const n = new ra.graphlib.Graph();
  n.setDefaultEdgeLabel(() => ({})), n.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 80 });
  const r = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = cm(s);
    r.set(s.id, { width: a, height: Ho }), n.setNode(s.id, { width: a, height: Ho });
  }
  for (const s of t)
    n.setEdge(s.source, s.target);
  ra.layout(n);
  const o = e.map((s) => {
    const a = n.node(s.id), l = r.get(s.id) ?? {
      width: uc,
      height: Ho
    }, c = a?.x ?? 0, u = a?.y ?? 0;
    return {
      ...s,
      position: {
        x: c - l.width / 2,
        y: u - l.height / 2
      },
      width: l.width
    };
  }), i = t.map((s) => ({
    ...s,
    type: "default",
    animated: !1,
    markerEnd: { type: "arrowclosed" }
  }));
  return { nodes: o, edges: i };
}
var dm = /* @__PURE__ */ ne("<!> <!>", 1), fm = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj">Node Details</h3> <p class="muted svelte-x6yabj">Click a node to inspect cached metadata and artifact information.</p> <p class="muted svelte-x6yabj">For rich data previews, use `runtime.tap()` or `runtime.peek()` in a Marimo cell.</p>', 1), hm = /* @__PURE__ */ ne("<p><strong>Inputs:</strong> </p>"), gm = /* @__PURE__ */ ne('<p class="doc svelte-x6yabj"> </p>'), vm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Runtime</dt> <dd class="svelte-x6yabj"> </dd>', 1), pm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Returns</dt> <dd class="svelte-x6yabj"> </dd>', 1), mm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Artifact type</dt> <dd class="svelte-x6yabj"> </dd>', 1), ym = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Serializer</dt> <dd class="svelte-x6yabj"> </dd>', 1), _m = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cache entries</dt> <dd class="svelte-x6yabj"> </dd>', 1), wm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Last run</dt> <dd class="svelte-x6yabj"> </dd>', 1), bm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cached at</dt> <dd class="svelte-x6yabj"> </dd>', 1), xm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">File path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), Em = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), km = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Extension</dt> <dd class="svelte-x6yabj"> </dd>', 1), Nm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">MIME</dt> <dd class="svelte-x6yabj"> </dd>', 1), Sm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Size</dt> <dd class="svelte-x6yabj"> </dd>', 1), Cm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Rows</dt> <dd class="svelte-x6yabj"> </dd>', 1), Mm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Files</dt> <dd class="svelte-x6yabj"> </dd>', 1), Im = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Directories</dt> <dd class="svelte-x6yabj"> </dd>', 1), Pm = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Items</dt> <dd class="svelte-x6yabj"> </dd>', 1), Om = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Error</dt> <dd class="svelte-x6yabj"> </dd>', 1), Am = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Summary</dt> <dd class="svelte-x6yabj"> </dd>', 1), Tm = /* @__PURE__ */ ne('<dl class="svelte-x6yabj"><dt class="svelte-x6yabj">Status</dt> <dd class="svelte-x6yabj"> </dd> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!></dl>'), Dm = /* @__PURE__ */ ne('<div class="schema-row svelte-x6yabj"><span> </span> <span> </span></div>'), zm = /* @__PURE__ */ ne('<div class="schema-list svelte-x6yabj"></div>'), Rm = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No schema is available for this node.</p>'), Lm = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"> </code></pre>'), Hm = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No preview available. Run the pipeline first with <code>f.tap_all()</code>.</p>'), Vm = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"><!></code></pre>'), Fm = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">Source code is not available for this node.</p>'), Bm = /* @__PURE__ */ ne('<div class="detail-tabs svelte-x6yabj"><button type="button">Summary</button> <button type="button">Schema</button> <button type="button">Preview</button> <button type="button">Code</button></div> <!>', 1), jm = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj"> </h3> <p class="type-chip svelte-x6yabj"> </p> <!> <!> <!>', 1), Km = /* @__PURE__ */ ne('<div><div class="dag-container svelte-x6yabj"><!></div> <div class="details-shell svelte-x6yabj"><div class="resize-handle svelte-x6yabj" role="separator" aria-label="Resize details panel" aria-orientation="vertical"></div> <aside class="details-panel svelte-x6yabj"><!></aside></div></div>');
function Ym(e, t) {
  ve(t, !0);
  const n = "dark", r = { source: O0, flow: D0 };
  let o = /* @__PURE__ */ ue(500), i = /* @__PURE__ */ ue(Ct([])), s = /* @__PURE__ */ ue(Ct([])), a = /* @__PURE__ */ ue(null), l = /* @__PURE__ */ ue("summary"), c = /* @__PURE__ */ ue(600), u = /* @__PURE__ */ ue(!1), h = /* @__PURE__ */ ue(null);
  function d() {
    G(o, t.bindings.get("chart_height") ?? 500, !0);
    const m = t.bindings.get("graph_nodes") ?? [], C = t.bindings.get("graph_edges") ?? [], z = t.bindings.get("node_statuses") ?? {}, R = um(m, C), F = new Map(We(() => f(i)).filter((B) => B.position != null).map((B) => [B.id, B.position]));
    G(
      i,
      R.nodes.map((B) => {
        const Y = F.get(B.id), Z = z[B.id] ?? {}, k = {
          ...B,
          data: {
            ...B.data,
            runtimeStatus: Z.status ?? void 0,
            runtimeRunning: !!Z.running,
            runtimeElapsedSeconds: Z.elapsed_seconds ?? void 0,
            runtimeError: Z.error ?? void 0
          }
        };
        return Y ? { ...k, position: Y } : k;
      }),
      !0
    ), G(s, R.edges, !0);
  }
  Je(() => {
    d();
    const m = () => {
      d();
    };
    return t.bindings.on?.("change:graph_nodes", m), t.bindings.on?.("change:graph_edges", m), t.bindings.on?.("change:node_statuses", m), t.bindings.on?.("change:chart_height", m), () => {
      t.bindings.off?.("change:graph_nodes", m), t.bindings.off?.("change:graph_edges", m), t.bindings.off?.("change:node_statuses", m), t.bindings.off?.("change:chart_height", m);
    };
  }), Je(() => {
    f(a) && !f(i).some((m) => m.id === f(a)) && G(a, null);
  }), Je(() => {
    f(a), G(l, "summary");
  });
  let g = /* @__PURE__ */ A(() => f(a) ? f(i).find((m) => m.id === f(a)) ?? null : null), v = /* @__PURE__ */ A(() => f(g)?.data?.details ?? null);
  const _ = ({ node: m }) => {
    G(a, m.id, !0);
  };
  function b() {
    G(a, null);
  }
  function M(m) {
    if (m == null || Number.isNaN(m)) return "";
    const C = Number(m);
    return !Number.isFinite(C) || C < 1024 ? `${Math.round(C)} B` : C < 1024 * 1024 ? `${(C / 1024).toFixed(1)} KB` : C < 1024 * 1024 * 1024 ? `${(C / (1024 * 1024)).toFixed(1)} MB` : `${(C / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
  function I(m) {
    return String(m).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }
  function P(m) {
    let C = I(m);
    return C = C.replace(/(^\s*(def|class)\s+[A-Za-z_][A-Za-z0-9_]*)/gm, "<span class=py-keyword>$1</span>"), C = C.replace(/(^\s*#.*$)/gm, "<span class=py-comment>$1</span>"), C = C.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g, "<span class=py-string>$1</span>"), C;
  }
  function y(m, C, z) {
    return Math.max(C, Math.min(z, m));
  }
  function T(m) {
    if (typeof window > "u" || window.matchMedia?.("(max-width: 980px)").matches) return;
    m.preventDefault(), m.stopPropagation();
    const C = m.clientX, z = f(c);
    G(u, !0);
    const R = (B) => {
      const Y = f(h)?.clientWidth ?? window.innerWidth, Z = 360, k = Math.max(440, Y - 260), w = z + (C - B.clientX);
      G(c, y(w, Z, k), !0);
    }, F = () => {
      G(u, !1), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", F), window.removeEventListener("pointercancel", F);
    };
    window.addEventListener("pointermove", R), window.addEventListener("pointerup", F), window.addEventListener("pointercancel", F);
  }
  var D = Km();
  let K;
  var V = te(D), W = te(V);
  a0(W, {
    get nodeTypes() {
      return r;
    },
    colorMode: n,
    fitView: !0,
    nodesDraggable: !0,
    nodesConnectable: !1,
    elementsSelectable: !0,
    onnodeclick: _,
    onpaneclick: b,
    get nodes() {
      return f(i);
    },
    set nodes(m) {
      G(i, m, !0);
    },
    get edges() {
      return f(s);
    },
    set edges(m) {
      G(s, m, !0);
    },
    children: (m, C) => {
      var z = dm(), R = ie(z);
      M0(R, {});
      var F = J(R, 2);
      b0(F, {}), q(m, z);
    },
    $$slots: { default: !0 }
  });
  var H = J(V, 2), N = te(H);
  N.__pointerdown = T;
  var x = J(N, 2), E = te(x);
  {
    var p = (m) => {
      var C = fm();
      q(m, C);
    }, S = (m) => {
      var C = jm(), z = ie(C), R = te(z), F = J(z, 2), B = te(F), Y = J(F, 2);
      {
        var Z = (j) => {
          var X = hm(), U = J(te(X));
          se((Q) => le(U, ` ${Q ?? ""}`), [() => f(g).data.inputs.join(", ")]), q(j, X);
        };
        oe(Y, (j) => {
          f(g).data.inputs?.length && j(Z);
        });
      }
      var k = J(Y, 2);
      {
        var w = (j) => {
          var X = gm(), U = te(X);
          se(() => le(U, f(g).data.docstring)), q(j, X);
        };
        oe(k, (j) => {
          f(g).data.docstring && j(w);
        });
      }
      var O = J(k, 2);
      {
        var L = (j) => {
          var X = Bm(), U = ie(X), Q = te(U);
          Q.__click = () => G(l, "summary");
          let ce;
          var me = J(Q, 2);
          me.__click = () => G(l, "schema");
          let be;
          var xe = J(me, 2);
          xe.__click = () => G(l, "preview");
          let He;
          var ct = J(xe, 2);
          ct.__click = () => G(l, "code");
          let ye;
          var Me = J(U, 2);
          {
            var ut = (Ge) => {
              var dt = Tm(), xt = J(te(dt), 2), So = te(xt), Pr = J(xt, 2);
              {
                var Wt = ($) => {
                  var re = vm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(g).data.runtimeStatus)), q($, re);
                };
                oe(Pr, ($) => {
                  f(g).data.runtimeStatus && $(Wt);
                });
              }
              var Xt = J(Pr, 2);
              {
                var Jn = ($) => {
                  var re = pm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).return_annotation)), q($, re);
                };
                oe(Xt, ($) => {
                  f(v).return_annotation && $(Jn);
                });
              }
              var In = J(Xt, 2);
              {
                var $n = ($) => {
                  var re = mm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).artifact_type)), q($, re);
                };
                oe(In, ($) => {
                  f(v).artifact_type && $($n);
                });
              }
              var Le = J(In, 2);
              {
                var et = ($) => {
                  var re = ym(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).serializer_key)), q($, re);
                };
                oe(Le, ($) => {
                  f(v).serializer_key && $(et);
                });
              }
              var Gt = J(Le, 2);
              {
                var qt = ($) => {
                  var re = _m(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).cache_entry_count)), q($, re);
                };
                oe(Gt, ($) => {
                  f(v).cache_entry_count != null && $(qt);
                });
              }
              var Dt = J(Gt, 2);
              {
                var Ie = ($) => {
                  var re = wm(), de = J(ie(re), 2), fe = te(de);
                  se((un) => le(fe, un), [
                    () => f(v).last_elapsed_seconds < 0.01 ? "<10ms" : f(v).last_elapsed_seconds < 1 ? `${(f(v).last_elapsed_seconds * 1e3).toFixed(0)}ms` : `${f(v).last_elapsed_seconds.toFixed(2)}s`
                  ]), q($, re);
                };
                oe(Dt, ($) => {
                  f(v).last_elapsed_seconds != null && $(Ie);
                });
              }
              var Be = J(Dt, 2);
              {
                var cn = ($) => {
                  var re = bm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).cache_created_at)), q($, re);
                };
                oe(Be, ($) => {
                  f(v).cache_created_at && $(cn);
                });
              }
              var Ut = J(Be, 2);
              {
                var dc = ($) => {
                  var re = xm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).path)), q($, re);
                }, fc = ($) => {
                  var re = Oe(), de = ie(re);
                  {
                    var fe = (un) => {
                      var rs = Em(), Ec = J(ie(rs), 2), kc = te(Ec);
                      se(() => le(kc, f(v).path)), q(un, rs);
                    };
                    oe(
                      de,
                      (un) => {
                        f(v).path && un(fe);
                      },
                      !0
                    );
                  }
                  q($, re);
                };
                oe(Ut, ($) => {
                  f(v).artifact_type === "file" && f(v).path ? $(dc) : $(fc, !1);
                });
              }
              var qi = J(Ut, 2);
              {
                var hc = ($) => {
                  var re = km(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).extension)), q($, re);
                };
                oe(qi, ($) => {
                  f(v).extension && $(hc);
                });
              }
              var Ui = J(qi, 2);
              {
                var gc = ($) => {
                  var re = Nm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).mime_type)), q($, re);
                };
                oe(Ui, ($) => {
                  f(v).mime_type && $(gc);
                });
              }
              var Qi = J(Ui, 2);
              {
                var vc = ($) => {
                  var re = Sm(), de = J(ie(re), 2), fe = te(de);
                  se((un) => le(fe, `${un ?? ""} (${f(v).size_bytes ?? ""} bytes)`), [() => M(f(v).size_bytes)]), q($, re);
                };
                oe(Qi, ($) => {
                  f(v).size_bytes != null && $(vc);
                });
              }
              var Ji = J(Qi, 2);
              {
                var pc = ($) => {
                  var re = Cm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).row_count)), q($, re);
                };
                oe(Ji, ($) => {
                  f(v).row_count != null && $(pc);
                });
              }
              var $i = J(Ji, 2);
              {
                var mc = ($) => {
                  var re = Mm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).file_count)), q($, re);
                };
                oe($i, ($) => {
                  f(v).file_count != null && $(mc);
                });
              }
              var es = J($i, 2);
              {
                var yc = ($) => {
                  var re = Im(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).directory_count)), q($, re);
                };
                oe(es, ($) => {
                  f(v).directory_count != null && $(yc);
                });
              }
              var ts = J(es, 2);
              {
                var _c = ($) => {
                  var re = Pm(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).item_count)), q($, re);
                };
                oe(ts, ($) => {
                  f(v).item_count != null && $(_c);
                });
              }
              var ns = J(ts, 2);
              {
                var wc = ($) => {
                  var re = Om(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).source_error)), q($, re);
                };
                oe(ns, ($) => {
                  f(v).source_error && $(wc);
                });
              }
              var bc = J(ns, 2);
              {
                var xc = ($) => {
                  var re = Am(), de = J(ie(re), 2), fe = te(de);
                  se(() => le(fe, f(v).summary_error)), q($, re);
                };
                oe(bc, ($) => {
                  f(v).summary_error && $(xc);
                });
              }
              se(() => le(So, f(v).artifact_status ?? "unknown")), q(Ge, dt);
            }, ke = (Ge) => {
              var dt = Oe(), xt = ie(dt);
              {
                var So = (Wt) => {
                  var Xt = Oe(), Jn = ie(Xt);
                  {
                    var In = (Le) => {
                      var et = zm();
                      vo(et, 21, () => f(v).schema, Ku, (Gt, qt) => {
                        var Dt = Dm(), Ie = te(Dt), Be = te(Ie), cn = J(Ie, 2), Ut = te(cn);
                        se(() => {
                          le(Be, f(qt).name), le(Ut, f(qt).dtype);
                        }), q(Gt, Dt);
                      }), q(Le, et);
                    }, $n = (Le) => {
                      var et = Rm();
                      q(Le, et);
                    };
                    oe(Jn, (Le) => {
                      f(v).schema?.length ? Le(In) : Le($n, !1);
                    });
                  }
                  q(Wt, Xt);
                }, Pr = (Wt) => {
                  var Xt = Oe(), Jn = ie(Xt);
                  {
                    var In = (Le) => {
                      var et = Oe(), Gt = ie(et);
                      {
                        var qt = (Ie) => {
                          var Be = Lm(), cn = te(Be), Ut = te(cn);
                          se(() => le(Ut, f(v).preview)), q(Ie, Be);
                        }, Dt = (Ie) => {
                          var Be = Hm();
                          q(Ie, Be);
                        };
                        oe(Gt, (Ie) => {
                          f(v).preview ? Ie(qt) : Ie(Dt, !1);
                        });
                      }
                      q(Le, et);
                    }, $n = (Le) => {
                      var et = Oe(), Gt = ie(et);
                      {
                        var qt = (Ie) => {
                          var Be = Vm(), cn = te(Be), Ut = te(cn);
                          Pi(Ut, () => P(f(v).source_code)), q(Ie, Be);
                        }, Dt = (Ie) => {
                          var Be = Fm();
                          q(Ie, Be);
                        };
                        oe(Gt, (Ie) => {
                          f(v).source_code ? Ie(qt) : Ie(Dt, !1);
                        });
                      }
                      q(Le, et);
                    };
                    oe(
                      Jn,
                      (Le) => {
                        f(l) === "preview" ? Le(In) : Le($n, !1);
                      },
                      !0
                    );
                  }
                  q(Wt, Xt);
                };
                oe(
                  xt,
                  (Wt) => {
                    f(l) === "schema" ? Wt(So) : Wt(Pr, !1);
                  },
                  !0
                );
              }
              q(Ge, dt);
            };
            oe(Me, (Ge) => {
              f(l) === "summary" ? Ge(ut) : Ge(ke, !1);
            });
          }
          se(() => {
            ce = Fe(Q, 1, "svelte-x6yabj", null, ce, { active: f(l) === "summary" }), be = Fe(me, 1, "svelte-x6yabj", null, be, { active: f(l) === "schema" }), He = Fe(xe, 1, "svelte-x6yabj", null, He, { active: f(l) === "preview" }), ye = Fe(ct, 1, "svelte-x6yabj", null, ye, { active: f(l) === "code" });
          }), q(j, X);
        };
        oe(O, (j) => {
          f(v) && j(L);
        });
      }
      se(() => {
        le(R, f(g).data.label), le(B, f(g).data.nodeType);
      }), q(m, C);
    };
    oe(E, (m) => {
      f(g) ? m(S, !1) : m(p);
    });
  }
  Qn(D, (m) => G(h, m), () => f(h)), se(() => {
    K = Fe(D, 1, "dag-layout svelte-x6yabj", null, K, { dark: n === "dark", resizing: f(u) }), at(D, `--details-width: ${f(c)}px; --chart-height: ${f(o)}px;`);
  }), q(e, D), pe();
}
go(["pointerdown", "click"]);
const Wm = {
  render({ model: e, el: t }) {
    const n = Hu(Ym, { target: t, props: { bindings: e } });
    return () => Fu(n);
  }
};
export {
  Wm as default
};
