typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
const bc = 1, xc = 2, na = 4, Ec = 8, kc = 16, Nc = 1, Sc = 2, Cc = 4, Mc = 8, Ic = 16, ra = 1, Oc = 2, Oe = /* @__PURE__ */ Symbol(), Pc = "http://www.w3.org/1999/xhtml", Ac = "@attach", Ho = !1;
var co = Array.isArray, Tc = Array.prototype.indexOf, Hn = Array.prototype.includes, uo = Array.from, Dc = Object.defineProperty, Jt = Object.getOwnPropertyDescriptor, oa = Object.getOwnPropertyDescriptors, ia = Object.prototype, zc = Array.prototype, fo = Object.getPrototypeOf, ns = Object.isExtensible;
function $n(e) {
  return typeof e == "function";
}
const Gn = () => {
};
function Rc(e) {
  return e();
}
function Vo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function sa() {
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
function pr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const n = [];
  for (const r of e)
    if (n.push(r), n.length === t) break;
  return n;
}
const De = 2, Wr = 4, mr = 8, ci = 1 << 24, Yt = 16, bt = 32, on = 64, ui = 128, rt = 512, Ae = 1024, ze = 2048, _t = 4096, Je = 8192, Ft = 16384, di = 32768, nn = 65536, rs = 1 << 17, aa = 1 << 18, En = 1 << 19, la = 1 << 20, Lt = 1 << 25, vn = 32768, Fo = 1 << 21, fi = 1 << 22, $t = 1 << 23, Ct = /* @__PURE__ */ Symbol("$state"), ca = /* @__PURE__ */ Symbol("legacy props"), Lc = /* @__PURE__ */ Symbol(""), An = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
function hi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Vc(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Fc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function jc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Bc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Kc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Yc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Zc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Wc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Xc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Gc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
function qc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Uc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ua(e) {
  return e === this.v;
}
function da(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function fa(e) {
  return !da(e, this.v);
}
let qn = !1, Qc = !1;
function Jc() {
  qn = !0;
}
const $c = [];
function ha(e, t = !1, n = !1) {
  return Vr(e, /* @__PURE__ */ new Map(), "", $c, null, n);
}
function Vr(e, t, n, r, o = null, i = !1) {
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
    if (co(e)) {
      var a = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, a), o !== null && t.set(o, a);
      for (var l = 0; l < e.length; l += 1) {
        var c = e[l];
        l in e && (a[l] = Vr(c, t, n, r, null, i));
      }
      return a;
    }
    if (fo(e) === ia) {
      a = {}, t.set(e, a), o !== null && t.set(o, a);
      for (var u in e)
        a[u] = Vr(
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
      return Vr(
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
function Vn(e) {
  Ee = e;
}
function gi(e) {
  return (
    /** @type {T} */
    vi().get(e)
  );
}
function ga(e, t) {
  return vi().set(e, t), t;
}
function eu(e) {
  return vi().has(e);
}
function he(e, t = !1, n) {
  Ee = {
    p: Ee,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    l: qn && !t ? { s: null, u: null, $: [] } : null
  };
}
function ge(e) {
  var t = (
    /** @type {ComponentContext} */
    Ee
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      Aa(r);
  }
  return t.i = !0, Ee = t.p, /** @type {T} */
  {};
}
function yr() {
  return !qn || Ee !== null && Ee.l === null;
}
function vi(e) {
  return Ee === null && hi(), Ee.c ??= new Map(tu(Ee) || void 0);
}
function tu(e) {
  let t = e.p;
  for (; t !== null; ) {
    const n = t.c;
    if (n !== null)
      return n;
    t = t.p;
  }
  return null;
}
let Tn = [];
function nu() {
  var e = Tn;
  Tn = [], Vo(e);
}
function Mt(e) {
  if (Tn.length === 0) {
    var t = Tn;
    queueMicrotask(() => {
      t === Tn && nu();
    });
  }
  Tn.push(e);
}
function va(e) {
  var t = _e;
  if (t === null)
    return fe.f |= $t, e;
  if ((t.f & di) === 0) {
    if ((t.f & ui) === 0)
      throw e;
    t.b.error(e);
  } else
    Fn(e, t);
}
function Fn(e, t) {
  for (; t !== null; ) {
    if ((t.f & ui) !== 0)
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
const ru = -7169;
function Se(e, t) {
  e.f = e.f & ru | t;
}
function pi(e) {
  (e.f & rt) !== 0 || e.deps === null ? Se(e, Ae) : Se(e, _t);
}
function pa(e) {
  if (e !== null)
    for (const t of e)
      (t.f & De) === 0 || (t.f & vn) === 0 || (t.f ^= vn, pa(
        /** @type {Derived} */
        t.deps
      ));
}
function ma(e, t, n) {
  (e.f & ze) !== 0 ? t.add(e) : (e.f & _t) !== 0 && n.add(e), pa(e.deps), Se(e, Ae);
}
const Or = /* @__PURE__ */ new Set();
let Ne = null, ft = null, nt = [], mi = null, jo = !1;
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
        Se(r, _t), vt(r);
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
        wa(o, i);
    } else {
      for (const o of this.#e) o();
      this.#e.clear(), this.#t === 0 && this.#d(), Ne = null, os(r), os(n), this.#a?.resolve();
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
      var s = o.f, a = (s & (bt | on)) !== 0, l = a && (s & Ae) !== 0, c = l || (s & Je) !== 0 || this.#s.has(o);
      if (!c && o.fn !== null) {
        a ? o.f ^= Ae : i !== null && (s & (Wr | mr | ci)) !== 0 ? i.b.defer_effect(o) : (s & Wr) !== 0 ? n.push(o) : Er(o) && ((s & Yt) !== 0 && this.#r.add(o), cr(o));
        var u = o.first;
        if (u !== null) {
          o = u;
          continue;
        }
      }
      var f = o.parent;
      for (o = o.next; o === null && f !== null; )
        f === i && (i = null), o = f.next, f = f.parent;
    }
  }
  /**
   * @param {Effect[]} effects
   */
  #u(t) {
    for (var n = 0; n < t.length; n += 1)
      ma(t[n], this.#i, this.#r);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Source} source
   * @param {any} value
   */
  capture(t, n) {
    n !== Oe && !this.previous.has(t) && this.previous.set(t, n), (t.f & $t) === 0 && (this.current.set(t, t.v), ft?.set(t, t.v));
  }
  activate() {
    Ne = this, this.apply();
  }
  deactivate() {
    Ne === this && (Ne = null, ft = null);
  }
  flush() {
    if (this.activate(), nt.length > 0) {
      if (ou(), Ne !== null && Ne !== this)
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
            ya(c, s, a, l);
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
    this.#t -= 1, t && (this.#o -= 1), !this.#l && (this.#l = !0, Mt(() => {
      this.#l = !1, this.is_deferred() ? nt.length > 0 && this.flush() : this.revive();
    }));
  }
  revive() {
    for (const t of this.#i)
      this.#r.delete(t), Se(t, ze), vt(t);
    for (const t of this.#r)
      Se(t, _t), vt(t);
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
    return (this.#a ??= sa()).promise;
  }
  static ensure() {
    if (Ne === null) {
      const t = Ne = new jt();
      Or.add(Ne), Mt(() => {
        Ne === t && t.flush();
      });
    }
    return Ne;
  }
  apply() {
  }
}
function ou() {
  jo = !0;
  var e = null;
  try {
    for (var t = 0; nt.length > 0; ) {
      var n = jt.ensure();
      if (t++ > 1e3) {
        var r, o;
        iu();
      }
      n.process(nt), en.clear();
    }
  } finally {
    nt = [], jo = !1, mi = null;
  }
}
function iu() {
  try {
    Kc();
  } catch (e) {
    Fn(e, mi);
  }
}
let zt = null;
function os(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var r = e[n++];
      if ((r.f & (Ft | Je)) === 0 && Er(r) && (zt = /* @__PURE__ */ new Set(), cr(r), r.deps === null && r.first === null && r.nodes === null && (r.teardown === null && r.ac === null ? Va(r) : r.fn = null), zt?.size > 0)) {
        en.clear();
        for (const o of zt) {
          if ((o.f & (Ft | Je)) !== 0) continue;
          const i = [o];
          let s = o.parent;
          for (; s !== null; )
            zt.has(s) && (zt.delete(s), i.push(s)), s = s.parent;
          for (let a = i.length - 1; a >= 0; a--) {
            const l = i[a];
            (l.f & (Ft | Je)) === 0 && cr(l);
          }
        }
        zt.clear();
      }
    }
    zt = null;
  }
}
function ya(e, t, n, r) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const o of e.reactions) {
      const i = o.f;
      (i & De) !== 0 ? ya(
        /** @type {Derived} */
        o,
        t,
        n,
        r
      ) : (i & (fi | Yt)) !== 0 && (i & ze) === 0 && _a(o, t, r) && (Se(o, ze), vt(
        /** @type {Effect} */
        o
      ));
    }
}
function _a(e, t, n) {
  const r = n.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const o of e.deps) {
      if (Hn.call(t, o))
        return !0;
      if ((o.f & De) !== 0 && _a(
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
  for (var t = mi = e; t.parent !== null; ) {
    t = t.parent;
    var n = t.f;
    if (jo && t === _e && (n & Yt) !== 0 && (n & aa) === 0)
      return;
    if ((n & (on | bt)) !== 0) {
      if ((n & Ae) === 0) return;
      t.f ^= Ae;
    }
  }
  nt.push(t);
}
function wa(e, t) {
  if (!((e.f & bt) !== 0 && (e.f & Ae) !== 0)) {
    (e.f & ze) !== 0 ? t.d.push(e) : (e.f & _t) !== 0 && t.m.push(e), Se(e, Ae);
    for (var n = e.first; n !== null; )
      wa(n, t), n = n.next;
  }
}
function ba(e) {
  let t = 0, n = pn(0), r;
  return () => {
    bi() && (h(n), Ei(() => (t === 0 && (r = We(() => e(() => ar(n)))), t += 1, () => {
      Mt(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ar(n));
      });
    })));
  };
}
var su = nn | En | ui;
function au(e, t, n) {
  new lu(e, t, n);
}
class lu {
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
  #b = ba(() => (this.#f = pn(this.#u), () => {
    this.#f = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   */
  constructor(t, n, r) {
    this.#e = t, this.#t = n, this.#o = r, this.parent = /** @type {Effect} */
    _e.b, this.is_pending = !!this.#t.pending, this.#a = xr(() => {
      _e.b = this;
      {
        var o = this.#_();
        try {
          this.#i = Ye(() => r(o));
        } catch (i) {
          this.error(i);
        }
        this.#d > 0 ? this.#y() : this.is_pending = !1;
      }
      return () => {
        this.#c?.remove();
      };
    }, su);
  }
  #x() {
    try {
      this.#i = Ye(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  #E() {
    const t = this.#t.pending;
    t && (this.#r = Ye(() => t(this.#e)), Mt(() => {
      var n = this.#_();
      this.#i = this.#m(() => (jt.ensure(), Ye(() => this.#o(n)))), this.#d > 0 ? this.#y() : (fn(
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
    return this.is_pending && (this.#c = Bt(), this.#e.before(this.#c), t = this.#c), t;
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    ma(t, this.#v, this.#p);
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
    var n = _e, r = fe, o = Ee;
    Ot(this.#a), st(this.#a), Vn(this.#a.ctx);
    try {
      return t();
    } catch (i) {
      return va(i), null;
    } finally {
      Ot(n), st(r), Vn(o);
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
    ), Ba(this.#i, this.#l)), this.#r === null && (this.#r = Ye(() => t(this.#e)));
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
        Se(n, _t), vt(n);
      this.#v.clear(), this.#p.clear(), this.#r && fn(this.#r, () => {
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
    this.#w(t), this.#u += t, !(!this.#f || this.#g) && (this.#g = !0, Mt(() => {
      this.#g = !1, this.#f && jn(this.#f, this.#u);
    }));
  }
  get_effect_pending() {
    return this.#b(), h(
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
        Uc();
        return;
      }
      o = !0, i && Gc(), jt.ensure(), this.#u = 0, this.#s !== null && fn(this.#s, () => {
        this.#s = null;
      }), this.is_pending = this.has_pending_snippet(), this.#i = this.#m(() => (this.#h = !1, Ye(() => this.#o(this.#e)))), this.#d > 0 ? this.#y() : this.is_pending = !1;
    };
    Mt(() => {
      try {
        i = !0, n?.(t, s), i = !1;
      } catch (a) {
        Fn(a, this.#a && this.#a.parent);
      }
      r && (this.#s = this.#m(() => {
        jt.ensure(), this.#h = !0;
        try {
          return Ye(() => {
            r(
              this.#e,
              () => t,
              () => s
            );
          });
        } catch (a) {
          return Fn(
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
function xa(e, t, n, r) {
  const o = yr() ? _r : yi;
  var i = e.filter((d) => !d.settled);
  if (n.length === 0 && i.length === 0) {
    r(t.map(o));
    return;
  }
  var s = Ne, a = (
    /** @type {Effect} */
    _e
  ), l = cu(), c = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((d) => d.promise)) : null;
  function u(d) {
    l();
    try {
      r(d);
    } catch (g) {
      (a.f & Ft) === 0 && Fn(g, a);
    }
    s?.deactivate(), Bo();
  }
  if (n.length === 0) {
    c.then(() => u(t.map(o)));
    return;
  }
  function f() {
    l(), Promise.all(n.map((d) => /* @__PURE__ */ uu(d))).then((d) => u([...t.map(o), ...d])).catch((d) => Fn(d, a));
  }
  c ? c.then(f) : f();
}
function cu() {
  var e = _e, t = fe, n = Ee, r = Ne;
  return function(i = !0) {
    Ot(e), st(t), Vn(n), i && r?.activate();
  };
}
function Bo() {
  Ot(null), st(null), Vn(null);
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
  var t = De | ze, n = fe !== null && (fe.f & De) !== 0 ? (
    /** @type {Derived} */
    fe
  ) : null;
  return _e !== null && (_e.f |= En), {
    ctx: Ee,
    deps: null,
    effects: null,
    equals: ua,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Oe
    ),
    wv: 0,
    parent: n ?? _e,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function uu(e, t, n) {
  let r = (
    /** @type {Effect | null} */
    _e
  );
  r === null && Hc();
  var o = (
    /** @type {Boundary} */
    r.b
  ), i = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), s = pn(
    /** @type {V} */
    Oe
  ), a = !fe, l = /* @__PURE__ */ new Map();
  return wu(() => {
    var c = sa();
    i = c.promise;
    try {
      Promise.resolve(e()).then(c.resolve, c.reject).then(() => {
        u === Ne && u.committed && u.deactivate(), Bo();
      });
    } catch (g) {
      c.reject(g), Bo();
    }
    var u = (
      /** @type {Batch} */
      Ne
    );
    if (a) {
      var f = o.is_rendered();
      o.update_pending_count(1), u.increment(f), l.get(u)?.reject(An), l.delete(u), l.set(u, c);
    }
    const d = (g, v = void 0) => {
      if (u.activate(), v)
        v !== An && (s.f |= $t, jn(s, v));
      else {
        (s.f & $t) !== 0 && (s.f ^= $t), jn(s, g);
        for (const [w, b] of l) {
          if (l.delete(w), w === u) break;
          b.reject(An);
        }
      }
      a && (o.update_pending_count(-1), u.decrement(f));
    };
    c.promise.then(d, (g) => d(null, g || "unknown"));
  }), xi(() => {
    for (const c of l.values())
      c.reject(An);
  }), new Promise((c) => {
    function u(f) {
      function d() {
        f === i ? c(s) : u(i);
      }
      f.then(d, d);
    }
    u(i);
  });
}
// @__NO_SIDE_EFFECTS__
function T(e) {
  const t = /* @__PURE__ */ _r(e);
  return Ka(t), t;
}
// @__NO_SIDE_EFFECTS__
function yi(e) {
  const t = /* @__PURE__ */ _r(e);
  return t.equals = fa, t;
}
function Ea(e) {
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
function du(e) {
  for (var t = e.parent; t !== null; ) {
    if ((t.f & De) === 0)
      return (t.f & Ft) === 0 ? (
        /** @type {Effect} */
        t
      ) : null;
    t = t.parent;
  }
  return null;
}
function _i(e) {
  var t, n = _e;
  Ot(du(e));
  try {
    e.f &= ~vn, Ea(e), t = Xa(e);
  } finally {
    Ot(n);
  }
  return t;
}
function ka(e) {
  var t = _i(e);
  if (!e.equals(t) && (e.wv = Za(), (!Ne?.is_fork || e.deps === null) && (e.v = t, e.deps === null))) {
    Se(e, Ae);
    return;
  }
  rn || (ft !== null ? (bi() || Ne?.is_fork) && ft.set(e, t) : pi(e));
}
let Ko = /* @__PURE__ */ new Set();
const en = /* @__PURE__ */ new Map();
let Na = !1;
function pn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ua,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ue(e, t) {
  const n = pn(e);
  return Ka(n), n;
}
// @__NO_SIDE_EFFECTS__
function fu(e, t = !1, n = !0) {
  const r = pn(e);
  return t || (r.equals = fa), qn && n && Ee !== null && Ee.l !== null && (Ee.l.s ??= []).push(r), r;
}
function G(e, t, n = !1) {
  fe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!mt || (fe.f & rs) !== 0) && yr() && (fe.f & (De | Yt | fi | rs)) !== 0 && (ot === null || !Hn.call(ot, e)) && Xc();
  let r = n ? pt(t) : t;
  return jn(e, r);
}
function jn(e, t) {
  if (!e.equals(t)) {
    var n = e.v;
    rn ? en.set(e, t) : en.set(e, n), e.v = t;
    var r = jt.ensure();
    if (r.capture(e, n), (e.f & De) !== 0) {
      const o = (
        /** @type {Derived} */
        e
      );
      (e.f & ze) !== 0 && _i(o), pi(o);
    }
    e.wv = Za(), Sa(e, ze), yr() && _e !== null && (_e.f & Ae) !== 0 && (_e.f & (bt | on)) === 0 && (tt === null ? xu([e]) : tt.push(e)), !r.is_fork && Ko.size > 0 && !Na && hu();
  }
  return t;
}
function hu() {
  Na = !1;
  for (const e of Ko)
    (e.f & Ae) !== 0 && Se(e, _t), Er(e) && cr(e);
  Ko.clear();
}
function ar(e) {
  G(e, e.v + 1);
}
function Sa(e, t) {
  var n = e.reactions;
  if (n !== null)
    for (var r = yr(), o = n.length, i = 0; i < o; i++) {
      var s = n[i], a = s.f;
      if (!(!r && s === _e)) {
        var l = (a & ze) === 0;
        if (l && Se(s, t), (a & De) !== 0) {
          var c = (
            /** @type {Derived} */
            s
          );
          ft?.delete(c), (a & vn) === 0 && (a & rt && (s.f |= vn), Sa(c, _t));
        } else l && ((a & Yt) !== 0 && zt !== null && zt.add(
          /** @type {Effect} */
          s
        ), vt(
          /** @type {Effect} */
          s
        ));
      }
    }
}
function pt(e) {
  if (typeof e != "object" || e === null || Ct in e)
    return e;
  const t = fo(e);
  if (t !== ia && t !== zc)
    return e;
  var n = /* @__PURE__ */ new Map(), r = co(e), o = /* @__PURE__ */ ue(0), i = hn, s = (a) => {
    if (hn === i)
      return a();
    var l = fe, c = hn;
    st(null), as(i);
    var u = a();
    return st(l), as(c), u;
  };
  return r && n.set("length", /* @__PURE__ */ ue(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(a, l, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Zc();
        var u = n.get(l);
        return u === void 0 ? u = s(() => {
          var f = /* @__PURE__ */ ue(c.value);
          return n.set(l, f), f;
        }) : G(u, c.value, !0), !0;
      },
      deleteProperty(a, l) {
        var c = n.get(l);
        if (c === void 0) {
          if (l in a) {
            const u = s(() => /* @__PURE__ */ ue(Oe));
            n.set(l, u), ar(o);
          }
        } else
          G(c, Oe), ar(o);
        return !0;
      },
      get(a, l, c) {
        if (l === Ct)
          return e;
        var u = n.get(l), f = l in a;
        if (u === void 0 && (!f || Jt(a, l)?.writable) && (u = s(() => {
          var g = pt(f ? a[l] : Oe), v = /* @__PURE__ */ ue(g);
          return v;
        }), n.set(l, u)), u !== void 0) {
          var d = h(u);
          return d === Oe ? void 0 : d;
        }
        return Reflect.get(a, l, c);
      },
      getOwnPropertyDescriptor(a, l) {
        var c = Reflect.getOwnPropertyDescriptor(a, l);
        if (c && "value" in c) {
          var u = n.get(l);
          u && (c.value = h(u));
        } else if (c === void 0) {
          var f = n.get(l), d = f?.v;
          if (f !== void 0 && d !== Oe)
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
        if (l === Ct)
          return !0;
        var c = n.get(l), u = c !== void 0 && c.v !== Oe || Reflect.has(a, l);
        if (c !== void 0 || _e !== null && (!u || Jt(a, l)?.writable)) {
          c === void 0 && (c = s(() => {
            var d = u ? pt(a[l]) : Oe, g = /* @__PURE__ */ ue(d);
            return g;
          }), n.set(l, c));
          var f = h(c);
          if (f === Oe)
            return !1;
        }
        return u;
      },
      set(a, l, c, u) {
        var f = n.get(l), d = l in a;
        if (r && l === "length")
          for (var g = c; g < /** @type {Source<number>} */
          f.v; g += 1) {
            var v = n.get(g + "");
            v !== void 0 ? G(v, Oe) : g in a && (v = s(() => /* @__PURE__ */ ue(Oe)), n.set(g + "", v));
          }
        if (f === void 0)
          (!d || Jt(a, l)?.writable) && (f = s(() => /* @__PURE__ */ ue(void 0)), G(f, pt(c)), n.set(l, f));
        else {
          d = f.v !== Oe;
          var w = s(() => pt(c));
          G(f, w);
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
          ar(o);
        }
        return !0;
      },
      ownKeys(a) {
        h(o);
        var l = Reflect.ownKeys(a).filter((f) => {
          var d = n.get(f);
          return d === void 0 || d.v !== Oe;
        });
        for (var [c, u] of n)
          u.v !== Oe && !(c in a) && l.push(c);
        return l;
      },
      setPrototypeOf() {
        Wc();
      }
    }
  );
}
function is(e) {
  try {
    if (e !== null && typeof e == "object" && Ct in e)
      return e[Ct];
  } catch {
  }
  return e;
}
function gu(e, t) {
  return Object.is(is(e), is(t));
}
var je, Ca, Ma, Ia;
function vu() {
  if (je === void 0) {
    je = window, Ca = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ma = Jt(t, "firstChild").get, Ia = Jt(t, "nextSibling").get, ns(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), ns(n) && (n.__t = void 0);
  }
}
function Bt(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return (
    /** @type {TemplateNode | null} */
    Ma.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function wr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ia.call(e)
  );
}
function te(e, t) {
  return /* @__PURE__ */ Ue(e);
}
function oe(e, t = !1) {
  {
    var n = /* @__PURE__ */ Ue(e);
    return n instanceof Comment && n.data === "" ? /* @__PURE__ */ wr(n) : n;
  }
}
function J(e, t = 1, n = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ wr(r);
  return r;
}
function pu(e) {
  e.textContent = "";
}
function Oa() {
  return !1;
}
function mu(e, t) {
  if (t) {
    const n = document.body;
    e.autofocus = !0, Mt(() => {
      document.activeElement === n && e.focus();
    });
  }
}
function wi(e) {
  var t = fe, n = _e;
  st(null), Ot(null);
  try {
    return e();
  } finally {
    st(t), Ot(n);
  }
}
function Pa(e) {
  _e === null && (fe === null && Bc(), jc()), rn && Fc();
}
function yu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lt(e, t, n) {
  var r = _e;
  r !== null && (r.f & Je) !== 0 && (e |= Je);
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
      cr(o), o.f |= di;
    } catch (a) {
      throw Te(o), a;
    }
  else t !== null && vt(o);
  var i = o;
  if (n && i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
  (i.f & En) === 0 && (i = i.first, (e & Yt) !== 0 && (e & nn) !== 0 && i !== null && (i.f |= nn)), i !== null && (i.parent = r, r !== null && yu(i, r), fe !== null && (fe.f & De) !== 0 && (e & on) === 0)) {
    var s = (
      /** @type {Derived} */
      fe
    );
    (s.effects ??= []).push(i);
  }
  return o;
}
function bi() {
  return fe !== null && !mt;
}
function xi(e) {
  const t = lt(mr, null, !1);
  return Se(t, Ae), t.teardown = e, t;
}
function Ze(e) {
  Pa();
  var t = (
    /** @type {Effect} */
    _e.f
  ), n = !fe && (t & bt) !== 0 && (t & di) === 0;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      Ee
    );
    (r.e ??= []).push(e);
  } else
    return Aa(e);
}
function Aa(e) {
  return lt(Wr | la, e, !1);
}
function Ta(e) {
  return Pa(), lt(mr | la, e, !0);
}
function Da(e) {
  jt.ensure();
  const t = lt(on | En, e, !0);
  return () => {
    Te(t);
  };
}
function _u(e) {
  jt.ensure();
  const t = lt(on | En, e, !0);
  return (n = {}) => new Promise((r) => {
    n.outro ? fn(t, () => {
      Te(t), r(void 0);
    }) : (Te(t), r(void 0));
  });
}
function br(e) {
  return lt(Wr, e, !1);
}
function wu(e) {
  return lt(fi | En, e, !0);
}
function Ei(e, t = 0) {
  return lt(mr | t, e, !0);
}
function ie(e, t = [], n = [], r = []) {
  xa(r, t, n, (o) => {
    lt(mr, () => e(...o.map(h)), !0);
  });
}
function xr(e, t = 0) {
  var n = lt(Yt | t, e, !0);
  return n;
}
function za(e, t = 0) {
  var n = lt(ci | t, e, !0);
  return n;
}
function Ye(e) {
  return lt(bt | En, e, !0);
}
function Ra(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = rn, r = fe;
    ss(!0), st(null);
    try {
      t.call(null);
    } finally {
      ss(n), st(r);
    }
  }
}
function La(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const o = n.ac;
    o !== null && wi(() => {
      o.abort(An);
    });
    var r = n.next;
    (n.f & on) !== 0 ? n.parent = null : Te(n, t), n = r;
  }
}
function bu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & bt) === 0 && Te(t), t = n;
  }
}
function Te(e, t = !0) {
  var n = !1;
  (t || (e.f & aa) !== 0) && e.nodes !== null && e.nodes.end !== null && (Ha(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), La(e, t && !n), Xr(e, 0), Se(e, Ft);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const i of r)
      i.stop();
  Ra(e);
  var o = e.parent;
  o !== null && o.first !== null && Va(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = null;
}
function Ha(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ wr(e);
    e.remove(), e = n;
  }
}
function Va(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function fn(e, t, n = !0) {
  var r = [];
  Fa(e, r, !0);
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
function Fa(e, t, n) {
  if ((e.f & Je) === 0) {
    e.f ^= Je;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r)
        (a.is_global || n) && t.push(a);
    for (var o = e.first; o !== null; ) {
      var i = o.next, s = (o.f & nn) !== 0 || // If this is a branch effect without a block effect parent,
      // it means the parent block effect was pruned. In that case,
      // transparency information was transferred to the branch effect.
      (o.f & bt) !== 0 && (e.f & Yt) !== 0;
      Fa(o, t, s ? n : !1), o = i;
    }
  }
}
function ki(e) {
  ja(e, !0);
}
function ja(e, t) {
  if ((e.f & Je) !== 0) {
    e.f ^= Je, (e.f & Ae) === 0 && (Se(e, ze), vt(e));
    for (var n = e.first; n !== null; ) {
      var r = n.next, o = (n.f & nn) !== 0 || (n.f & bt) !== 0;
      ja(n, o ? t : !1), n = r;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const s of i)
        (s.is_global || t) && s.in();
  }
}
function Ba(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var o = n === r ? null : /* @__PURE__ */ wr(n);
      t.append(n), n = o;
    }
}
let Fr = !1, rn = !1;
function ss(e) {
  rn = e;
}
let fe = null, mt = !1;
function st(e) {
  fe = e;
}
let _e = null;
function Ot(e) {
  _e = e;
}
let ot = null;
function Ka(e) {
  fe !== null && (ot === null ? ot = [e] : ot.push(e));
}
let Ke = null, qe = 0, tt = null;
function xu(e) {
  tt = e;
}
let Ya = 1, un = 0, hn = un;
function as(e) {
  hn = e;
}
function Za() {
  return ++Ya;
}
function Er(e) {
  var t = e.f;
  if ((t & ze) !== 0)
    return !0;
  if (t & De && (e.f &= ~vn), (t & _t) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), r = n.length, o = 0; o < r; o++) {
      var i = n[o];
      if (Er(
        /** @type {Derived} */
        i
      ) && ka(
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
function Wa(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(ot !== null && Hn.call(ot, e)))
    for (var o = 0; o < r.length; o++) {
      var i = r[o];
      (i.f & De) !== 0 ? Wa(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (n ? Se(i, ze) : (i.f & Ae) !== 0 && Se(i, _t), vt(
        /** @type {Effect} */
        i
      ));
    }
}
function Xa(e) {
  var t = Ke, n = qe, r = tt, o = fe, i = ot, s = Ee, a = mt, l = hn, c = e.f;
  Ke = /** @type {null | Value[]} */
  null, qe = 0, tt = null, fe = (c & (bt | on)) === 0 ? e : null, ot = null, Vn(e.ctx), mt = !1, hn = ++un, e.ac !== null && (wi(() => {
    e.ac.abort(An);
  }), e.ac = null);
  try {
    e.f |= Fo;
    var u = (
      /** @type {Function} */
      e.fn
    ), f = u(), d = e.deps, g = Ne?.is_fork;
    if (Ke !== null) {
      var v;
      if (g || Xr(e, qe), d !== null && qe > 0)
        for (d.length = qe + Ke.length, v = 0; v < Ke.length; v++)
          d[qe + v] = Ke[v];
      else
        e.deps = d = Ke;
      if (bi() && (e.f & rt) !== 0)
        for (v = qe; v < d.length; v++)
          (d[v].reactions ??= []).push(e);
    } else !g && d !== null && qe < d.length && (Xr(e, qe), d.length = qe);
    if (yr() && tt !== null && !mt && d !== null && (e.f & (De | _t | ze)) === 0)
      for (v = 0; v < /** @type {Source[]} */
      tt.length; v++)
        Wa(
          tt[v],
          /** @type {Effect} */
          e
        );
    if (o !== null && o !== e) {
      if (un++, o.deps !== null)
        for (let w = 0; w < n; w += 1)
          o.deps[w].rv = un;
      if (t !== null)
        for (const w of t)
          w.rv = un;
      tt !== null && (r === null ? r = tt : r.push(.../** @type {Source[]} */
      tt));
    }
    return (e.f & $t) !== 0 && (e.f ^= $t), f;
  } catch (w) {
    return va(w);
  } finally {
    e.f ^= Fo, Ke = t, qe = n, tt = r, fe = o, ot = i, Vn(s), mt = a, hn = l;
  }
}
function Eu(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Tc.call(n, e);
    if (r !== -1) {
      var o = n.length - 1;
      o === 0 ? n = t.reactions = null : (n[r] = n[o], n.pop());
    }
  }
  if (n === null && (t.f & De) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ke === null || !Hn.call(Ke, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & rt) !== 0 && (i.f ^= rt, i.f &= ~vn), pi(i), Ea(i), Xr(i, 0);
  }
}
function Xr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var r = t; r < n.length; r++)
      Eu(e, n[r]);
}
function cr(e) {
  var t = e.f;
  if ((t & Ft) === 0) {
    Se(e, Ae);
    var n = _e, r = Fr;
    _e = e, Fr = !0;
    try {
      (t & (Yt | ci)) !== 0 ? bu(e) : La(e), Ra(e);
      var o = Xa(e);
      e.teardown = typeof o == "function" ? o : null, e.wv = Ya;
      var i;
      Ho && Qc && (e.f & ze) !== 0 && e.deps;
    } finally {
      Fr = r, _e = n;
    }
  }
}
function h(e) {
  var t = e.f, n = (t & De) !== 0;
  if (fe !== null && !mt) {
    var r = _e !== null && (_e.f & Ft) !== 0;
    if (!r && (ot === null || !Hn.call(ot, e))) {
      var o = fe.deps;
      if ((fe.f & Fo) !== 0)
        e.rv < un && (e.rv = un, Ke === null && o !== null && o[qe] === e ? qe++ : Ke === null ? Ke = [e] : Ke.push(e));
      else {
        (fe.deps ??= []).push(e);
        var i = e.reactions;
        i === null ? e.reactions = [fe] : Hn.call(i, fe) || i.push(fe);
      }
    }
  }
  if (rn && en.has(e))
    return en.get(e);
  if (n) {
    var s = (
      /** @type {Derived} */
      e
    );
    if (rn) {
      var a = s.v;
      return ((s.f & Ae) === 0 && s.reactions !== null || qa(s)) && (a = _i(s)), en.set(s, a), a;
    }
    var l = (s.f & rt) === 0 && !mt && fe !== null && (Fr || (fe.f & rt) !== 0), c = s.deps === null;
    Er(s) && (l && (s.f |= rt), ka(s)), l && !c && Ga(s);
  }
  if (ft?.has(e))
    return ft.get(e);
  if ((e.f & $t) !== 0)
    throw e.v;
  return e.v;
}
function Ga(e) {
  if (e.deps !== null) {
    e.f |= rt;
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & De) !== 0 && (t.f & rt) === 0 && Ga(
        /** @type {Derived} */
        t
      );
  }
}
function qa(e) {
  if (e.v === Oe) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (en.has(t) || (t.f & De) !== 0 && qa(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function We(e) {
  var t = mt;
  try {
    return mt = !0, e();
  } finally {
    mt = t;
  }
}
function ku(e, t) {
  var n = {};
  for (var r in e)
    t.includes(r) || (n[r] = e[r]);
  for (var o of Object.getOwnPropertySymbols(e))
    Object.propertyIsEnumerable.call(e, o) && !t.includes(o) && (n[o] = e[o]);
  return n;
}
function Ua(e) {
  if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
    if (Ct in e)
      Yo(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        const n = e[t];
        typeof n == "object" && n && Ct in n && Yo(n);
      }
  }
}
function Yo(e, t = /* @__PURE__ */ new Set()) {
  if (typeof e == "object" && e !== null && // We don't want to traverse DOM elements
  !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime();
    for (let r in e)
      try {
        Yo(e[r], t);
      } catch {
      }
    const n = fo(e);
    if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
      const r = oa(n);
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
const Qa = /* @__PURE__ */ new Set(), Zo = /* @__PURE__ */ new Set();
function Ni(e, t, n, r = {}) {
  function o(i) {
    if (r.capture || rr.call(t, i), !i.cancelBubble)
      return wi(() => n?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Mt(() => {
    t.addEventListener(e, o, r);
  }) : t.addEventListener(e, o, r), o;
}
function Wo(e, t, n, r = {}) {
  var o = Ni(t, e, n, r);
  return () => {
    e.removeEventListener(t, o, r);
  };
}
function Gr(e, t, n, r, o) {
  var i = { capture: r, passive: o }, s = Ni(e, t, n, i);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xi(() => {
    t.removeEventListener(e, s, i);
  });
}
function ho(e) {
  for (var t = 0; t < e.length; t++)
    Qa.add(e[t]);
  for (var n of Zo)
    n(e);
}
let ls = null;
function rr(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, o = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  );
  ls = e;
  var s = 0, a = ls === e && e.__root;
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
    Dc(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || n;
      }
    });
    var u = fe, f = _e;
    st(null), Ot(null);
    try {
      for (var d, g = []; i !== null; ) {
        var v = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var w = i["__" + r];
          w != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i) && w.call(i, e);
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
      e.__root = t, delete e.currentTarget, st(u), Ot(f);
    }
  }
}
function Si(e) {
  var t = document.createElement("template");
  return t.innerHTML = e.replaceAll("<!>", "<!---->"), t.content;
}
function mn(e, t) {
  var n = (
    /** @type {Effect} */
    _e
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  var n = (t & ra) !== 0, r = (t & Oc) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    o === void 0 && (o = Si(i ? e : "<!>" + e), n || (o = /** @type {TemplateNode} */
    /* @__PURE__ */ Ue(o)));
    var s = (
      /** @type {TemplateNode} */
      r || Ca ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (n) {
      var a = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ue(s)
      ), l = (
        /** @type {TemplateNode} */
        s.lastChild
      );
      mn(a, l);
    } else
      mn(s, s);
    return s;
  };
}
// @__NO_SIDE_EFFECTS__
function Nu(e, t, n = "svg") {
  var r = !e.startsWith("<!>"), o = (t & ra) !== 0, i = `<${n}>${r ? e : "<!>" + e}</${n}>`, s;
  return () => {
    if (!s) {
      var a = (
        /** @type {DocumentFragment} */
        Si(i)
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
      ), f = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      mn(u, f);
    } else
      mn(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Re(e, t) {
  return /* @__PURE__ */ Nu(e, t, "svg");
}
function Su(e = "") {
  {
    var t = Bt(e + "");
    return mn(t, t), t;
  }
}
function Pe() {
  var e = document.createDocumentFragment(), t = document.createComment(""), n = Bt();
  return e.append(t, n), mn(t, n), e;
}
function q(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function Cu(e) {
  return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
const Mu = [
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
function Iu(e) {
  return Mu.includes(e);
}
const Ou = {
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
function Pu(e) {
  return e = e.toLowerCase(), Ou[e] ?? e;
}
const Au = ["touchstart", "touchmove"];
function Tu(e) {
  return Au.includes(e);
}
function ce(e, t) {
  var n = t == null ? "" : typeof t == "object" ? t + "" : t;
  n !== (e.__t ??= e.nodeValue) && (e.__t = n, e.nodeValue = n + "");
}
function Du(e, t) {
  return zu(e, t);
}
const In = /* @__PURE__ */ new Map();
function zu(e, { target: t, anchor: n, props: r = {}, events: o, context: i, intro: s = !0 }) {
  vu();
  var a = /* @__PURE__ */ new Set(), l = (f) => {
    for (var d = 0; d < f.length; d++) {
      var g = f[d];
      if (!a.has(g)) {
        a.add(g);
        var v = Tu(g);
        t.addEventListener(g, rr, { passive: v });
        var w = In.get(g);
        w === void 0 ? (document.addEventListener(g, rr, { passive: v }), In.set(g, 1)) : In.set(g, w + 1);
      }
    }
  };
  l(uo(Qa)), Zo.add(l);
  var c = void 0, u = _u(() => {
    var f = n ?? t.appendChild(Bt());
    return au(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (d) => {
        he({});
        var g = (
          /** @type {ComponentContext} */
          Ee
        );
        i && (g.c = i), o && (r.$$events = o), c = e(d, r) || {}, ge();
      }
    ), () => {
      for (var d of a) {
        t.removeEventListener(d, rr);
        var g = (
          /** @type {number} */
          In.get(d)
        );
        --g === 0 ? (document.removeEventListener(d, rr), In.delete(d)) : In.set(d, g);
      }
      Zo.delete(l), f !== n && f.parentNode?.removeChild(f);
    };
  });
  return Xo.set(c, u), c;
}
let Xo = /* @__PURE__ */ new WeakMap();
function Ru(e, t) {
  const n = Xo.get(e);
  return n ? (Xo.delete(e), n(t)) : Promise.resolve();
}
class Ci {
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
        ki(r), this.#o.delete(n);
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
            Ba(s, c), c.append(Bt()), this.#t.set(i, { effect: s, fragment: c });
          } else
            Te(s);
          this.#o.delete(i), this.#n.delete(i);
        };
        this.#a || !r ? (this.#o.add(i), fn(s, a, !1)) : a();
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
    ), o = Oa();
    if (n && !this.#n.has(t) && !this.#t.has(t))
      if (o) {
        var i = document.createDocumentFragment(), s = Bt();
        i.append(s), this.#t.set(t, {
          effect: Ye(() => n(s)),
          fragment: i
        });
      } else
        this.#n.set(
          t,
          Ye(() => n(this.anchor))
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
  var r = new Ci(e);
  xr(() => {
    const o = t() ?? null;
    r.ensure(o, o && ((i) => o(i, ...n)));
  }, nn);
}
function Lu(e) {
  Ee === null && hi(), qn && Ee.l !== null ? Hu(Ee).m.push(e) : Ze(() => {
    const t = We(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Mi(e) {
  Ee === null && hi(), Lu(() => () => We(e));
}
function Hu(e) {
  var t = (
    /** @type {ComponentContextLegacy} */
    e.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
function se(e, t, n = !1) {
  var r = new Ci(e), o = n ? nn : 0;
  function i(s, a) {
    r.ensure(s, a);
  }
  xr(() => {
    var s = !1;
    t((a, l = !0) => {
      s = !0, i(l, a);
    }), s || i(!1, null);
  }, o);
}
function Vu(e, t) {
  return t;
}
function Fu(e, t, n) {
  for (var r = [], o = t.length, i, s = t.length, a = 0; a < o; a++) {
    let f = t[a];
    fn(
      f,
      () => {
        if (i) {
          if (i.pending.delete(f), i.done.add(f), i.pending.size === 0) {
            var d = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Go(uo(i.done)), d.delete(i), d.size === 0 && (e.outrogroups = null);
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
      pu(u), u.append(c), e.items.clear();
    }
    Go(t, !l);
  } else
    i = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(i);
}
function Go(e, t = !0) {
  for (var n = 0; n < e.length; n++)
    Te(e[n], t);
}
var cs;
function go(e, t, n, r, o, i = null) {
  var s = e, a = /* @__PURE__ */ new Map(), l = (t & na) !== 0;
  if (l) {
    var c = (
      /** @type {Element} */
      e
    );
    s = c.appendChild(Bt());
  }
  var u = null, f = /* @__PURE__ */ yi(() => {
    var M = n();
    return co(M) ? M : M == null ? [] : uo(M);
  }), d, g = !0;
  function v() {
    b.fallback = u, ju(b, d, s, t, r), u !== null && (d.length === 0 ? (u.f & Lt) === 0 ? ki(u) : (u.f ^= Lt, or(u, null, s)) : fn(u, () => {
      u = null;
    }));
  }
  var w = xr(() => {
    d = /** @type {V[]} */
    h(f);
    for (var M = d.length, I = /* @__PURE__ */ new Set(), O = (
      /** @type {Batch} */
      Ne
    ), y = Oa(), D = 0; D < M; D += 1) {
      var z = d[D], B = r(z, D), F = g ? null : a.get(B);
      F ? (F.v && jn(F.v, z), F.i && jn(F.i, D), y && O.unskip_effect(F.e)) : (F = Bu(
        a,
        g ? s : cs ??= Bt(),
        z,
        B,
        D,
        o,
        t,
        n
      ), g || (F.e.f |= Lt), a.set(B, F)), I.add(B);
    }
    if (M === 0 && i && !u && (g ? u = Ye(() => i(s)) : (u = Ye(() => i(cs ??= Bt())), u.f |= Lt)), M > I.size && Vc(), !g)
      if (y) {
        for (const [Z, H] of a)
          I.has(Z) || O.skip_effect(H.e);
        O.oncommit(v), O.ondiscard(() => {
        });
      } else
        v();
    h(f);
  }), b = { effect: w, items: a, outrogroups: null, fallback: u };
  g = !1;
}
function er(e) {
  for (; e !== null && (e.f & bt) === 0; )
    e = e.next;
  return e;
}
function ju(e, t, n, r, o) {
  var i = (r & Ec) !== 0, s = t.length, a = e.items, l = er(e.effect.first), c, u = null, f, d = [], g = [], v, w, b, M;
  if (i)
    for (M = 0; M < s; M += 1)
      v = t[M], w = o(v, M), b = /** @type {EachItem} */
      a.get(w).e, (b.f & Lt) === 0 && (b.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(b));
  for (M = 0; M < s; M += 1) {
    if (v = t[M], w = o(v, M), b = /** @type {EachItem} */
    a.get(w).e, e.outrogroups !== null)
      for (const H of e.outrogroups)
        H.pending.delete(b), H.done.delete(b);
    if ((b.f & Lt) !== 0)
      if (b.f ^= Lt, b === l)
        or(b, null, n);
      else {
        var I = u ? u.next : l;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), qt(e, u, b), qt(e, b, I), or(b, I, n), u = b, d = [], g = [], l = er(u.next);
        continue;
      }
    if ((b.f & Je) !== 0 && (ki(b), i && (b.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(b))), b !== l) {
      if (c !== void 0 && c.has(b)) {
        if (d.length < g.length) {
          var O = g[0], y;
          u = O.prev;
          var D = d[0], z = d[d.length - 1];
          for (y = 0; y < d.length; y += 1)
            or(d[y], O, n);
          for (y = 0; y < g.length; y += 1)
            c.delete(g[y]);
          qt(e, D.prev, z.next), qt(e, u, D), qt(e, z, O), l = O, u = z, M -= 1, d = [], g = [];
        } else
          c.delete(b), or(b, l, n), qt(e, b.prev, b.next), qt(e, b, u === null ? e.effect.first : u.next), qt(e, u, b), u = b;
        continue;
      }
      for (d = [], g = []; l !== null && l !== b; )
        (c ??= /* @__PURE__ */ new Set()).add(l), g.push(l), l = er(l.next);
      if (l === null)
        continue;
    }
    (b.f & Lt) === 0 && d.push(b), u = b, l = er(b.next);
  }
  if (e.outrogroups !== null) {
    for (const H of e.outrogroups)
      H.pending.size === 0 && (Go(uo(H.done)), e.outrogroups?.delete(H));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var B = [];
    if (c !== void 0)
      for (b of c)
        (b.f & Je) === 0 && B.push(b);
    for (; l !== null; )
      (l.f & Je) === 0 && l !== e.fallback && B.push(l), l = er(l.next);
    var F = B.length;
    if (F > 0) {
      var Z = (r & na) !== 0 && s === 0 ? n : null;
      if (i) {
        for (M = 0; M < F; M += 1)
          B[M].nodes?.a?.measure();
        for (M = 0; M < F; M += 1)
          B[M].nodes?.a?.fix();
      }
      Fu(e, B, Z);
    }
  }
  i && Mt(() => {
    if (f !== void 0)
      for (b of f)
        b.nodes?.a?.apply();
  });
}
function Bu(e, t, n, r, o, i, s, a) {
  var l = (s & bc) !== 0 ? (s & kc) === 0 ? /* @__PURE__ */ fu(n, !1, !1) : pn(n) : null, c = (s & xc) !== 0 ? pn(o) : null;
  return {
    v: l,
    i: c,
    e: Ye(() => (i(t, l ?? n, c ?? o, a), () => {
      e.delete(r);
    }))
  };
}
function or(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, o = e.nodes.end, i = t && (t.f & Lt) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wr(r)
      );
      if (i.before(r), r === o)
        return;
      r = s;
    }
}
function qt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Ku(e, t, n = !1, r = !1, o = !1) {
  var i = e, s = "";
  ie(() => {
    var a = (
      /** @type {Effect} */
      _e
    );
    if (s !== (s = t() ?? "") && (a.nodes !== null && (Ha(
      a.nodes.start,
      /** @type {TemplateNode} */
      a.nodes.end
    ), a.nodes = null), s !== "")) {
      var l = s + "";
      n ? l = `<svg>${l}</svg>` : r && (l = `<math>${l}</math>`);
      var c = Si(l);
      if ((n || r) && (c = /** @type {Element} */
      /* @__PURE__ */ Ue(c)), mn(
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
function Ii(e, t, n) {
  var r = new Ci(e);
  xr(() => {
    var o = t() ?? null;
    r.ensure(o, o && ((i) => n(i, o)));
  }, nn);
}
function Be(e, t, n) {
  br(() => {
    var r = We(() => t(e, n?.()) || {});
    if (n && r?.update) {
      var o = !1, i = (
        /** @type {any} */
        {}
      );
      Ei(() => {
        var s = n();
        Ua(s), o && da(i, s) && (i = s, r.update(s));
      }), o = !0;
    }
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Yu(e, t) {
  var n = void 0, r;
  za(() => {
    n !== (n = t()) && (r && (Te(r), r = null), n && (r = Ye(() => {
      br(() => (
        /** @type {(node: Element) => void} */
        n(e)
      ));
    })));
  });
}
function Ja(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = Ja(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function Zu() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = Ja(e)) && (r && (r += " "), r += t);
  return r;
}
function kn(e) {
  return typeof e == "object" ? Zu(e) : e ?? "";
}
const us = [...` 	
\r\f \v\uFEFF`];
function Wu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var o in n)
      if (n[o])
        r = r ? r + " " + o : o;
      else if (r.length)
        for (var i = o.length, s = 0; (s = r.indexOf(o, s)) >= 0; ) {
          var a = s + i;
          (s === 0 || us.includes(r[s - 1])) && (a === r.length || us.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
        }
  }
  return r === "" ? null : r;
}
function ds(e, t = !1) {
  var n = t ? " !important;" : ";", r = "";
  for (var o in e) {
    var i = e[o];
    i != null && i !== "" && (r += " " + o + ": " + i + n);
  }
  return r;
}
function So(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Xu(e, t) {
  if (t) {
    var n = "", r, o;
    if (Array.isArray(t) ? (r = t[0], o = t[1]) : r = t, e) {
      e = String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
      var i = !1, s = 0, a = !1, l = [];
      r && l.push(...Object.keys(r).map(So)), o && l.push(...Object.keys(o).map(So));
      var c = 0, u = -1;
      const w = e.length;
      for (var f = 0; f < w; f++) {
        var d = e[f];
        if (a ? d === "/" && e[f - 1] === "*" && (a = !1) : i ? i === d && (i = !1) : d === "/" && e[f + 1] === "*" ? a = !0 : d === '"' || d === "'" ? i = d : d === "(" ? s++ : d === ")" && s--, !a && i === !1 && s === 0) {
          if (d === ":" && u === -1)
            u = f;
          else if (d === ";" || f === w - 1) {
            if (u !== -1) {
              var g = So(e.substring(c, u).trim());
              if (!l.includes(g)) {
                d !== ";" && f++;
                var v = e.substring(c, f).trim();
                n += " " + v + ";";
              }
            }
            c = f + 1, u = -1;
          }
        }
      }
    }
    return r && (n += ds(r)), o && (n += ds(o, !0)), n = n.trim(), n === "" ? null : n;
  }
  return e == null ? null : String(e);
}
function Qe(e, t, n, r, o, i) {
  var s = e.__className;
  if (s !== n || s === void 0) {
    var a = Wu(n, r, i);
    a == null ? e.removeAttribute("class") : t ? e.className = a : e.setAttribute("class", a), e.__className = n;
  } else if (i && o !== i)
    for (var l in i) {
      var c = !!i[l];
      (o == null || c !== !!o[l]) && e.classList.toggle(l, c);
    }
  return i;
}
function Co(e, t = {}, n, r) {
  for (var o in n) {
    var i = n[o];
    t[o] !== i && (n[o] == null ? e.style.removeProperty(o) : e.style.setProperty(o, i, r));
  }
}
function at(e, t, n, r) {
  var o = e.__style;
  if (o !== t) {
    var i = Xu(t, r);
    i == null ? e.removeAttribute("style") : e.style.cssText = i, e.__style = t;
  } else r && (Array.isArray(r) ? (Co(e, n?.[0], r[0]), Co(e, n?.[1], r[1], "important")) : Co(e, n, r));
  return r;
}
function qo(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!co(t))
      return qc();
    for (var r of e.options)
      r.selected = t.includes(fs(r));
    return;
  }
  for (r of e.options) {
    var o = fs(r);
    if (gu(o, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Gu(e) {
  var t = new MutationObserver(() => {
    qo(e, e.__value);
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
  }), xi(() => {
    t.disconnect();
  });
}
function fs(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ut = /* @__PURE__ */ Symbol("class"), Rt = /* @__PURE__ */ Symbol("style"), $a = /* @__PURE__ */ Symbol("is custom element"), el = /* @__PURE__ */ Symbol("is html");
function qu(e, t) {
  t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function de(e, t, n, r) {
  var o = tl(e);
  o[t] !== (o[t] = n) && (t === "loading" && (e[Lc] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && nl(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function Uu(e, t, n, r, o = !1, i = !1) {
  var s = tl(e), a = s[$a], l = !s[el], c = t || {}, u = e.tagName === "OPTION";
  for (var f in t)
    f in n || (n[f] = null);
  n.class ? n.class = kn(n.class) : (r || n[Ut]) && (n.class = null), n[Rt] && (n.style ??= null);
  var d = nl(e);
  for (const O in n) {
    let y = n[O];
    if (u && O === "value" && y == null) {
      e.value = e.__value = "", c[O] = y;
      continue;
    }
    if (O === "class") {
      var g = e.namespaceURI === "http://www.w3.org/1999/xhtml";
      Qe(e, g, y, r, t?.[Ut], n[Ut]), c[O] = y, c[Ut] = n[Ut];
      continue;
    }
    if (O === "style") {
      at(e, y, t?.[Rt], n[Rt]), c[O] = y, c[Rt] = n[Rt];
      continue;
    }
    var v = c[O];
    if (!(y === v && !(y === void 0 && e.hasAttribute(O)))) {
      c[O] = y;
      var w = O[0] + O[1];
      if (w !== "$$")
        if (w === "on") {
          const D = {}, z = "$$" + O;
          let B = O.slice(2);
          var b = Iu(B);
          if (Cu(B) && (B = B.slice(0, -7), D.capture = !0), !b && v) {
            if (y != null) continue;
            e.removeEventListener(B, c[z], D), c[z] = null;
          }
          if (y != null)
            if (b)
              e[`__${B}`] = y, ho([B]);
            else {
              let F = function(Z) {
                c[O].call(this, Z);
              };
              c[z] = Ni(B, e, F, D);
            }
          else b && (e[`__${B}`] = void 0);
        } else if (O === "style")
          de(e, O, y);
        else if (O === "autofocus")
          mu(
            /** @type {HTMLElement} */
            e,
            !!y
          );
        else if (!a && (O === "__value" || O === "value" && y != null))
          e.value = e.__value = y;
        else if (O === "selected" && u)
          qu(
            /** @type {HTMLOptionElement} */
            e,
            y
          );
        else {
          var M = O;
          l || (M = Pu(M));
          var I = M === "defaultValue" || M === "defaultChecked";
          if (y == null && !a && !I)
            if (s[O] = null, M === "value" || M === "checked") {
              let D = (
                /** @type {HTMLInputElement} */
                e
              );
              const z = t === void 0;
              if (M === "value") {
                let B = D.defaultValue;
                D.removeAttribute(M), D.defaultValue = B, D.value = D.__value = z ? B : null;
              } else {
                let B = D.defaultChecked;
                D.removeAttribute(M), D.defaultChecked = B, D.checked = z ? B : !1;
              }
            } else
              e.removeAttribute(O);
          else I || d.includes(M) && (a || typeof y != "string") ? (e[M] = y, M in s && (s[M] = Oe)) : typeof y != "function" && de(e, M, y);
        }
    }
  }
  return c;
}
function sn(e, t, n = [], r = [], o = [], i, s = !1, a = !1) {
  xa(o, n, r, (l) => {
    var c = void 0, u = {}, f = e.nodeName === "SELECT", d = !1;
    if (za(() => {
      var v = t(...l.map(h)), w = Uu(
        e,
        c,
        v,
        i,
        s,
        a
      );
      d && f && "value" in v && qo(
        /** @type {HTMLSelectElement} */
        e,
        v.value
      );
      for (let M of Object.getOwnPropertySymbols(u))
        v[M] || Te(u[M]);
      for (let M of Object.getOwnPropertySymbols(v)) {
        var b = v[M];
        M.description === Ac && (!c || b !== c[M]) && (u[M] && Te(u[M]), u[M] = Ye(() => Yu(e, () => b))), w[M] = b;
      }
      c = w;
    }), f) {
      var g = (
        /** @type {HTMLSelectElement} */
        e
      );
      br(() => {
        qo(
          g,
          /** @type {Record<string | symbol, any>} */
          c.value,
          !0
        ), Gu(g);
      });
    }
    d = !0;
  });
}
function tl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [$a]: e.nodeName.includes("-"),
      [el]: e.namespaceURI === Pc
    }
  );
}
var hs = /* @__PURE__ */ new Map();
function nl(e) {
  var t = e.getAttribute("is") || e.nodeName, n = hs.get(t);
  if (n) return n;
  hs.set(t, n = []);
  for (var r, o = e, i = Element.prototype; i !== o; ) {
    r = oa(o);
    for (var s in r)
      r[s].set && n.push(s);
    o = fo(o);
  }
  return n;
}
class Oi {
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
          Oi.entries.set(n.target, n);
          for (var r of this.#e.get(n.target) || [])
            r(n);
        }
      }
    ));
  }
}
var Qu = /* @__PURE__ */ new Oi({
  box: "border-box"
});
function gs(e, t, n) {
  var r = Qu.observe(e, () => n(e[t]));
  br(() => (We(() => n(e[t])), r));
}
function vs(e, t) {
  return e === t || e?.[Ct] === t;
}
function Un(e = {}, t, n, r) {
  return br(() => {
    var o, i;
    return Ei(() => {
      o = i, i = [], We(() => {
        e !== n(...i) && (t(e, ...i), o && vs(n(...o), e) && t(null, ...o));
      });
    }), () => {
      Mt(() => {
        i && vs(n(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Ju(e = !1) {
  const t = (
    /** @type {ComponentContextLegacy} */
    Ee
  ), n = t.l.u;
  if (!n) return;
  let r = () => Ua(t.s);
  if (e) {
    let o = 0, i = (
      /** @type {Record<string, any>} */
      {}
    );
    const s = /* @__PURE__ */ _r(() => {
      let a = !1;
      const l = t.s;
      for (const c in l)
        l[c] !== i[c] && (i[c] = l[c], a = !0);
      return a && o++, o;
    });
    r = () => h(s);
  }
  n.b.length && Ta(() => {
    ps(t, r), Vo(n.b);
  }), Ze(() => {
    const o = We(() => n.m.map(Rc));
    return () => {
      for (const i of o)
        typeof i == "function" && i();
    };
  }), n.a.length && Ze(() => {
    ps(t, r), Vo(n.a);
  });
}
function ps(e, t) {
  if (e.l.s)
    for (const n of e.l.s) h(n);
  t();
}
let Pr = !1;
function $u(e) {
  var t = Pr;
  try {
    return Pr = !1, [e(), Pr];
  } finally {
    Pr = t;
  }
}
const ed = {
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
function Nn(e, t, n) {
  return new Proxy(
    { props: e, exclude: t },
    ed
  );
}
const td = {
  get(e, t) {
    let n = e.props.length;
    for (; n--; ) {
      let r = e.props[n];
      if ($n(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(e, t, n) {
    let r = e.props.length;
    for (; r--; ) {
      let o = e.props[r];
      $n(o) && (o = o());
      const i = Jt(o, t);
      if (i && i.set)
        return i.set(n), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(e, t) {
    let n = e.props.length;
    for (; n--; ) {
      let r = e.props[n];
      if ($n(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const o = Jt(r, t);
        return o && !o.configurable && (o.configurable = !0), o;
      }
    }
  },
  has(e, t) {
    if (t === Ct || t === ca) return !1;
    for (let n of e.props)
      if ($n(n) && (n = n()), n != null && t in n) return !0;
    return !1;
  },
  ownKeys(e) {
    const t = [];
    for (let n of e.props)
      if ($n(n) && (n = n()), !!n) {
        for (const r in n)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(n))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Pn(...e) {
  return new Proxy({ props: e }, td);
}
function $(e, t, n, r) {
  var o = !qn || (n & Sc) !== 0, i = (n & Mc) !== 0, s = (n & Ic) !== 0, a = (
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
    var f = Ct in e || ca in e;
    u = Jt(e, t)?.set ?? (f && t in e ? (O) => e[t] = O : void 0);
  }
  var d, g = !1;
  i ? [d, g] = $u(() => (
    /** @type {V} */
    e[t]
  )) : d = /** @type {V} */
  e[t], d === void 0 && r !== void 0 && (d = c(), u && (o && Yc(), u(d)));
  var v;
  if (o ? v = () => {
    var O = (
      /** @type {V} */
      e[t]
    );
    return O === void 0 ? c() : (l = !0, O);
  } : v = () => {
    var O = (
      /** @type {V} */
      e[t]
    );
    return O !== void 0 && (a = /** @type {V} */
    void 0), O === void 0 ? a : O;
  }, o && (n & Cc) === 0)
    return v;
  if (u) {
    var w = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, y) {
        return arguments.length > 0 ? ((!o || !y || w || g) && u(y ? v() : O), O) : v();
      })
    );
  }
  var b = !1, M = ((n & Nc) !== 0 ? _r : yi)(() => (b = !1, v()));
  i && h(M);
  var I = (
    /** @type {Effect} */
    _e
  );
  return (
    /** @type {() => V} */
    (function(O, y) {
      if (arguments.length > 0) {
        const D = y ? h(M) : o && i ? pt(O) : O;
        return G(M, D), b = !0, a !== void 0 && (a = D), O;
      }
      return rn && b || (I.f & Ft) !== 0 ? M.v : h(M);
    })
  );
}
var nd = { value: () => {
} };
function vo() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    n[r] = [];
  }
  return new jr(n);
}
function jr(e) {
  this._ = e;
}
function rd(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
jr.prototype = vo.prototype = {
  constructor: jr,
  on: function(e, t) {
    var n = this._, r = rd(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = od(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = ms(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = ms(n[o], e.name, null);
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
function od(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ms(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = nd, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Uo = "http://www.w3.org/1999/xhtml";
const ys = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Uo,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function po(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ys.hasOwnProperty(t) ? { space: ys[t], local: e } : e;
}
function id(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Uo && t.documentElement.namespaceURI === Uo ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function sd(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function rl(e) {
  var t = po(e);
  return (t.local ? sd : id)(t);
}
function ad() {
}
function Pi(e) {
  return e == null ? ad : function() {
    return this.querySelector(e);
  };
}
function ld(e) {
  typeof e != "function" && (e = Pi(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new $e(r, this._parents);
}
function cd(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function ud() {
  return [];
}
function ol(e) {
  return e == null ? ud : function() {
    return this.querySelectorAll(e);
  };
}
function dd(e) {
  return function() {
    return cd(e.apply(this, arguments));
  };
}
function fd(e) {
  typeof e == "function" ? e = dd(e) : e = ol(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new $e(r, o);
}
function il(e) {
  return function() {
    return this.matches(e);
  };
}
function sl(e) {
  return function(t) {
    return t.matches(e);
  };
}
var hd = Array.prototype.find;
function gd(e) {
  return function() {
    return hd.call(this.children, e);
  };
}
function vd() {
  return this.firstElementChild;
}
function pd(e) {
  return this.select(e == null ? vd : gd(typeof e == "function" ? e : sl(e)));
}
var md = Array.prototype.filter;
function yd() {
  return Array.from(this.children);
}
function _d(e) {
  return function() {
    return md.call(this.children, e);
  };
}
function wd(e) {
  return this.selectAll(e == null ? yd : _d(typeof e == "function" ? e : sl(e)));
}
function bd(e) {
  typeof e != "function" && (e = il(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new $e(r, this._parents);
}
function al(e) {
  return new Array(e.length);
}
function xd() {
  return new $e(this._enter || this._groups.map(al), this._parents);
}
function qr(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
qr.prototype = {
  constructor: qr,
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
function Ed(e) {
  return function() {
    return e;
  };
}
function kd(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new qr(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function Nd(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, f = i.length, d = new Array(u), g;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (d[a] = g = s.call(l, l.__data__, a, t) + "", c.has(g) ? o[a] = l : c.set(g, l));
  for (a = 0; a < f; ++a)
    g = s.call(e, i[a], a, i) + "", (l = c.get(g)) ? (r[a] = l, l.__data__ = i[a], c.delete(g)) : n[a] = new qr(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(d[a]) === l && (o[a] = l);
}
function Sd(e) {
  return e.__data__;
}
function Cd(e, t) {
  if (!arguments.length) return Array.from(this, Sd);
  var n = t ? Nd : kd, r = this._parents, o = this._groups;
  typeof e != "function" && (e = Ed(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], f = o[c], d = f.length, g = Md(e.call(u, u && u.__data__, c, r)), v = g.length, w = a[c] = new Array(v), b = s[c] = new Array(v), M = l[c] = new Array(d);
    n(u, f, w, b, M, g, t);
    for (var I = 0, O = 0, y, D; I < v; ++I)
      if (y = w[I]) {
        for (I >= O && (O = I + 1); !(D = b[O]) && ++O < v; ) ;
        y._next = D || null;
      }
  }
  return s = new $e(s, r), s._enter = a, s._exit = l, s;
}
function Md(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Id() {
  return new $e(this._exit || this._groups.map(al), this._parents);
}
function Od(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function Pd(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], f = c.length, d = a[l] = new Array(f), g, v = 0; v < f; ++v)
      (g = c[v] || u[v]) && (d[v] = g);
  for (; l < o; ++l)
    a[l] = n[l];
  return new $e(a, this._parents);
}
function Ad() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function Td(e) {
  e || (e = Dd);
  function t(f, d) {
    return f && d ? e(f.__data__, d.__data__) : !f - !d;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new $e(o, this._parents).order();
}
function Dd(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function zd() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Rd() {
  return Array.from(this);
}
function Ld() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function Hd() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Vd() {
  return !this.node();
}
function Fd(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function jd(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Bd(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Kd(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Yd(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Zd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Wd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Xd(e, t) {
  var n = po(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Bd : jd : typeof t == "function" ? n.local ? Wd : Zd : n.local ? Yd : Kd)(n, t));
}
function ll(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Gd(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function qd(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Ud(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function Qd(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Gd : typeof t == "function" ? Ud : qd)(e, t, n ?? "")) : Bn(this.node(), e);
}
function Bn(e, t) {
  return e.style.getPropertyValue(t) || ll(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Jd(e) {
  return function() {
    delete this[e];
  };
}
function $d(e, t) {
  return function() {
    this[e] = t;
  };
}
function ef(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function tf(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Jd : typeof t == "function" ? ef : $d)(e, t)) : this.node()[e];
}
function cl(e) {
  return e.trim().split(/^|\s+/);
}
function Ai(e) {
  return e.classList || new ul(e);
}
function ul(e) {
  this._node = e, this._names = cl(e.getAttribute("class") || "");
}
ul.prototype = {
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
function dl(e, t) {
  for (var n = Ai(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function fl(e, t) {
  for (var n = Ai(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function nf(e) {
  return function() {
    dl(this, e);
  };
}
function rf(e) {
  return function() {
    fl(this, e);
  };
}
function of(e, t) {
  return function() {
    (t.apply(this, arguments) ? dl : fl)(this, e);
  };
}
function sf(e, t) {
  var n = cl(e + "");
  if (arguments.length < 2) {
    for (var r = Ai(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? of : t ? nf : rf)(n, t));
}
function af() {
  this.textContent = "";
}
function lf(e) {
  return function() {
    this.textContent = e;
  };
}
function cf(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function uf(e) {
  return arguments.length ? this.each(e == null ? af : (typeof e == "function" ? cf : lf)(e)) : this.node().textContent;
}
function df() {
  this.innerHTML = "";
}
function ff(e) {
  return function() {
    this.innerHTML = e;
  };
}
function hf(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function gf(e) {
  return arguments.length ? this.each(e == null ? df : (typeof e == "function" ? hf : ff)(e)) : this.node().innerHTML;
}
function vf() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function pf() {
  return this.each(vf);
}
function mf() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function yf() {
  return this.each(mf);
}
function _f(e) {
  var t = typeof e == "function" ? e : rl(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function wf() {
  return null;
}
function bf(e, t) {
  var n = typeof e == "function" ? e : rl(e), r = t == null ? wf : typeof t == "function" ? t : Pi(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function xf() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Ef() {
  return this.each(xf);
}
function kf() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Nf() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Sf(e) {
  return this.select(e ? Nf : kf);
}
function Cf(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Mf(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function If(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function Of(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function Pf(e, t, n) {
  return function() {
    var r = this.__on, o, i = Mf(t);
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
function Af(e, t, n) {
  var r = If(e + ""), o, i = r.length, s;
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
  for (a = t ? Pf : Of, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function hl(e, t, n) {
  var r = ll(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function Tf(e, t) {
  return function() {
    return hl(this, e, t);
  };
}
function Df(e, t) {
  return function() {
    return hl(this, e, t.apply(this, arguments));
  };
}
function zf(e, t) {
  return this.each((typeof t == "function" ? Df : Tf)(e, t));
}
function* Rf() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var gl = [null];
function $e(e, t) {
  this._groups = e, this._parents = t;
}
function kr() {
  return new $e([[document.documentElement]], gl);
}
function Lf() {
  return this;
}
$e.prototype = kr.prototype = {
  constructor: $e,
  select: ld,
  selectAll: fd,
  selectChild: pd,
  selectChildren: wd,
  filter: bd,
  data: Cd,
  enter: xd,
  exit: Id,
  join: Od,
  merge: Pd,
  selection: Lf,
  order: Ad,
  sort: Td,
  call: zd,
  nodes: Rd,
  node: Ld,
  size: Hd,
  empty: Vd,
  each: Fd,
  attr: Xd,
  style: Qd,
  property: tf,
  classed: sf,
  text: uf,
  html: gf,
  raise: pf,
  lower: yf,
  append: _f,
  insert: bf,
  remove: Ef,
  clone: Sf,
  datum: Cf,
  on: Af,
  dispatch: zf,
  [Symbol.iterator]: Rf
};
function ht(e) {
  return typeof e == "string" ? new $e([[document.querySelector(e)]], [document.documentElement]) : new $e([[e]], gl);
}
function Hf(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Nt(e, t) {
  if (e = Hf(e), t === void 0 && (t = e.currentTarget), t) {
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
const Vf = { passive: !1 }, ur = { capture: !0, passive: !1 };
function Mo(e) {
  e.stopImmediatePropagation();
}
function zn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function vl(e) {
  var t = e.document.documentElement, n = ht(e).on("dragstart.drag", zn, ur);
  "onselectstart" in t ? n.on("selectstart.drag", zn, ur) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function pl(e, t) {
  var n = e.document.documentElement, r = ht(e).on("dragstart.drag", null);
  t && (r.on("click.drag", zn, ur), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ar = (e) => () => e;
function Qo(e, {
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
Qo.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function Ff(e) {
  return !e.ctrlKey && !e.button;
}
function jf() {
  return this.parentNode;
}
function Bf(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Kf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Yf() {
  var e = Ff, t = jf, n = Bf, r = Kf, o = {}, i = vo("start", "drag", "end"), s = 0, a, l, c, u, f = 0;
  function d(y) {
    y.on("mousedown.drag", g).filter(r).on("touchstart.drag", b).on("touchmove.drag", M, Vf).on("touchend.drag touchcancel.drag", I).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function g(y, D) {
    if (!(u || !e.call(this, y, D))) {
      var z = O(this, t.call(this, y, D), y, D, "mouse");
      z && (ht(y.view).on("mousemove.drag", v, ur).on("mouseup.drag", w, ur), vl(y.view), Mo(y), c = !1, a = y.clientX, l = y.clientY, z("start", y));
    }
  }
  function v(y) {
    if (zn(y), !c) {
      var D = y.clientX - a, z = y.clientY - l;
      c = D * D + z * z > f;
    }
    o.mouse("drag", y);
  }
  function w(y) {
    ht(y.view).on("mousemove.drag mouseup.drag", null), pl(y.view, c), zn(y), o.mouse("end", y);
  }
  function b(y, D) {
    if (e.call(this, y, D)) {
      var z = y.changedTouches, B = t.call(this, y, D), F = z.length, Z, H;
      for (Z = 0; Z < F; ++Z)
        (H = O(this, B, y, D, z[Z].identifier, z[Z])) && (Mo(y), H("start", y, z[Z]));
    }
  }
  function M(y) {
    var D = y.changedTouches, z = D.length, B, F;
    for (B = 0; B < z; ++B)
      (F = o[D[B].identifier]) && (zn(y), F("drag", y, D[B]));
  }
  function I(y) {
    var D = y.changedTouches, z = D.length, B, F;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), B = 0; B < z; ++B)
      (F = o[D[B].identifier]) && (Mo(y), F("end", y, D[B]));
  }
  function O(y, D, z, B, F, Z) {
    var H = i.copy(), k = Nt(Z || z, D), x, E, p;
    if ((p = n.call(y, new Qo("beforestart", {
      sourceEvent: z,
      target: d,
      identifier: F,
      active: s,
      x: k[0],
      y: k[1],
      dx: 0,
      dy: 0,
      dispatch: H
    }), B)) != null)
      return x = p.x - k[0] || 0, E = p.y - k[1] || 0, function S(m, N, A) {
        var R = k, V;
        switch (m) {
          case "start":
            o[F] = S, V = s++;
            break;
          case "end":
            delete o[F], --s;
          // falls through
          case "drag":
            k = Nt(A || N, D), V = s;
            break;
        }
        H.call(
          m,
          y,
          new Qo(m, {
            sourceEvent: N,
            subject: p,
            target: d,
            identifier: F,
            active: V,
            x: k[0] + x,
            y: k[1] + E,
            dx: k[0] - R[0],
            dy: k[1] - R[1],
            dispatch: H
          }),
          B
        );
      };
  }
  return d.filter = function(y) {
    return arguments.length ? (e = typeof y == "function" ? y : Ar(!!y), d) : e;
  }, d.container = function(y) {
    return arguments.length ? (t = typeof y == "function" ? y : Ar(y), d) : t;
  }, d.subject = function(y) {
    return arguments.length ? (n = typeof y == "function" ? y : Ar(y), d) : n;
  }, d.touchable = function(y) {
    return arguments.length ? (r = typeof y == "function" ? y : Ar(!!y), d) : r;
  }, d.on = function() {
    var y = i.on.apply(i, arguments);
    return y === i ? d : y;
  }, d.clickDistance = function(y) {
    return arguments.length ? (f = (y = +y) * y, d) : Math.sqrt(f);
  }, d;
}
function Ti(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ml(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function Nr() {
}
var dr = 0.7, Ur = 1 / dr, Rn = "\\s*([+-]?\\d+)\\s*", fr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", It = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Zf = /^#([0-9a-f]{3,8})$/, Wf = new RegExp(`^rgb\\(${Rn},${Rn},${Rn}\\)$`), Xf = new RegExp(`^rgb\\(${It},${It},${It}\\)$`), Gf = new RegExp(`^rgba\\(${Rn},${Rn},${Rn},${fr}\\)$`), qf = new RegExp(`^rgba\\(${It},${It},${It},${fr}\\)$`), Uf = new RegExp(`^hsl\\(${fr},${It},${It}\\)$`), Qf = new RegExp(`^hsla\\(${fr},${It},${It},${fr}\\)$`), _s = {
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
Ti(Nr, yn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: ws,
  // Deprecated! Use color.formatHex.
  formatHex: ws,
  formatHex8: Jf,
  formatHsl: $f,
  formatRgb: bs,
  toString: bs
});
function ws() {
  return this.rgb().formatHex();
}
function Jf() {
  return this.rgb().formatHex8();
}
function $f() {
  return yl(this).formatHsl();
}
function bs() {
  return this.rgb().formatRgb();
}
function yn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Zf.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? xs(t) : n === 3 ? new Xe(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Tr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Tr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Wf.exec(e)) ? new Xe(t[1], t[2], t[3], 1) : (t = Xf.exec(e)) ? new Xe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Gf.exec(e)) ? Tr(t[1], t[2], t[3], t[4]) : (t = qf.exec(e)) ? Tr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Uf.exec(e)) ? Ns(t[1], t[2] / 100, t[3] / 100, 1) : (t = Qf.exec(e)) ? Ns(t[1], t[2] / 100, t[3] / 100, t[4]) : _s.hasOwnProperty(e) ? xs(_s[e]) : e === "transparent" ? new Xe(NaN, NaN, NaN, 0) : null;
}
function xs(e) {
  return new Xe(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Tr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new Xe(e, t, n, r);
}
function eh(e) {
  return e instanceof Nr || (e = yn(e)), e ? (e = e.rgb(), new Xe(e.r, e.g, e.b, e.opacity)) : new Xe();
}
function Jo(e, t, n, r) {
  return arguments.length === 1 ? eh(e) : new Xe(e, t, n, r ?? 1);
}
function Xe(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Ti(Xe, Jo, ml(Nr, {
  brighter(e) {
    return e = e == null ? Ur : Math.pow(Ur, e), new Xe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? dr : Math.pow(dr, e), new Xe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Xe(gn(this.r), gn(this.g), gn(this.b), Qr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Es,
  // Deprecated! Use color.formatHex.
  formatHex: Es,
  formatHex8: th,
  formatRgb: ks,
  toString: ks
}));
function Es() {
  return `#${dn(this.r)}${dn(this.g)}${dn(this.b)}`;
}
function th() {
  return `#${dn(this.r)}${dn(this.g)}${dn(this.b)}${dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ks() {
  const e = Qr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${gn(this.r)}, ${gn(this.g)}, ${gn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Qr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function gn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function dn(e) {
  return e = gn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Ns(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new gt(e, t, n, r);
}
function yl(e) {
  if (e instanceof gt) return new gt(e.h, e.s, e.l, e.opacity);
  if (e instanceof Nr || (e = yn(e)), !e) return new gt();
  if (e instanceof gt) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new gt(s, a, l, e.opacity);
}
function nh(e, t, n, r) {
  return arguments.length === 1 ? yl(e) : new gt(e, t, n, r ?? 1);
}
function gt(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Ti(gt, nh, ml(Nr, {
  brighter(e) {
    return e = e == null ? Ur : Math.pow(Ur, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? dr : Math.pow(dr, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new Xe(
      Io(e >= 240 ? e - 240 : e + 120, o, r),
      Io(e, o, r),
      Io(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new gt(Ss(this.h), Dr(this.s), Dr(this.l), Qr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Qr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ss(this.h)}, ${Dr(this.s) * 100}%, ${Dr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ss(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Dr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Io(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Di = (e) => () => e;
function rh(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function oh(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function ih(e) {
  return (e = +e) == 1 ? _l : function(t, n) {
    return n - t ? oh(t, n, e) : Di(isNaN(t) ? n : t);
  };
}
function _l(e, t) {
  var n = t - e;
  return n ? rh(e, n) : Di(isNaN(e) ? t : e);
}
const Jr = (function e(t) {
  var n = ih(t);
  function r(o, i) {
    var s = n((o = Jo(o)).r, (i = Jo(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = _l(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function sh(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o) r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function ah(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function lh(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s) o[s] = lr(e[s], t[s]);
  for (; s < n; ++s) i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = o[s](a);
    return i;
  };
}
function ch(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(r) {
    return n.setTime(e * (1 - r) + t * r), n;
  };
}
function St(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function uh(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = lr(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n) r[o] = n[o](i);
    return r;
  };
}
var $o = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Oo = new RegExp($o.source, "g");
function dh(e) {
  return function() {
    return e;
  };
}
function fh(e) {
  return function(t) {
    return e(t) + "";
  };
}
function wl(e, t) {
  var n = $o.lastIndex = Oo.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = $o.exec(e)) && (o = Oo.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: St(r, o) })), n = Oo.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? fh(l[0].x) : dh(t) : (t = l.length, function(c) {
    for (var u = 0, f; u < t; ++u) a[(f = l[u]).i] = f.x(c);
    return a.join("");
  });
}
function lr(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Di(t) : (n === "number" ? St : n === "string" ? (r = yn(t)) ? (t = r, Jr) : wl : t instanceof yn ? Jr : t instanceof Date ? ch : ah(t) ? sh : Array.isArray(t) ? lh : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? uh : St)(e, t);
}
var Cs = 180 / Math.PI, ei = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function bl(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * Cs,
    skewX: Math.atan(l) * Cs,
    scaleX: s,
    scaleY: a
  };
}
var zr;
function hh(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ei : bl(t.a, t.b, t.c, t.d, t.e, t.f);
}
function gh(e) {
  return e == null || (zr || (zr = document.createElementNS("http://www.w3.org/2000/svg", "g")), zr.setAttribute("transform", e), !(e = zr.transform.baseVal.consolidate())) ? ei : (e = e.matrix, bl(e.a, e.b, e.c, e.d, e.e, e.f));
}
function xl(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, f, d, g, v) {
    if (c !== f || u !== d) {
      var w = g.push("translate(", null, t, null, n);
      v.push({ i: w - 4, x: St(c, f) }, { i: w - 2, x: St(u, d) });
    } else (f || d) && g.push("translate(" + f + t + d + n);
  }
  function s(c, u, f, d) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), d.push({ i: f.push(o(f) + "rotate(", null, r) - 2, x: St(c, u) })) : u && f.push(o(f) + "rotate(" + u + r);
  }
  function a(c, u, f, d) {
    c !== u ? d.push({ i: f.push(o(f) + "skewX(", null, r) - 2, x: St(c, u) }) : u && f.push(o(f) + "skewX(" + u + r);
  }
  function l(c, u, f, d, g, v) {
    if (c !== f || u !== d) {
      var w = g.push(o(g) + "scale(", null, ",", null, ")");
      v.push({ i: w - 4, x: St(c, f) }, { i: w - 2, x: St(u, d) });
    } else (f !== 1 || d !== 1) && g.push(o(g) + "scale(" + f + "," + d + ")");
  }
  return function(c, u) {
    var f = [], d = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, f, d), s(c.rotate, u.rotate, f, d), a(c.skewX, u.skewX, f, d), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, f, d), c = u = null, function(g) {
      for (var v = -1, w = d.length, b; ++v < w; ) f[(b = d[v]).i] = b.x(g);
      return f.join("");
    };
  };
}
var vh = xl(hh, "px, ", "px)", "deg)"), ph = xl(gh, ", ", ")", ")"), mh = 1e-12;
function Ms(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function yh(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function _h(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Br = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], f = s[1], d = s[2], g = u - a, v = f - l, w = g * g + v * v, b, M;
    if (w < mh)
      M = Math.log(d / c) / t, b = function(B) {
        return [
          a + B * g,
          l + B * v,
          c * Math.exp(t * B * M)
        ];
      };
    else {
      var I = Math.sqrt(w), O = (d * d - c * c + r * w) / (2 * c * n * I), y = (d * d - c * c - r * w) / (2 * d * n * I), D = Math.log(Math.sqrt(O * O + 1) - O), z = Math.log(Math.sqrt(y * y + 1) - y);
      M = (z - D) / t, b = function(B) {
        var F = B * M, Z = Ms(D), H = c / (n * I) * (Z * _h(t * F + D) - yh(D));
        return [
          a + H * g,
          l + H * v,
          c * Z / Ms(t * F + D)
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
var Kn = 0, ir = 0, tr = 0, El = 1e3, $r, sr, eo = 0, _n = 0, mo = 0, hr = typeof performance == "object" && performance.now ? performance : Date, kl = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function zi() {
  return _n || (kl(wh), _n = hr.now() + mo);
}
function wh() {
  _n = 0;
}
function to() {
  this._call = this._time = this._next = null;
}
to.prototype = Nl.prototype = {
  constructor: to,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? zi() : +n) + (t == null ? 0 : +t), !this._next && sr !== this && (sr ? sr._next = this : $r = this, sr = this), this._call = e, this._time = n, ti();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ti());
  }
};
function Nl(e, t, n) {
  var r = new to();
  return r.restart(e, t, n), r;
}
function bh() {
  zi(), ++Kn;
  for (var e = $r, t; e; )
    (t = _n - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Kn;
}
function Is() {
  _n = (eo = hr.now()) + mo, Kn = ir = 0;
  try {
    bh();
  } finally {
    Kn = 0, Eh(), _n = 0;
  }
}
function xh() {
  var e = hr.now(), t = e - eo;
  t > El && (mo -= t, eo = e);
}
function Eh() {
  for (var e, t = $r, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $r = n);
  sr = e, ti(r);
}
function ti(e) {
  if (!Kn) {
    ir && (ir = clearTimeout(ir));
    var t = e - _n;
    t > 24 ? (e < 1 / 0 && (ir = setTimeout(Is, e - hr.now() - mo)), tr && (tr = clearInterval(tr))) : (tr || (eo = hr.now(), tr = setInterval(xh, El)), Kn = 1, kl(Is));
  }
}
function Os(e, t, n) {
  var r = new to();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var kh = vo("start", "end", "cancel", "interrupt"), Nh = [], Sl = 0, Ps = 1, ni = 2, Kr = 3, As = 4, ri = 5, Yr = 6;
function yo(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Sh(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: kh,
    tween: Nh,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Sl
  });
}
function Ri(e, t) {
  var n = xt(e, t);
  if (n.state > Sl) throw new Error("too late; already scheduled");
  return n;
}
function At(e, t) {
  var n = xt(e, t);
  if (n.state > Kr) throw new Error("too late; already running");
  return n;
}
function xt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Sh(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = Nl(i, 0, n.time);
  function i(c) {
    n.state = Ps, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, f, d, g;
    if (n.state !== Ps) return l();
    for (u in r)
      if (g = r[u], g.name === n.name) {
        if (g.state === Kr) return Os(s);
        g.state === As ? (g.state = Yr, g.timer.stop(), g.on.call("interrupt", e, e.__data__, g.index, g.group), delete r[u]) : +u < t && (g.state = Yr, g.timer.stop(), g.on.call("cancel", e, e.__data__, g.index, g.group), delete r[u]);
      }
    if (Os(function() {
      n.state === Kr && (n.state = As, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ni, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ni) {
      for (n.state = Kr, o = new Array(d = n.tween.length), u = 0, f = -1; u < d; ++u)
        (g = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++f] = g);
      o.length = f + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ri, 1), f = -1, d = o.length; ++f < d; )
      o[f].call(e, u);
    n.state === ri && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Yr, n.timer.stop(), delete r[t];
    for (var c in r) return;
    delete e.__transition;
  }
}
function Zr(e, t) {
  var n = e.__transition, r, o, i = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((r = n[s]).name !== t) {
        i = !1;
        continue;
      }
      o = r.state > ni && r.state < ri, r.state = Yr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function Ch(e) {
  return this.each(function() {
    Zr(this, e);
  });
}
function Mh(e, t) {
  var n, r;
  return function() {
    var o = At(this, e), i = o.tween;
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
function Ih(e, t, n) {
  var r, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var i = At(this, e), s = i.tween;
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
function Oh(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = xt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Mh : Ih)(n, e, t));
}
function Li(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = At(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return xt(o, r).value[t];
  };
}
function Cl(e, t) {
  var n;
  return (typeof t == "number" ? St : t instanceof yn ? Jr : (n = yn(t)) ? (t = n, Jr) : wl)(e, t);
}
function Ph(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Ah(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Th(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Dh(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function zh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function Rh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function Lh(e, t) {
  var n = po(e), r = n === "transform" ? ph : Cl;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Rh : zh)(n, r, Li(this, "attr." + e, t)) : t == null ? (n.local ? Ah : Ph)(n) : (n.local ? Dh : Th)(n, r, t));
}
function Hh(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Vh(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Fh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && Vh(e, i)), n;
  }
  return o._value = t, o;
}
function jh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && Hh(e, i)), n;
  }
  return o._value = t, o;
}
function Bh(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = po(e);
  return this.tween(n, (r.local ? Fh : jh)(r, t));
}
function Kh(e, t) {
  return function() {
    Ri(this, e).delay = +t.apply(this, arguments);
  };
}
function Yh(e, t) {
  return t = +t, function() {
    Ri(this, e).delay = t;
  };
}
function Zh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Kh : Yh)(t, e)) : xt(this.node(), t).delay;
}
function Wh(e, t) {
  return function() {
    At(this, e).duration = +t.apply(this, arguments);
  };
}
function Xh(e, t) {
  return t = +t, function() {
    At(this, e).duration = t;
  };
}
function Gh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Wh : Xh)(t, e)) : xt(this.node(), t).duration;
}
function qh(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    At(this, e).ease = t;
  };
}
function Uh(e) {
  var t = this._id;
  return arguments.length ? this.each(qh(t, e)) : xt(this.node(), t).ease;
}
function Qh(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    At(this, e).ease = n;
  };
}
function Jh(e) {
  if (typeof e != "function") throw new Error();
  return this.each(Qh(this._id, e));
}
function $h(e) {
  typeof e != "function" && (e = il(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new Kt(r, this._parents, this._name, this._id);
}
function eg(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, f = s[a] = new Array(u), d, g = 0; g < u; ++g)
      (d = l[g] || c[g]) && (f[g] = d);
  for (; a < r; ++a)
    s[a] = t[a];
  return new Kt(s, this._parents, this._name, this._id);
}
function tg(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function ng(e, t, n) {
  var r, o, i = tg(t) ? Ri : At;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function rg(e, t) {
  var n = this._id;
  return arguments.length < 2 ? xt(this.node(), n).on.on(e) : this.each(ng(n, e, t));
}
function og(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function ig() {
  return this.on("end.remove", og(this._id));
}
function sg(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Pi(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, f, d = 0; d < l; ++d)
      (u = a[d]) && (f = e.call(u, u.__data__, d, a)) && ("__data__" in u && (f.__data__ = u.__data__), c[d] = f, yo(c[d], t, n, d, c, xt(u, n)));
  return new Kt(i, this._parents, t, n);
}
function ag(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = ol(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, f = 0; f < c; ++f)
      if (u = l[f]) {
        for (var d = e.call(u, u.__data__, f, l), g, v = xt(u, n), w = 0, b = d.length; w < b; ++w)
          (g = d[w]) && yo(g, t, n, w, d, v);
        i.push(d), s.push(u);
      }
  return new Kt(i, s, t, n);
}
var lg = kr.prototype.constructor;
function cg() {
  return new lg(this._groups, this._parents);
}
function ug(e, t) {
  var n, r, o;
  return function() {
    var i = Bn(this, e), s = (this.style.removeProperty(e), Bn(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Ml(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function dg(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = Bn(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function fg(e, t, n) {
  var r, o, i;
  return function() {
    var s = Bn(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Bn(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function hg(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = At(this, e), c = l.on, u = l.value[i] == null ? a || (a = Ml(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function gg(e, t, n) {
  var r = (e += "") == "transform" ? vh : Cl;
  return t == null ? this.styleTween(e, ug(e, r)).on("end.style." + e, Ml(e)) : typeof t == "function" ? this.styleTween(e, fg(e, r, Li(this, "style." + e, t))).each(hg(this._id, e)) : this.styleTween(e, dg(e, r, t), n).on("end.style." + e, null);
}
function vg(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function pg(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && vg(e, s, n)), r;
  }
  return i._value = t, i;
}
function mg(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, pg(e, t, n ?? ""));
}
function yg(e) {
  return function() {
    this.textContent = e;
  };
}
function _g(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function wg(e) {
  return this.tween("text", typeof e == "function" ? _g(Li(this, "text", e)) : yg(e == null ? "" : e + ""));
}
function bg(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function xg(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && bg(o)), t;
  }
  return r._value = e, r;
}
function Eg(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, xg(e));
}
function kg() {
  for (var e = this._name, t = this._id, n = Il(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = xt(l, t);
        yo(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Kt(r, this._parents, e, n);
}
function Ng() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = At(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var Sg = 0;
function Kt(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Il() {
  return ++Sg;
}
var Dt = kr.prototype;
Kt.prototype = {
  constructor: Kt,
  select: sg,
  selectAll: ag,
  selectChild: Dt.selectChild,
  selectChildren: Dt.selectChildren,
  filter: $h,
  merge: eg,
  selection: cg,
  transition: kg,
  call: Dt.call,
  nodes: Dt.nodes,
  node: Dt.node,
  size: Dt.size,
  empty: Dt.empty,
  each: Dt.each,
  on: rg,
  attr: Lh,
  attrTween: Bh,
  style: gg,
  styleTween: mg,
  text: wg,
  textTween: Eg,
  remove: ig,
  tween: Oh,
  delay: Zh,
  duration: Gh,
  ease: Uh,
  easeVarying: Jh,
  end: Ng,
  [Symbol.iterator]: Dt[Symbol.iterator]
};
function Cg(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Mg = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Cg
};
function Ig(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Og(e) {
  var t, n;
  e instanceof Kt ? (t = e._id, e = e._name) : (t = Il(), (n = Mg).time = zi(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && yo(l, e, t, c, s, n || Ig(l, t));
  return new Kt(r, this._parents, e, t);
}
kr.prototype.interrupt = Ch;
kr.prototype.transition = Og;
const Rr = (e) => () => e;
function Pg(e, {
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
function Ht(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Ht.prototype = {
  constructor: Ht,
  scale: function(e) {
    return e === 1 ? this : new Ht(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Ht(this.k, this.x + this.k * e, this.y + this.k * t);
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
var _o = new Ht(1, 0, 0);
Ol.prototype = Ht.prototype;
function Ol(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return _o;
  return e.__zoom;
}
function Po(e) {
  e.stopImmediatePropagation();
}
function nr(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ag(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Tg() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Ts() {
  return this.__zoom || _o;
}
function Dg(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function zg() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Rg(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function Lg() {
  var e = Ag, t = Tg, n = Rg, r = Dg, o = zg, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Br, c = vo("start", "zoom", "end"), u, f, d, g = 500, v = 150, w = 0, b = 10;
  function M(p) {
    p.property("__zoom", Ts).on("wheel.zoom", F, { passive: !1 }).on("mousedown.zoom", Z).on("dblclick.zoom", H).filter(o).on("touchstart.zoom", k).on("touchmove.zoom", x).on("touchend.zoom touchcancel.zoom", E).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  M.transform = function(p, S, m, N) {
    var A = p.selection ? p.selection() : p;
    A.property("__zoom", Ts), p !== A ? D(p, S, m, N) : A.interrupt().each(function() {
      z(this, arguments).event(N).start().zoom(null, typeof S == "function" ? S.apply(this, arguments) : S).end();
    });
  }, M.scaleBy = function(p, S, m, N) {
    M.scaleTo(p, function() {
      var A = this.__zoom.k, R = typeof S == "function" ? S.apply(this, arguments) : S;
      return A * R;
    }, m, N);
  }, M.scaleTo = function(p, S, m, N) {
    M.transform(p, function() {
      var A = t.apply(this, arguments), R = this.__zoom, V = m == null ? y(A) : typeof m == "function" ? m.apply(this, arguments) : m, K = R.invert(V), Y = typeof S == "function" ? S.apply(this, arguments) : S;
      return n(O(I(R, Y), V, K), A, s);
    }, m, N);
  }, M.translateBy = function(p, S, m, N) {
    M.transform(p, function() {
      return n(this.__zoom.translate(
        typeof S == "function" ? S.apply(this, arguments) : S,
        typeof m == "function" ? m.apply(this, arguments) : m
      ), t.apply(this, arguments), s);
    }, null, N);
  }, M.translateTo = function(p, S, m, N, A) {
    M.transform(p, function() {
      var R = t.apply(this, arguments), V = this.__zoom, K = N == null ? y(R) : typeof N == "function" ? N.apply(this, arguments) : N;
      return n(_o.translate(K[0], K[1]).scale(V.k).translate(
        typeof S == "function" ? -S.apply(this, arguments) : -S,
        typeof m == "function" ? -m.apply(this, arguments) : -m
      ), R, s);
    }, N, A);
  };
  function I(p, S) {
    return S = Math.max(i[0], Math.min(i[1], S)), S === p.k ? p : new Ht(S, p.x, p.y);
  }
  function O(p, S, m) {
    var N = S[0] - m[0] * p.k, A = S[1] - m[1] * p.k;
    return N === p.x && A === p.y ? p : new Ht(p.k, N, A);
  }
  function y(p) {
    return [(+p[0][0] + +p[1][0]) / 2, (+p[0][1] + +p[1][1]) / 2];
  }
  function D(p, S, m, N) {
    p.on("start.zoom", function() {
      z(this, arguments).event(N).start();
    }).on("interrupt.zoom end.zoom", function() {
      z(this, arguments).event(N).end();
    }).tween("zoom", function() {
      var A = this, R = arguments, V = z(A, R).event(N), K = t.apply(A, R), Y = m == null ? y(K) : typeof m == "function" ? m.apply(A, R) : m, W = Math.max(K[1][0] - K[0][0], K[1][1] - K[0][1]), C = A.__zoom, _ = typeof S == "function" ? S.apply(A, R) : S, P = l(C.invert(Y).concat(W / C.k), _.invert(Y).concat(W / _.k));
      return function(L) {
        if (L === 1) L = _;
        else {
          var j = P(L), X = W / j[2];
          L = new Ht(X, Y[0] - j[0] * X, Y[1] - j[1] * X);
        }
        V.zoom(null, L);
      };
    });
  }
  function z(p, S, m) {
    return !m && p.__zooming || new B(p, S);
  }
  function B(p, S) {
    this.that = p, this.args = S, this.active = 0, this.sourceEvent = null, this.extent = t.apply(p, S), this.taps = 0;
  }
  B.prototype = {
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
        new Pg(p, {
          sourceEvent: this.sourceEvent,
          target: M,
          transform: this.that.__zoom,
          dispatch: c
        }),
        S
      );
    }
  };
  function F(p, ...S) {
    if (!e.apply(this, arguments)) return;
    var m = z(this, S).event(p), N = this.__zoom, A = Math.max(i[0], Math.min(i[1], N.k * Math.pow(2, r.apply(this, arguments)))), R = Nt(p);
    if (m.wheel)
      (m.mouse[0][0] !== R[0] || m.mouse[0][1] !== R[1]) && (m.mouse[1] = N.invert(m.mouse[0] = R)), clearTimeout(m.wheel);
    else {
      if (N.k === A) return;
      m.mouse = [R, N.invert(R)], Zr(this), m.start();
    }
    nr(p), m.wheel = setTimeout(V, v), m.zoom("mouse", n(O(I(N, A), m.mouse[0], m.mouse[1]), m.extent, s));
    function V() {
      m.wheel = null, m.end();
    }
  }
  function Z(p, ...S) {
    if (d || !e.apply(this, arguments)) return;
    var m = p.currentTarget, N = z(this, S, !0).event(p), A = ht(p.view).on("mousemove.zoom", Y, !0).on("mouseup.zoom", W, !0), R = Nt(p, m), V = p.clientX, K = p.clientY;
    vl(p.view), Po(p), N.mouse = [R, this.__zoom.invert(R)], Zr(this), N.start();
    function Y(C) {
      if (nr(C), !N.moved) {
        var _ = C.clientX - V, P = C.clientY - K;
        N.moved = _ * _ + P * P > w;
      }
      N.event(C).zoom("mouse", n(O(N.that.__zoom, N.mouse[0] = Nt(C, m), N.mouse[1]), N.extent, s));
    }
    function W(C) {
      A.on("mousemove.zoom mouseup.zoom", null), pl(C.view, N.moved), nr(C), N.event(C).end();
    }
  }
  function H(p, ...S) {
    if (e.apply(this, arguments)) {
      var m = this.__zoom, N = Nt(p.changedTouches ? p.changedTouches[0] : p, this), A = m.invert(N), R = m.k * (p.shiftKey ? 0.5 : 2), V = n(O(I(m, R), N, A), t.apply(this, S), s);
      nr(p), a > 0 ? ht(this).transition().duration(a).call(D, V, N, p) : ht(this).call(M.transform, V, N, p);
    }
  }
  function k(p, ...S) {
    if (e.apply(this, arguments)) {
      var m = p.touches, N = m.length, A = z(this, S, p.changedTouches.length === N).event(p), R, V, K, Y;
      for (Po(p), V = 0; V < N; ++V)
        K = m[V], Y = Nt(K, this), Y = [Y, this.__zoom.invert(Y), K.identifier], A.touch0 ? !A.touch1 && A.touch0[2] !== Y[2] && (A.touch1 = Y, A.taps = 0) : (A.touch0 = Y, R = !0, A.taps = 1 + !!u);
      u && (u = clearTimeout(u)), R && (A.taps < 2 && (f = Y[0], u = setTimeout(function() {
        u = null;
      }, g)), Zr(this), A.start());
    }
  }
  function x(p, ...S) {
    if (this.__zooming) {
      var m = z(this, S).event(p), N = p.changedTouches, A = N.length, R, V, K, Y;
      for (nr(p), R = 0; R < A; ++R)
        V = N[R], K = Nt(V, this), m.touch0 && m.touch0[2] === V.identifier ? m.touch0[0] = K : m.touch1 && m.touch1[2] === V.identifier && (m.touch1[0] = K);
      if (V = m.that.__zoom, m.touch1) {
        var W = m.touch0[0], C = m.touch0[1], _ = m.touch1[0], P = m.touch1[1], L = (L = _[0] - W[0]) * L + (L = _[1] - W[1]) * L, j = (j = P[0] - C[0]) * j + (j = P[1] - C[1]) * j;
        V = I(V, Math.sqrt(L / j)), K = [(W[0] + _[0]) / 2, (W[1] + _[1]) / 2], Y = [(C[0] + P[0]) / 2, (C[1] + P[1]) / 2];
      } else if (m.touch0) K = m.touch0[0], Y = m.touch0[1];
      else return;
      m.zoom("touch", n(O(V, K, Y), m.extent, s));
    }
  }
  function E(p, ...S) {
    if (this.__zooming) {
      var m = z(this, S).event(p), N = p.changedTouches, A = N.length, R, V;
      for (Po(p), d && clearTimeout(d), d = setTimeout(function() {
        d = null;
      }, g), R = 0; R < A; ++R)
        V = N[R], m.touch0 && m.touch0[2] === V.identifier ? delete m.touch0 : m.touch1 && m.touch1[2] === V.identifier && delete m.touch1;
      if (m.touch1 && !m.touch0 && (m.touch0 = m.touch1, delete m.touch1), m.touch0) m.touch0[1] = this.__zoom.invert(m.touch0[0]);
      else if (m.end(), m.taps === 2 && (V = Nt(V, this), Math.hypot(f[0] - V[0], f[1] - V[1]) < b)) {
        var K = ht(this).on("dblclick.zoom");
        K && K.apply(this, arguments);
      }
    }
  }
  return M.wheelDelta = function(p) {
    return arguments.length ? (r = typeof p == "function" ? p : Rr(+p), M) : r;
  }, M.filter = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : Rr(!!p), M) : e;
  }, M.touchable = function(p) {
    return arguments.length ? (o = typeof p == "function" ? p : Rr(!!p), M) : o;
  }, M.extent = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : Rr([[+p[0][0], +p[0][1]], [+p[1][0], +p[1][1]]]), M) : t;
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
    return arguments.length ? (w = (p = +p) * p, M) : Math.sqrt(w);
  }, M.tapDistance = function(p) {
    return arguments.length ? (b = +p, M) : b;
  }, M;
}
const gr = {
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
}, oi = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Pl = ["Enter", " ", "Escape"], Hg = {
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
var Yn;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(Yn || (Yn = {}));
var Ln;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Ln || (Ln = {}));
var no;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(no || (no = {}));
const ii = {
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
var Qt;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(Qt || (Qt = {}));
var ro;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(ro || (ro = {}));
var ae;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(ae || (ae = {}));
const Ds = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
};
function Vg(e, t) {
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
function zs(e, t, n) {
  if (!n)
    return;
  const r = [];
  e.forEach((o, i) => {
    t?.has(i) || r.push(o);
  }), r.length && n(r);
}
function Fg(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
const Al = (e) => "id" in e && "source" in e && "target" in e, jg = (e) => "id" in e && "position" in e && !("source" in e) && !("target" in e), Hi = (e) => "id" in e && "internals" in e && !("source" in e) && !("target" in e), Sr = (e, t = [0, 0]) => {
  const { width: n, height: r } = Sn(e), o = e.origin ?? t, i = n * o[0], s = r * o[1];
  return {
    x: e.position.x - i,
    y: e.position.y - s
  };
}, Bg = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  const n = e.reduce((r, o) => {
    const i = typeof o == "string";
    let s = !t.nodeLookup && !i ? o : void 0;
    t.nodeLookup && (s = i ? t.nodeLookup.get(o) : Hi(o) ? o : t.nodeLookup.get(o.id));
    const a = s ? oo(s, t.nodeOrigin) : { x: 0, y: 0, x2: 0, y2: 0 };
    return bo(r, a);
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return xo(n);
}, wo = (e, t = {}) => {
  let n = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, r = !1;
  return e.forEach((o) => {
    (t.filter === void 0 || t.filter(o)) && (n = bo(n, oo(o)), r = !0);
  }), r ? xo(n) : { x: 0, y: 0, width: 0, height: 0 };
}, Vi = (e, t, [n, r, o] = [0, 0, 1], i = !1, s = !1) => {
  const a = {
    ...Mr(t, [n, r, o]),
    width: t.width / o,
    height: t.height / o
  }, l = [];
  for (const c of e.values()) {
    const { measured: u, selectable: f = !0, hidden: d = !1 } = c;
    if (s && !f || d)
      continue;
    const g = u.width ?? c.width ?? c.initialWidth ?? null, v = u.height ?? c.height ?? c.initialHeight ?? null, w = vr(a, Wn(c)), b = (g ?? 0) * (v ?? 0), M = i && w > 0;
    (!c.internals.handleBounds || M || w >= b || c.dragging) && l.push(c);
  }
  return l;
}, Kg = (e, t) => {
  const n = /* @__PURE__ */ new Set();
  return e.forEach((r) => {
    n.add(r.id);
  }), t.filter((r) => n.has(r.source) || n.has(r.target));
};
function Yg(e, t) {
  const n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((o) => o.id)) : null;
  return e.forEach((o) => {
    o.measured.width && o.measured.height && (t?.includeHiddenNodes || !o.hidden) && (!r || r.has(o.id)) && n.set(o.id, o);
  }), n;
}
async function Zg({ nodes: e, width: t, height: n, panZoom: r, minZoom: o, maxZoom: i }, s) {
  if (e.size === 0)
    return Promise.resolve(!0);
  const a = Yg(e, s), l = wo(a), c = Fi(l, t, n, s?.minZoom ?? o, s?.maxZoom ?? i, s?.padding ?? 0.1);
  return await r.setViewport(c, {
    duration: s?.duration,
    ease: s?.ease,
    interpolate: s?.interpolate
  }), Promise.resolve(!0);
}
function Tl({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: o, onError: i }) {
  const s = n.get(e), a = s.parentId ? n.get(s.parentId) : void 0, { x: l, y: c } = a ? a.internals.positionAbsolute : { x: 0, y: 0 }, u = s.origin ?? r;
  let f = s.extent || o;
  if (s.extent === "parent" && !s.expandParent)
    if (!a)
      i?.("005", gr.error005());
    else {
      const g = a.measured.width, v = a.measured.height;
      g && v && (f = [
        [l, c],
        [l + g, c + v]
      ]);
    }
  else a && Xn(s.extent) && (f = [
    [s.extent[0][0] + l, s.extent[0][1] + c],
    [s.extent[1][0] + l, s.extent[1][1] + c]
  ]);
  const d = Xn(f) ? wn(t, f, s.measured) : t;
  return (s.measured.width === void 0 || s.measured.height === void 0) && i?.("015", gr.error015()), {
    position: {
      x: d.x - l + (s.measured.width ?? 0) * u[0],
      y: d.y - c + (s.measured.height ?? 0) * u[1]
    },
    positionAbsolute: d
  };
}
async function Wg({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: o }) {
  const i = new Set(e.map((d) => d.id)), s = [];
  for (const d of n) {
    if (d.deletable === !1)
      continue;
    const g = i.has(d.id), v = !g && d.parentId && s.find((w) => w.id === d.parentId);
    (g || v) && s.push(d);
  }
  const a = new Set(t.map((d) => d.id)), l = r.filter((d) => d.deletable !== !1), u = Kg(s, l);
  for (const d of l)
    a.has(d.id) && !u.find((v) => v.id === d.id) && u.push(d);
  if (!o)
    return {
      edges: u,
      nodes: s
    };
  const f = await o({
    nodes: s,
    edges: u
  });
  return typeof f == "boolean" ? f ? { edges: u, nodes: s } : { edges: [], nodes: [] } : f;
}
const Zn = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), wn = (e = { x: 0, y: 0 }, t, n) => ({
  x: Zn(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
  y: Zn(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function Dl(e, t, n) {
  const { width: r, height: o } = Sn(n), { x: i, y: s } = n.internals.positionAbsolute;
  return wn(e, [
    [i, s],
    [i + r, s + o]
  ], t);
}
const Rs = (e, t, n) => e < t ? Zn(Math.abs(e - t), 1, t) / t : e > n ? -Zn(Math.abs(e - n), 1, t) / t : 0, zl = (e, t, n = 15, r = 40) => {
  const o = Rs(e.x, r, t.width - r) * n, i = Rs(e.y, r, t.height - r) * n;
  return [o, i];
}, bo = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), si = ({ x: e, y: t, width: n, height: r }) => ({
  x: e,
  y: t,
  x2: e + n,
  y2: t + r
}), xo = ({ x: e, y: t, x2: n, y2: r }) => ({
  x: e,
  y: t,
  width: n - e,
  height: r - t
}), Wn = (e, t = [0, 0]) => {
  const { x: n, y: r } = Hi(e) ? e.internals.positionAbsolute : Sr(e, t);
  return {
    x: n,
    y: r,
    width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
    height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
  };
}, oo = (e, t = [0, 0]) => {
  const { x: n, y: r } = Hi(e) ? e.internals.positionAbsolute : Sr(e, t);
  return {
    x: n,
    y: r,
    x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
    y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
  };
}, Xg = (e, t) => xo(bo(si(e), si(t))), vr = (e, t) => {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}, Ls = (e) => Vt(e.width) && Vt(e.height) && Vt(e.x) && Vt(e.y), Vt = (e) => !isNaN(e) && isFinite(e), Gg = (e, t) => {
}, Cr = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Mr = ({ x: e, y: t }, [n, r, o], i = !1, s = [1, 1]) => {
  const a = {
    x: (e - n) / o,
    y: (t - r) / o
  };
  return i ? Cr(a, s) : a;
}, io = ({ x: e, y: t }, [n, r, o]) => ({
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
function qg(e, t, n) {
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
function Ug(e, t, n, r, o, i) {
  const { x: s, y: a } = io(e, [t, n, r]), { x: l, y: c } = io({ x: e.x + e.width, y: e.y + e.height }, [t, n, r]), u = o - l, f = i - c;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(u),
    bottom: Math.floor(f)
  };
}
const Fi = (e, t, n, r, o, i) => {
  const s = qg(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = Zn(c, r, o), f = e.x + e.width / 2, d = e.y + e.height / 2, g = t / 2 - f * u, v = n / 2 - d * u, w = Ug(e, g, v, u, t, n), b = {
    left: Math.min(w.left - s.left, 0),
    top: Math.min(w.top - s.top, 0),
    right: Math.min(w.right - s.right, 0),
    bottom: Math.min(w.bottom - s.bottom, 0)
  };
  return {
    x: g - b.left + b.right,
    y: v - b.top + b.bottom,
    zoom: u
  };
}, so = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function Xn(e) {
  return e != null && e !== "parent";
}
function Sn(e) {
  return {
    width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
    height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
  };
}
function Qg(e) {
  return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function Jg(e, t = { width: 0, height: 0 }, n, r, o) {
  const i = { ...e }, s = r.get(n);
  if (s) {
    const a = s.origin || o;
    i.x += s.internals.positionAbsolute.x - (t.width ?? 0) * a[0], i.y += s.internals.positionAbsolute.y - (t.height ?? 0) * a[1];
  }
  return i;
}
function $g(e) {
  return { ...Hg, ...e || {} };
}
function Ao(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: o }) {
  const { x: i, y: s } = yt(e), a = Mr({ x: i - (o?.left ?? 0), y: s - (o?.top ?? 0) }, r), { x: l, y: c } = n ? Cr(a, t) : a;
  return {
    xSnapped: l,
    ySnapped: c,
    ...a
  };
}
const Rl = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Ll = (e) => e?.getRootNode?.() || window?.document, ev = ["INPUT", "SELECT", "TEXTAREA"];
function Hl(e) {
  const t = e.composedPath?.()?.[0] || e.target;
  return t?.nodeType !== 1 ? !1 : ev.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Vl = (e) => "clientX" in e, yt = (e, t) => {
  const n = Vl(e), r = n ? e.clientX : e.touches?.[0].clientX, o = n ? e.clientY : e.touches?.[0].clientY;
  return {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}, Hs = (e, t, n, r, o) => {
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
      ...Rl(s)
    };
  });
};
function tv({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: o, sourceControlY: i, targetControlX: s, targetControlY: a }) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, c = t * 0.125 + i * 0.375 + a * 0.375 + r * 0.125, u = Math.abs(l - e), f = Math.abs(c - t);
  return [l, c, u, f];
}
function Lr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Vs({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
  switch (e) {
    case ae.Left:
      return [t - Lr(t - r, i), n];
    case ae.Right:
      return [t + Lr(r - t, i), n];
    case ae.Top:
      return [t, n - Lr(n - o, i)];
    case ae.Bottom:
      return [t, n + Lr(o - n, i)];
  }
}
function Fl({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, curvature: s = 0.25 }) {
  const [a, l] = Vs({
    pos: n,
    x1: e,
    y1: t,
    x2: r,
    y2: o,
    c: s
  }), [c, u] = Vs({
    pos: i,
    x1: r,
    y1: o,
    x2: e,
    y2: t,
    c: s
  }), [f, d, g, v] = tv({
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
    f,
    d,
    g,
    v
  ];
}
function jl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, s = Math.abs(r - t) / 2, a = r < t ? r + s : r - s;
  return [i, a, o, s];
}
function nv({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: o = !1, zIndexMode: i = "basic" }) {
  if (i === "manual")
    return r;
  const s = o && n ? r + 1e3 : r, a = Math.max(e.parentId || o && e.selected ? e.internals.z : 0, t.parentId || o && t.selected ? t.internals.z : 0);
  return s + a;
}
function rv({ sourceNode: e, targetNode: t, width: n, height: r, transform: o }) {
  const i = bo(oo(e), oo(t));
  i.x === i.x2 && (i.x2 += 1), i.y === i.y2 && (i.y2 += 1);
  const s = {
    x: -o[0] / o[2],
    y: -o[1] / o[2],
    width: n / o[2],
    height: r / o[2]
  };
  return vr(s, xo(i)) > 0;
}
const ov = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, iv = (e, t) => t.some((n) => n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)), sv = (e, t, n = {}) => {
  if (!e.source || !e.target)
    return t;
  const r = n.getEdgeId || ov;
  let o;
  return Al(e) ? o = { ...e } : o = {
    ...e,
    id: r(e)
  }, iv(o, t) ? t : (o.sourceHandle === null && delete o.sourceHandle, o.targetHandle === null && delete o.targetHandle, t.concat(o));
};
function Bl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const [o, i, s, a] = jl({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r
  });
  return [`M ${e},${t}L ${n},${r}`, o, i, s, a];
}
const Fs = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
}, av = ({ source: e, sourcePosition: t = ae.Bottom, target: n }) => t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, js = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
function lv({ source: e, sourcePosition: t = ae.Bottom, target: n, targetPosition: r = ae.Top, center: o, offset: i, stepPosition: s }) {
  const a = Fs[t], l = Fs[r], c = { x: e.x + a.x * i, y: e.y + a.y * i }, u = { x: n.x + l.x * i, y: n.y + l.y * i }, f = av({
    source: c,
    sourcePosition: t,
    target: u
  }), d = f.x !== 0 ? "x" : "y", g = f[d];
  let v = [], w, b;
  const M = { x: 0, y: 0 }, I = { x: 0, y: 0 }, [, , O, y] = jl({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * l[d] === -1) {
    d === "x" ? (w = o.x ?? c.x + (u.x - c.x) * s, b = o.y ?? (c.y + u.y) / 2) : (w = o.x ?? (c.x + u.x) / 2, b = o.y ?? c.y + (u.y - c.y) * s);
    const z = [
      { x: w, y: c.y },
      { x: w, y: u.y }
    ], B = [
      { x: c.x, y: b },
      { x: u.x, y: b }
    ];
    a[d] === g ? v = d === "x" ? z : B : v = d === "x" ? B : z;
  } else {
    const z = [{ x: c.x, y: u.y }], B = [{ x: u.x, y: c.y }];
    if (d === "x" ? v = a.x === g ? B : z : v = a.y === g ? z : B, t === r) {
      const x = Math.abs(e[d] - n[d]);
      if (x <= i) {
        const E = Math.min(i - 1, i - x);
        a[d] === g ? M[d] = (c[d] > e[d] ? -1 : 1) * E : I[d] = (u[d] > n[d] ? -1 : 1) * E;
      }
    }
    if (t !== r) {
      const x = d === "x" ? "y" : "x", E = a[d] === l[x], p = c[x] > u[x], S = c[x] < u[x];
      (a[d] === 1 && (!E && p || E && S) || a[d] !== 1 && (!E && S || E && p)) && (v = d === "x" ? z : B);
    }
    const F = { x: c.x + M.x, y: c.y + M.y }, Z = { x: u.x + I.x, y: u.y + I.y }, H = Math.max(Math.abs(F.x - v[0].x), Math.abs(Z.x - v[0].x)), k = Math.max(Math.abs(F.y - v[0].y), Math.abs(Z.y - v[0].y));
    H >= k ? (w = (F.x + Z.x) / 2, b = v[0].y) : (w = v[0].x, b = (F.y + Z.y) / 2);
  }
  return [[
    e,
    { x: c.x + M.x, y: c.y + M.y },
    ...v,
    { x: u.x + I.x, y: u.y + I.y },
    n
  ], w, b, O, y];
}
function cv(e, t, n, r) {
  const o = Math.min(js(e, t) / 2, js(t, n) / 2, r), { x: i, y: s } = t;
  if (e.x === i && i === n.x || e.y === s && s === n.y)
    return `L${i} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${s}Q ${i},${s} ${i},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${s + o * l}Q ${i},${s} ${i + o * a},${s}`;
}
function ji({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, borderRadius: s = 5, centerX: a, centerY: l, offset: c = 20, stepPosition: u = 0.5 }) {
  const [f, d, g, v, w] = lv({
    source: { x: e, y: t },
    sourcePosition: n,
    target: { x: r, y: o },
    targetPosition: i,
    center: { x: a, y: l },
    offset: c,
    stepPosition: u
  });
  return [f.reduce((M, I, O) => {
    let y = "";
    return O > 0 && O < f.length - 1 ? y = cv(f[O - 1], I, f[O + 1], s) : y = `${O === 0 ? "M" : "L"}${I.x} ${I.y}`, M += y, M;
  }, ""), d, g, v, w];
}
function Bs(e) {
  return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function uv(e) {
  const { sourceNode: t, targetNode: n } = e;
  if (!Bs(t) || !Bs(n))
    return null;
  const r = t.internals.handleBounds || Ks(t.handles), o = n.internals.handleBounds || Ks(n.handles), i = Ys(r?.source ?? [], e.sourceHandle), s = Ys(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Yn.Strict ? o?.target ?? [] : (o?.target ?? []).concat(o?.source ?? []),
    e.targetHandle
  );
  if (!i || !s)
    return e.onError?.("008", gr.error008(i ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const a = i?.position || ae.Bottom, l = s?.position || ae.Top, c = bn(t, i, a), u = bn(n, s, l);
  return {
    sourceX: c.x,
    sourceY: c.y,
    targetX: u.x,
    targetY: u.y,
    sourcePosition: a,
    targetPosition: l
  };
}
function Ks(e) {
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
function bn(e, t, n = ae.Left, r = !1) {
  const o = (t?.x ?? 0) + e.internals.positionAbsolute.x, i = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: s, height: a } = t ?? Sn(e);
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
function Ys(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function ai(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}` : "";
}
function dv(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: o }) {
  const i = /* @__PURE__ */ new Set();
  return e.reduce((s, a) => ([a.markerStart || r, a.markerEnd || o].forEach((l) => {
    if (l && typeof l == "object") {
      const c = ai(l, t);
      i.has(c) || (s.push({ id: c, color: l.color || n, ...l }), i.add(c));
    }
  }), s), []).sort((s, a) => s.id.localeCompare(a.id));
}
const Kl = 1e3, fv = 10, Bi = {
  nodeOrigin: [0, 0],
  nodeExtent: oi,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, hv = {
  ...Bi,
  checkEquality: !0
};
function Ki(e, t) {
  const n = { ...e };
  for (const r in t)
    t[r] !== void 0 && (n[r] = t[r]);
  return n;
}
function gv(e, t, n) {
  const r = Ki(Bi, n);
  for (const o of e.values())
    if (o.parentId)
      Zi(o, e, t, r);
    else {
      const i = Sr(o, r.nodeOrigin), s = Xn(o.extent) ? o.extent : r.nodeExtent, a = wn(i, s, Sn(o));
      o.internals.positionAbsolute = a;
    }
}
function vv(e, t) {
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
function Yi(e) {
  return e === "manual";
}
function pv(e, t, n, r = {}) {
  const o = Ki(hv, r), i = { i: 0 }, s = new Map(t), a = o?.elevateNodesOnSelect && !Yi(o.zIndexMode) ? Kl : 0;
  let l = e.length > 0;
  t.clear(), n.clear();
  for (const c of e) {
    let u = s.get(c.id);
    if (o.checkEquality && c === u?.internals.userNode)
      t.set(c.id, u);
    else {
      const f = Sr(c, o.nodeOrigin), d = Xn(c.extent) ? c.extent : o.nodeExtent, g = wn(f, d, Sn(c));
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
          handleBounds: vv(c, u),
          z: Yl(c, a, o.zIndexMode),
          userNode: c
        }
      }, t.set(c.id, u);
    }
    (u.measured === void 0 || u.measured.width === void 0 || u.measured.height === void 0) && !u.hidden && (l = !1), c.parentId && Zi(u, t, n, r, i);
  }
  return l;
}
function mv(e, t) {
  if (!e.parentId)
    return;
  const n = t.get(e.parentId);
  n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Zi(e, t, n, r, o) {
  const { elevateNodesOnSelect: i, nodeOrigin: s, nodeExtent: a, zIndexMode: l } = Ki(Bi, r), c = e.parentId, u = t.get(c);
  if (!u) {
    console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  mv(e, n), o && !u.parentId && u.internals.rootParentIndex === void 0 && l === "auto" && (u.internals.rootParentIndex = ++o.i, u.internals.z = u.internals.z + o.i * fv), o && u.internals.rootParentIndex !== void 0 && (o.i = u.internals.rootParentIndex);
  const f = i && !Yi(l) ? Kl : 0, { x: d, y: g, z: v } = yv(e, u, s, a, f, l), { positionAbsolute: w } = e.internals, b = d !== w.x || g !== w.y;
  (b || v !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: b ? { x: d, y: g } : w,
      z: v
    }
  });
}
function Yl(e, t, n) {
  const r = Vt(e.zIndex) ? e.zIndex : 0;
  return Yi(n) ? r : r + (e.selected ? t : 0);
}
function yv(e, t, n, r, o, i) {
  const { x: s, y: a } = t.internals.positionAbsolute, l = Sn(e), c = Sr(e, n), u = Xn(e.extent) ? wn(c, e.extent, l) : c;
  let f = wn({ x: s + u.x, y: a + u.y }, r, l);
  e.extent === "parent" && (f = Dl(f, l, t));
  const d = Yl(e, o, i), g = t.internals.z ?? 0;
  return {
    x: f.x,
    y: f.y,
    z: g >= d ? g + 1 : d
  };
}
function _v(e, t, n, r = [0, 0]) {
  const o = [], i = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = t.get(s.parentId);
    if (!a)
      continue;
    const l = i.get(s.parentId)?.expandedRect ?? Wn(a), c = Xg(l, s.rect);
    i.set(s.parentId, { expandedRect: c, parent: a });
  }
  return i.size > 0 && i.forEach(({ expandedRect: s, parent: a }, l) => {
    const c = a.internals.positionAbsolute, u = Sn(a), f = a.origin ?? r, d = s.x < c.x ? Math.round(Math.abs(c.x - s.x)) : 0, g = s.y < c.y ? Math.round(Math.abs(c.y - s.y)) : 0, v = Math.max(u.width, Math.round(s.width)), w = Math.max(u.height, Math.round(s.height)), b = (v - u.width) * f[0], M = (w - u.height) * f[1];
    (d > 0 || g > 0 || b || M) && (o.push({
      id: l,
      type: "position",
      position: {
        x: a.position.x - d + b,
        y: a.position.y - g + M
      }
    }), n.get(l)?.forEach((I) => {
      e.some((O) => O.id === I.id) || o.push({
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
        width: v + (d ? f[0] * d - b : 0),
        height: w + (g ? f[1] * g - M : 0)
      }
    });
  }), o;
}
function wv(e, t, n, r, o, i, s) {
  const a = r?.querySelector(".xyflow__viewport");
  let l = !1;
  if (!a)
    return { changes: [], updatedInternals: l };
  const c = [], u = window.getComputedStyle(a), { m22: f } = new window.DOMMatrixReadOnly(u.transform), d = [];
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
    const w = Rl(g.nodeElement), b = v.measured.width !== w.width || v.measured.height !== w.height;
    if (!!(w.width && w.height && (b || !v.internals.handleBounds || g.force))) {
      const I = g.nodeElement.getBoundingClientRect(), O = Xn(v.extent) ? v.extent : i;
      let { positionAbsolute: y } = v.internals;
      v.parentId && v.extent === "parent" ? y = Dl(y, w, t.get(v.parentId)) : O && (y = wn(y, O, w));
      const D = {
        ...v,
        measured: w,
        internals: {
          ...v.internals,
          positionAbsolute: y,
          handleBounds: {
            source: Hs("source", g.nodeElement, I, f, v.id),
            target: Hs("target", g.nodeElement, I, f, v.id)
          }
        }
      };
      t.set(v.id, D), v.parentId && Zi(D, t, n, { nodeOrigin: o, zIndexMode: s }), l = !0, b && (c.push({
        id: v.id,
        type: "dimensions",
        dimensions: w
      }), v.expandParent && v.parentId && d.push({
        id: v.id,
        parentId: v.parentId,
        rect: Wn(D, o)
      }));
    }
  }
  if (d.length > 0) {
    const g = _v(d, t, n, o);
    c.push(...g);
  }
  return { changes: c, updatedInternals: l };
}
async function bv({ delta: e, panZoom: t, transform: n, translateExtent: r, width: o, height: i }) {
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
function Zs(e, t, n, r, o, i) {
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
function xv(e, t, n) {
  e.clear(), t.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: s = null, targetHandle: a = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${i}-${a}`, u = `${i}-${a}--${o}-${s}`;
    Zs("source", l, u, e, o, s), Zs("target", l, c, e, i, a), t.set(r.id, r);
  }
}
function Zl(e, t) {
  if (!e.parentId)
    return !1;
  const n = t.get(e.parentId);
  return n ? n.selected ? !0 : Zl(n, t) : !1;
}
function Ws(e, t, n) {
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
function Ev(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [i, s] of e)
    if ((s.selected || s.id === r) && (!s.parentId || !Zl(s, e)) && (s.draggable || t && typeof s.draggable > "u")) {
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
function To({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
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
function kv({ dragItems: e, snapGrid: t, x: n, y: r }) {
  const o = e.values().next().value;
  if (!o)
    return null;
  const i = {
    x: n - o.distance.x,
    y: r - o.distance.y
  }, s = Cr(i, t);
  return {
    x: s.x - i.x,
    y: s.y - i.y
  };
}
function Nv({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: o }) {
  let i = { x: null, y: null }, s = 0, a = /* @__PURE__ */ new Map(), l = !1, c = { x: 0, y: 0 }, u = null, f = !1, d = null, g = !1, v = !1, w = null;
  function b({ noDragClassName: I, handleSelector: O, domNode: y, isSelectable: D, nodeId: z, nodeClickDistance: B = 0 }) {
    d = ht(y);
    function F({ x, y: E }) {
      const { nodeLookup: p, nodeExtent: S, snapGrid: m, snapToGrid: N, nodeOrigin: A, onNodeDrag: R, onSelectionDrag: V, onError: K, updateNodePositions: Y } = t();
      i = { x, y: E };
      let W = !1;
      const C = a.size > 1, _ = C && S ? si(wo(a)) : null, P = C && N ? kv({
        dragItems: a,
        snapGrid: m,
        x,
        y: E
      }) : null;
      for (const [L, j] of a) {
        if (!p.has(L))
          continue;
        let X = { x: x - j.distance.x, y: E - j.distance.y };
        N && (X = P ? {
          x: Math.round(X.x + P.x),
          y: Math.round(X.y + P.y)
        } : Cr(X, m));
        let U = null;
        if (C && S && !j.extent && _) {
          const { positionAbsolute: me } = j.internals, be = me.x - _.x + S[0][0], xe = me.x + j.measured.width - _.x2 + S[1][0], He = me.y - _.y + S[0][1], ct = me.y + j.measured.height - _.y2 + S[1][1];
          U = [
            [be, He],
            [xe, ct]
          ];
        }
        const { position: Q, positionAbsolute: le } = Tl({
          nodeId: L,
          nextPosition: X,
          nodeLookup: p,
          nodeExtent: U || S,
          nodeOrigin: A,
          onError: K
        });
        W = W || j.position.x !== Q.x || j.position.y !== Q.y, j.position = Q, j.internals.positionAbsolute = le;
      }
      if (v = v || W, !!W && (Y(a, !0), w && (r || R || !z && V))) {
        const [L, j] = To({
          nodeId: z,
          dragItems: a,
          nodeLookup: p
        });
        r?.(w, a, L, j), R?.(w, L, j), z || V?.(w, j);
      }
    }
    async function Z() {
      if (!u)
        return;
      const { transform: x, panBy: E, autoPanSpeed: p, autoPanOnNodeDrag: S } = t();
      if (!S) {
        l = !1, cancelAnimationFrame(s);
        return;
      }
      const [m, N] = zl(c, u, p);
      (m !== 0 || N !== 0) && (i.x = (i.x ?? 0) - m / x[2], i.y = (i.y ?? 0) - N / x[2], await E({ x: m, y: N }) && F(i)), s = requestAnimationFrame(Z);
    }
    function H(x) {
      const { nodeLookup: E, multiSelectionActive: p, nodesDraggable: S, transform: m, snapGrid: N, snapToGrid: A, selectNodesOnDrag: R, onNodeDragStart: V, onSelectionDragStart: K, unselectNodesAndEdges: Y } = t();
      f = !0, (!R || !D) && !p && z && (E.get(z)?.selected || Y()), D && R && z && e?.(z);
      const W = Ao(x.sourceEvent, { transform: m, snapGrid: N, snapToGrid: A, containerBounds: u });
      if (i = W, a = Ev(E, S, W, z), a.size > 0 && (n || V || !z && K)) {
        const [C, _] = To({
          nodeId: z,
          dragItems: a,
          nodeLookup: E
        });
        n?.(x.sourceEvent, a, C, _), V?.(x.sourceEvent, C, _), z || K?.(x.sourceEvent, _);
      }
    }
    const k = Yf().clickDistance(B).on("start", (x) => {
      const { domNode: E, nodeDragThreshold: p, transform: S, snapGrid: m, snapToGrid: N } = t();
      u = E?.getBoundingClientRect() || null, g = !1, v = !1, w = x.sourceEvent, p === 0 && H(x), i = Ao(x.sourceEvent, { transform: S, snapGrid: m, snapToGrid: N, containerBounds: u }), c = yt(x.sourceEvent, u);
    }).on("drag", (x) => {
      const { autoPanOnNodeDrag: E, transform: p, snapGrid: S, snapToGrid: m, nodeDragThreshold: N, nodeLookup: A } = t(), R = Ao(x.sourceEvent, { transform: p, snapGrid: S, snapToGrid: m, containerBounds: u });
      if (w = x.sourceEvent, (x.sourceEvent.type === "touchmove" && x.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      z && !A.has(z)) && (g = !0), !g) {
        if (!l && E && f && (l = !0, Z()), !f) {
          const V = yt(x.sourceEvent, u), K = V.x - c.x, Y = V.y - c.y;
          Math.sqrt(K * K + Y * Y) > N && H(x);
        }
        (i.x !== R.xSnapped || i.y !== R.ySnapped) && a && f && (c = yt(x.sourceEvent, u), F(R));
      }
    }).on("end", (x) => {
      if (!(!f || g) && (l = !1, f = !1, cancelAnimationFrame(s), a.size > 0)) {
        const { nodeLookup: E, updateNodePositions: p, onNodeDragStop: S, onSelectionDragStop: m } = t();
        if (v && (p(a, !1), v = !1), o || S || !z && m) {
          const [N, A] = To({
            nodeId: z,
            dragItems: a,
            nodeLookup: E,
            dragging: !1
          });
          o?.(x.sourceEvent, a, N, A), S?.(x.sourceEvent, N, A), z || m?.(x.sourceEvent, A);
        }
      }
    }).filter((x) => {
      const E = x.target;
      return !x.button && (!I || !Ws(E, `.${I}`, y)) && (!O || Ws(E, O, y));
    });
    d.call(k);
  }
  function M() {
    d?.on(".drag", null);
  }
  return {
    update: b,
    destroy: M
  };
}
function Sv(e, t, n) {
  const r = [], o = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const i of t.values())
    vr(o, Wn(i)) > 0 && r.push(i);
  return r;
}
const Cv = 250;
function Mv(e, t, n, r) {
  let o = [], i = 1 / 0;
  const s = Sv(e, n, t + Cv);
  for (const a of s) {
    const l = [...a.internals.handleBounds?.source ?? [], ...a.internals.handleBounds?.target ?? []];
    for (const c of l) {
      if (r.nodeId === c.nodeId && r.type === c.type && r.id === c.id)
        continue;
      const { x: u, y: f } = bn(a, c, c.position, !0), d = Math.sqrt(Math.pow(u - e.x, 2) + Math.pow(f - e.y, 2));
      d > t || (d < i ? (o = [{ ...c, x: u, y: f }], i = d) : d === i && o.push({ ...c, x: u, y: f }));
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
function Wl(e, t, n, r, o, i = !1) {
  const s = r.get(e);
  if (!s)
    return null;
  const a = o === "strict" ? s.internals.handleBounds?.[t] : [...s.internals.handleBounds?.source ?? [], ...s.internals.handleBounds?.target ?? []], l = (n ? a?.find((c) => c.id === n) : a?.[0]) ?? null;
  return l && i ? { ...l, ...bn(s, l, l.position, !0) } : l;
}
function Xl(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Iv(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
const Gl = () => !0;
function Ov(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: o, edgeUpdaterType: i, isTarget: s, domNode: a, nodeLookup: l, lib: c, autoPanOnConnect: u, flowId: f, panBy: d, cancelConnection: g, onConnectStart: v, onConnect: w, onConnectEnd: b, isValidConnection: M = Gl, onReconnectEnd: I, updateConnection: O, getTransform: y, getFromHandle: D, autoPanSpeed: z, dragThreshold: B = 1, handleDomNode: F }) {
  const Z = Ll(e.target);
  let H = 0, k;
  const { x, y: E } = yt(e), p = Xl(i, F), S = a?.getBoundingClientRect();
  let m = !1;
  if (!S || !p)
    return;
  const N = Wl(o, p, r, l, t);
  if (!N)
    return;
  let A = yt(e, S), R = !1, V = null, K = !1, Y = null;
  function W() {
    if (!u || !S)
      return;
    const [Q, le] = zl(A, S, z);
    d({ x: Q, y: le }), H = requestAnimationFrame(W);
  }
  const C = {
    ...N,
    nodeId: o,
    type: p,
    position: N.position
  }, _ = l.get(o);
  let L = {
    inProgress: !0,
    isValid: null,
    from: bn(_, C, ae.Left, !0),
    fromHandle: C,
    fromPosition: C.position,
    fromNode: _,
    to: A,
    toHandle: null,
    toPosition: Ds[C.position],
    toNode: null,
    pointer: A
  };
  function j() {
    m = !0, O(L), v?.(e, { nodeId: o, handleId: r, handleType: p });
  }
  B === 0 && j();
  function X(Q) {
    if (!m) {
      const { x: ct, y: ye } = yt(Q), Me = ct - x, ut = ye - E;
      if (!(Me * Me + ut * ut > B * B))
        return;
      j();
    }
    if (!D() || !C) {
      U(Q);
      return;
    }
    const le = y();
    A = yt(Q, S), k = Mv(Mr(A, le, !1, [1, 1]), n, l, C), R || (W(), R = !0);
    const me = ql(Q, {
      handle: k,
      connectionMode: t,
      fromNodeId: o,
      fromHandleId: r,
      fromType: s ? "target" : "source",
      isValidConnection: M,
      doc: Z,
      lib: c,
      flowId: f,
      nodeLookup: l
    });
    Y = me.handleDomNode, V = me.connection, K = Iv(!!k, me.isValid);
    const be = l.get(o), xe = be ? bn(be, C, ae.Left, !0) : L.from, He = {
      ...L,
      from: xe,
      isValid: K,
      to: me.toHandle && K ? io({ x: me.toHandle.x, y: me.toHandle.y }, le) : A,
      toHandle: me.toHandle,
      toPosition: K && me.toHandle ? me.toHandle.position : Ds[C.position],
      toNode: me.toHandle ? l.get(me.toHandle.nodeId) : null,
      pointer: A
    };
    O(He), L = He;
  }
  function U(Q) {
    if (!("touches" in Q && Q.touches.length > 0)) {
      if (m) {
        (k || Y) && V && K && w?.(V);
        const { inProgress: le, ...me } = L, be = {
          ...me,
          toPosition: L.toHandle ? L.toPosition : null
        };
        b?.(Q, be), i && I?.(Q, be);
      }
      g(), cancelAnimationFrame(H), R = !1, K = !1, V = null, Y = null, Z.removeEventListener("mousemove", X), Z.removeEventListener("mouseup", U), Z.removeEventListener("touchmove", X), Z.removeEventListener("touchend", U);
    }
  }
  Z.addEventListener("mousemove", X), Z.addEventListener("mouseup", U), Z.addEventListener("touchmove", X), Z.addEventListener("touchend", U);
}
function ql(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: o, fromType: i, doc: s, lib: a, flowId: l, isValidConnection: c = Gl, nodeLookup: u }) {
  const f = i === "target", d = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: v } = yt(e), w = s.elementFromPoint(g, v), b = w?.classList.contains(`${a}-flow__handle`) ? w : d, M = {
    handleDomNode: b,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (b) {
    const I = Xl(void 0, b), O = b.getAttribute("data-nodeid"), y = b.getAttribute("data-handleid"), D = b.classList.contains("connectable"), z = b.classList.contains("connectableend");
    if (!O || !I)
      return M;
    const B = {
      source: f ? O : r,
      sourceHandle: f ? y : o,
      target: f ? r : O,
      targetHandle: f ? o : y
    };
    M.connection = B;
    const Z = D && z && (n === Yn.Strict ? f && I === "source" || !f && I === "target" : O !== r || y !== o);
    M.isValid = Z && c(B), M.toHandle = Wl(O, I, y, u, n, !0);
  }
  return M;
}
const Xs = {
  onPointerDown: Ov,
  isValid: ql
}, Eo = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), Do = ({ x: e, y: t, zoom: n }) => _o.translate(e, t).scale(n), Dn = (e, t) => e.target.closest(`.${t}`), Ul = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), Pv = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, zo = (e, t = 0, n = Pv, r = () => {
}) => {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}, Ql = (e) => {
  const t = e.ctrlKey && so() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function Av({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: o, panOnScrollSpeed: i, zoomOnPinch: s, onPanZoomStart: a, onPanZoom: l, onPanZoomEnd: c }) {
  return (u) => {
    if (Dn(u, t))
      return u.ctrlKey && u.preventDefault(), !1;
    u.preventDefault(), u.stopImmediatePropagation();
    const f = n.property("__zoom").k || 1;
    if (u.ctrlKey && s) {
      const b = Nt(u), M = Ql(u), I = f * Math.pow(2, M);
      r.scaleTo(n, I, b, u);
      return;
    }
    const d = u.deltaMode === 1 ? 20 : 1;
    let g = o === Ln.Vertical ? 0 : u.deltaX * d, v = o === Ln.Horizontal ? 0 : u.deltaY * d;
    !so() && u.shiftKey && o !== Ln.Vertical && (g = u.deltaY * d, v = 0), r.translateBy(
      n,
      -(g / f) * i,
      -(v / f) * i,
      // @ts-ignore
      { internal: !0 }
    );
    const w = Eo(n.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? (l?.(u, w), e.panScrollTimeout = setTimeout(() => {
      c?.(u, w), e.isPanScrolling = !1;
    }, 150)) : (e.isPanScrolling = !0, a?.(u, w));
  };
}
function Tv({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
  return function(r, o) {
    const i = r.type === "wheel", s = !t && i && !r.ctrlKey, a = Dn(r, e);
    if (r.ctrlKey && i && a && r.preventDefault(), s || a)
      return null;
    r.preventDefault(), n.call(this, r, o);
  };
}
function Dv({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
  return (r) => {
    if (r.sourceEvent?.internal)
      return;
    const o = Eo(r.transform);
    e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = o, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, o);
  };
}
function zv({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: o }) {
  return (i) => {
    e.usedRightMouseButton = !!(n && Ul(t, e.mouseButton ?? 0)), i.sourceEvent?.sync || r([i.transform.x, i.transform.y, i.transform.k]), o && !i.sourceEvent?.internal && o?.(i.sourceEvent, Eo(i.transform));
  };
}
function Rv({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: o, onPaneContextMenu: i }) {
  return (s) => {
    if (!s.sourceEvent?.internal && (e.isZoomingOrPanning = !1, i && Ul(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && s.sourceEvent && i(s.sourceEvent), e.usedRightMouseButton = !1, r(!1), o)) {
      const a = Eo(s.transform);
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
function Lv({ zoomActivationKeyPressed: e, zoomOnScroll: t, zoomOnPinch: n, panOnDrag: r, panOnScroll: o, zoomOnDoubleClick: i, userSelectionActive: s, noWheelClassName: a, noPanClassName: l, lib: c, connectionInProgress: u }) {
  return (f) => {
    const d = e || t, g = n && f.ctrlKey, v = f.type === "wheel";
    if (f.button === 1 && f.type === "mousedown" && (Dn(f, `${c}-flow__node`) || Dn(f, `${c}-flow__edge`)))
      return !0;
    if (!r && !d && !o && !i && !n || s || u && !v || Dn(f, a) && v || Dn(f, l) && (!v || o && v && !e) || !n && f.ctrlKey && v)
      return !1;
    if (!n && f.type === "touchstart" && f.touches?.length > 1)
      return f.preventDefault(), !1;
    if (!d && !o && !g && v || !r && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(r) && !r.includes(f.button) && f.type === "mousedown")
      return !1;
    const w = Array.isArray(r) && r.includes(f.button) || !f.button || f.button <= 1;
    return (!f.ctrlKey || v) && w;
  };
}
function Hv({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: o, onPanZoom: i, onPanZoomStart: s, onPanZoomEnd: a, onDraggingChange: l }) {
  const c = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, u = e.getBoundingClientRect(), f = Lg().scaleExtent([t, n]).translateExtent(r), d = ht(e).call(f);
  I({
    x: o.x,
    y: o.y,
    zoom: Zn(o.zoom, t, n)
  }, [
    [0, 0],
    [u.width, u.height]
  ], r);
  const g = d.on("wheel.zoom"), v = d.on("dblclick.zoom");
  f.wheelDelta(Ql);
  function w(k, x) {
    return d ? new Promise((E) => {
      f?.interpolate(x?.interpolate === "linear" ? lr : Br).transform(zo(d, x?.duration, x?.ease, () => E(!0)), k);
    }) : Promise.resolve(!1);
  }
  function b({ noWheelClassName: k, noPanClassName: x, onPaneContextMenu: E, userSelectionActive: p, panOnScroll: S, panOnDrag: m, panOnScrollMode: N, panOnScrollSpeed: A, preventScrolling: R, zoomOnPinch: V, zoomOnScroll: K, zoomOnDoubleClick: Y, zoomActivationKeyPressed: W, lib: C, onTransformChange: _, connectionInProgress: P, paneClickDistance: L, selectionOnDrag: j }) {
    p && !c.isZoomingOrPanning && M();
    const X = S && !W && !p;
    f.clickDistance(j ? 1 / 0 : !Vt(L) || L < 0 ? 0 : L);
    const U = X ? Av({
      zoomPanValues: c,
      noWheelClassName: k,
      d3Selection: d,
      d3Zoom: f,
      panOnScrollMode: N,
      panOnScrollSpeed: A,
      zoomOnPinch: V,
      onPanZoomStart: s,
      onPanZoom: i,
      onPanZoomEnd: a
    }) : Tv({
      noWheelClassName: k,
      preventScrolling: R,
      d3ZoomHandler: g
    });
    if (d.on("wheel.zoom", U, { passive: !1 }), !p) {
      const le = Dv({
        zoomPanValues: c,
        onDraggingChange: l,
        onPanZoomStart: s
      });
      f.on("start", le);
      const me = zv({
        zoomPanValues: c,
        panOnDrag: m,
        onPaneContextMenu: !!E,
        onPanZoom: i,
        onTransformChange: _
      });
      f.on("zoom", me);
      const be = Rv({
        zoomPanValues: c,
        panOnDrag: m,
        panOnScroll: S,
        onPaneContextMenu: E,
        onPanZoomEnd: a,
        onDraggingChange: l
      });
      f.on("end", be);
    }
    const Q = Lv({
      zoomActivationKeyPressed: W,
      panOnDrag: m,
      zoomOnScroll: K,
      panOnScroll: S,
      zoomOnDoubleClick: Y,
      zoomOnPinch: V,
      userSelectionActive: p,
      noPanClassName: x,
      noWheelClassName: k,
      lib: C,
      connectionInProgress: P
    });
    f.filter(Q), Y ? d.on("dblclick.zoom", v) : d.on("dblclick.zoom", null);
  }
  function M() {
    f.on("zoom", null);
  }
  async function I(k, x, E) {
    const p = Do(k), S = f?.constrain()(p, x, E);
    return S && await w(S), new Promise((m) => m(S));
  }
  async function O(k, x) {
    const E = Do(k);
    return await w(E, x), new Promise((p) => p(E));
  }
  function y(k) {
    if (d) {
      const x = Do(k), E = d.property("__zoom");
      (E.k !== k.zoom || E.x !== k.x || E.y !== k.y) && f?.transform(d, x, null, { sync: !0 });
    }
  }
  function D() {
    const k = d ? Ol(d.node()) : { x: 0, y: 0, k: 1 };
    return { x: k.x, y: k.y, zoom: k.k };
  }
  function z(k, x) {
    return d ? new Promise((E) => {
      f?.interpolate(x?.interpolate === "linear" ? lr : Br).scaleTo(zo(d, x?.duration, x?.ease, () => E(!0)), k);
    }) : Promise.resolve(!1);
  }
  function B(k, x) {
    return d ? new Promise((E) => {
      f?.interpolate(x?.interpolate === "linear" ? lr : Br).scaleBy(zo(d, x?.duration, x?.ease, () => E(!0)), k);
    }) : Promise.resolve(!1);
  }
  function F(k) {
    f?.scaleExtent(k);
  }
  function Z(k) {
    f?.translateExtent(k);
  }
  function H(k) {
    const x = !Vt(k) || k < 0 ? 0 : k;
    f?.clickDistance(x);
  }
  return {
    update: b,
    destroy: M,
    setViewport: O,
    setViewportConstrained: I,
    getViewport: D,
    scaleTo: z,
    scaleBy: B,
    setScaleExtent: F,
    setTranslateExtent: Z,
    syncViewport: y,
    setClickDistance: H
  };
}
var Gs;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(Gs || (Gs = {}));
function Wi() {
  const e = {};
  return [
    (t) => {
      if (t && !eu(e))
        throw new Error(t);
      return gi(e);
    },
    (t) => ga(e, t)
  ];
}
const [Vv, Fv] = Wi(), [jv, Bv] = Wi(), [Kv, Yv] = Wi();
var Zv = /* @__PURE__ */ ne("<div><!></div>");
function xn(e, t) {
  he(t, !0);
  let n = $(t, "id", 3, null), r = $(t, "type", 3, "source"), o = $(t, "position", 19, () => ae.Top), i = $(t, "isConnectableStart", 3, !0), s = $(t, "isConnectableEnd", 3, !0), a = /* @__PURE__ */ Nn(t, [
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
  const l = Vv("Handle must be used within a Custom Node component"), c = jv("Handle must be used within a Custom Node component");
  let u = /* @__PURE__ */ T(() => r() === "target"), f = /* @__PURE__ */ T(() => t.isConnectable !== void 0 ? t.isConnectable : c.value), d = Cn(), g = /* @__PURE__ */ T(() => d.ariaLabelConfig), v = null;
  Ta(() => {
    if (t.onconnect || t.ondisconnect) {
      d.edges;
      let x = d.connectionLookup.get(`${l}-${r()}${n() ? `-${n()}` : ""}`);
      if (v && !Vg(x, v)) {
        const E = x ?? /* @__PURE__ */ new Map();
        zs(v, E, t.ondisconnect), zs(E, v, t.onconnect);
      }
      v = new Map(x);
    }
  });
  let w = /* @__PURE__ */ T(() => {
    if (!d.connection.inProgress)
      return [!1, !1, !1, !1, null];
    const { fromHandle: x, toHandle: E, isValid: p } = d.connection, S = x && x.nodeId === l && x.type === r() && x.id === n(), m = E && E.nodeId === l && E.type === r() && E.id === n(), N = d.connectionMode === Yn.Strict ? x?.type !== r() : l !== x?.nodeId || n() !== x?.id;
    return [
      !0,
      S,
      m,
      N,
      m && p
    ];
  }), b = /* @__PURE__ */ T(() => pr(h(w), 5)), M = /* @__PURE__ */ T(() => h(b)[0]), I = /* @__PURE__ */ T(() => h(b)[1]), O = /* @__PURE__ */ T(() => h(b)[2]), y = /* @__PURE__ */ T(() => h(b)[3]), D = /* @__PURE__ */ T(() => h(b)[4]);
  function z(x) {
    const E = d.onbeforeconnect ? d.onbeforeconnect(x) : x;
    E && (d.addEdge(E), d.onconnect?.(x));
  }
  function B(x) {
    const E = Vl(x);
    x.currentTarget && (E && x.button === 0 || !E) && Xs.onPointerDown(x, {
      handleId: n(),
      nodeId: l,
      isTarget: h(u),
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
      onConnect: z,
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
  function F(x) {
    if (!l || !d.clickConnectStartHandle && !i())
      return;
    if (!d.clickConnectStartHandle) {
      d.onclickconnectstart?.(x, { nodeId: l, handleId: n(), handleType: r() }), d.clickConnectStartHandle = { nodeId: l, type: r(), id: n() };
      return;
    }
    const E = Ll(x.target), p = t.isValidConnection ?? d.isValidConnection, { connectionMode: S, clickConnectStartHandle: m, flowId: N, nodeLookup: A } = d, { connection: R, isValid: V } = Xs.isValid(x, {
      handle: { nodeId: l, id: n(), type: r() },
      connectionMode: S,
      fromNodeId: m.nodeId,
      fromHandleId: m.id ?? null,
      fromType: m.type,
      isValidConnection: p,
      flowId: N,
      doc: E,
      lib: "svelte",
      nodeLookup: A
    });
    V && R && z(R);
    const K = structuredClone(ha(d.connection));
    delete K.inProgress, K.toPosition = K.toHandle ? K.toHandle.position : null, d.onclickconnectend?.(x, K), d.clickConnectStartHandle = null;
  }
  var Z = Zv(), H = () => {
  };
  sn(Z, () => ({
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
    onmousedown: B,
    ontouchstart: B,
    onclick: d.clickConnect ? F : void 0,
    onkeypress: H,
    style: t.style,
    role: "button",
    "aria-label": h(g)["handle.ariaLabel"],
    tabindex: "-1",
    ...a,
    [Ut]: {
      valid: h(D),
      connectingto: h(O),
      connectingfrom: h(I),
      source: !h(u),
      target: h(u),
      connectablestart: i(),
      connectableend: s(),
      connectable: h(f),
      connectionindicator: h(f) && (!h(M) || h(y)) && (h(M) || d.clickConnectStartHandle ? s() : i())
    }
  }));
  var k = te(Z);
  it(k, () => t.children ?? Gn), q(e, Z), ge();
}
var Wv = /* @__PURE__ */ ne("<!> <!>", 1);
function Jl(e, t) {
  he(t, !0);
  let n = $(t, "targetPosition", 19, () => ae.Top), r = $(t, "sourcePosition", 19, () => ae.Bottom);
  var o = Wv(), i = oe(o);
  xn(i, {
    type: "target",
    get position() {
      return n();
    }
  });
  var s = J(i), a = J(s);
  xn(a, {
    type: "source",
    get position() {
      return r();
    }
  }), ie(() => ce(s, ` ${t.data?.label ?? ""} `)), q(e, o), ge();
}
var Xv = /* @__PURE__ */ ne(" <!>", 1);
function Gv(e, t) {
  he(t, !0);
  let n = $(t, "data", 19, () => ({ label: "Node" })), r = $(t, "sourcePosition", 19, () => ae.Bottom);
  var o = Xv(), i = oe(o), s = J(i);
  xn(s, {
    type: "source",
    get position() {
      return r();
    }
  }), ie(() => ce(i, `${n()?.label ?? ""} `)), q(e, o), ge();
}
var qv = /* @__PURE__ */ ne(" <!>", 1);
function Uv(e, t) {
  he(t, !0);
  let n = $(t, "data", 19, () => ({ label: "Node" })), r = $(t, "targetPosition", 19, () => ae.Top);
  var o = qv(), i = oe(o), s = J(i);
  xn(s, {
    type: "target",
    get position() {
      return r();
    }
  }), ie(() => ce(i, `${n()?.label ?? ""} `)), q(e, o), ge();
}
function Qv(e, t) {
}
function Ro(e, t, n) {
  if (!n || !t)
    return;
  const r = n === "root" ? t : t.querySelector(`.svelte-flow__${n}`);
  r && r.appendChild(e);
}
function Jv(e, t) {
  const n = /* @__PURE__ */ T(Cn), r = /* @__PURE__ */ T(() => h(n).domNode);
  let o;
  return h(r) ? Ro(e, h(r), t) : o = Da(() => {
    Ze(() => {
      Ro(e, h(r), t), o?.();
    });
  }), {
    async update(i) {
      Ro(e, h(r), i);
    },
    destroy() {
      e.parentNode && e.parentNode.removeChild(e), o?.();
    }
  };
}
function $v() {
  let e = /* @__PURE__ */ ue(typeof window > "u");
  if (h(e)) {
    const t = Da(() => {
      Ze(() => {
        G(e, !1), t?.();
      });
    });
  }
  return {
    get value() {
      return h(e);
    }
  };
}
const qs = (e) => jg(e), ep = (e) => Al(e);
function Pt(e) {
  return e === void 0 ? void 0 : `${e}px`;
}
const ao = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
var tp = /* @__PURE__ */ ne("<div><!></div>");
function np(e, t) {
  he(t, !0);
  let n = $(t, "x", 3, 0), r = $(t, "y", 3, 0), o = $(t, "selectEdgeOnClick", 3, !1), i = $(t, "transparent", 3, !1), s = /* @__PURE__ */ Nn(t, [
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
  const a = Cn(), l = Kv("EdgeLabel must be used within a Custom Edge component");
  let c = /* @__PURE__ */ T(() => a.visible.edges.get(l)?.zIndex);
  var u = tp(), f = () => {
    o() && l && a.handleEdgeSelection(l);
  };
  sn(
    u,
    (g) => ({
      class: [
        "svelte-flow__edge-label",
        { transparent: i() },
        t.class
      ],
      tabindex: "-1",
      onclick: f,
      ...s,
      [Rt]: g
    }),
    [
      () => ({
        display: $v().value ? "none" : void 0,
        cursor: o() ? "pointer" : void 0,
        transform: `translate(-50%, -50%) translate(${n() ?? ""}px,${r() ?? ""}px)`,
        "pointer-events": "all",
        width: Pt(t.width),
        height: Pt(t.height),
        "z-index": h(c)
      })
    ],
    void 0,
    void 0,
    "svelte-1wg91mu"
  );
  var d = te(u);
  it(d, () => t.children ?? Gn), Be(u, (g, v) => Jv?.(g, v), () => "edge-labels"), q(e, u), ge();
}
var rp = /* @__PURE__ */ Re("<path></path>"), op = /* @__PURE__ */ Re('<path fill="none"></path><!><!>', 1);
function ko(e, t) {
  let n = $(t, "interactionWidth", 3, 20), r = /* @__PURE__ */ Nn(t, [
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
  var o = op(), i = oe(o), s = J(i);
  {
    var a = (u) => {
      var f = rp();
      sn(f, () => ({
        d: t.path,
        "stroke-opacity": 0,
        "stroke-width": n(),
        fill: "none",
        class: "svelte-flow__edge-interaction",
        ...r
      })), q(u, f);
    };
    se(s, (u) => {
      n() > 0 && u(a);
    });
  }
  var l = J(s);
  {
    var c = (u) => {
      np(u, {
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
        children: (f, d) => {
          var g = Su();
          ie(() => ce(g, t.label)), q(f, g);
        },
        $$slots: { default: !0 }
      });
    };
    se(l, (u) => {
      t.label && u(c);
    });
  }
  ie(() => {
    de(i, "id", t.id), de(i, "d", t.path), Qe(i, 0, kn(["svelte-flow__edge-path", t.class])), de(i, "marker-start", t.markerStart), de(i, "marker-end", t.markerEnd), at(i, t.style);
  }), q(e, o);
}
function $l(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => Fl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    curvature: t.pathOptions?.curvature
  })), r = /* @__PURE__ */ T(() => pr(h(n), 3)), o = /* @__PURE__ */ T(() => h(r)[0]), i = /* @__PURE__ */ T(() => h(r)[1]), s = /* @__PURE__ */ T(() => h(r)[2]);
  ko(e, {
    get id() {
      return t.id;
    },
    get path() {
      return h(o);
    },
    get labelX() {
      return h(i);
    },
    get labelY() {
      return h(s);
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
  }), ge();
}
function ip(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => ji({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition
  })), r = /* @__PURE__ */ T(() => pr(h(n), 3)), o = /* @__PURE__ */ T(() => h(r)[0]), i = /* @__PURE__ */ T(() => h(r)[1]), s = /* @__PURE__ */ T(() => h(r)[2]);
  ko(e, {
    get path() {
      return h(o);
    },
    get labelX() {
      return h(i);
    },
    get labelY() {
      return h(s);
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
  }), ge();
}
function sp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => Bl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY
  })), r = /* @__PURE__ */ T(() => pr(h(n), 3)), o = /* @__PURE__ */ T(() => h(r)[0]), i = /* @__PURE__ */ T(() => h(r)[1]), s = /* @__PURE__ */ T(() => h(r)[2]);
  ko(e, {
    get path() {
      return h(o);
    },
    get labelX() {
      return h(i);
    },
    get labelY() {
      return h(s);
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
  }), ge();
}
function ap(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => ji({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    borderRadius: 0
  })), r = /* @__PURE__ */ T(() => pr(h(n), 3)), o = /* @__PURE__ */ T(() => h(r)[0]), i = /* @__PURE__ */ T(() => h(r)[1]), s = /* @__PURE__ */ T(() => h(r)[2]);
  ko(e, {
    get path() {
      return h(o);
    },
    get labelX() {
      return h(i);
    },
    get labelY() {
      return h(s);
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
  }), ge();
}
class lp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, n) {
    this.#e = t, this.#n = ba(n);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const cp = /\(.+\)/, up = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class dp extends lp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, n) {
    let r = cp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((i) => up.has(i.trim())) ? t : `(${t})`;
    const o = window.matchMedia(r);
    super(
      () => o.matches,
      (i) => Wo(o, "change", i)
    );
  }
}
function fp(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  return Vi(e, { x: 0, y: 0, width: n, height: r }, t, !0).forEach((i) => {
    o.set(i.id, i);
  }), o;
}
function Us(e) {
  const { edges: t, defaultEdgeOptions: n, nodeLookup: r, previousEdges: o, connectionMode: i, onerror: s, onlyRenderVisible: a, elevateEdgesOnSelect: l, zIndexMode: c } = e, u = /* @__PURE__ */ new Map();
  for (const f of t) {
    const d = r.get(f.source), g = r.get(f.target);
    if (!d || !g)
      continue;
    if (a) {
      const { visibleNodes: b, transform: M, width: I, height: O } = e;
      if (rv({
        sourceNode: d,
        targetNode: g,
        width: I,
        height: O,
        transform: M
      }))
        b.set(d.id, d), b.set(g.id, g);
      else
        continue;
    }
    const v = o.get(f.id);
    if (v && f === v.edge && d == v.sourceNode && g == v.targetNode) {
      u.set(f.id, v);
      continue;
    }
    const w = uv({
      id: f.id,
      sourceNode: d,
      targetNode: g,
      sourceHandle: f.sourceHandle || null,
      targetHandle: f.targetHandle || null,
      connectionMode: i,
      onError: s
    });
    w && u.set(f.id, {
      ...n,
      ...f,
      ...w,
      zIndex: nv({
        selected: f.selected,
        zIndex: f.zIndex ?? n.zIndex,
        sourceNode: d,
        targetNode: g,
        elevateOnSelect: l,
        zIndexMode: c
      }),
      sourceNode: d,
      targetNode: g,
      edge: f
    });
  }
  return u;
}
const ec = {
  input: Gv,
  output: Uv,
  default: Jl,
  group: Qv
}, tc = {
  straight: sp,
  smoothstep: ip,
  default: $l,
  step: ap
};
function hp(e, t, n, r, o, i) {
  if (t && !n && r && o) {
    const s = wo(i, {
      filter: (a) => !!((a.width || a.initialWidth) && (a.height || a.initialHeight))
    });
    return Fi(s, r, o, 0.5, 2, 0.1);
  } else
    return n ?? { x: 0, y: 0, zoom: 1 };
}
function gp(e) {
  class t {
    #e = /* @__PURE__ */ T(() => e.props.id ?? "1");
    get flowId() {
      return h(this.#e);
    }
    set flowId(r) {
      G(this.#e, r);
    }
    #n = /* @__PURE__ */ ue(null);
    get domNode() {
      return h(this.#n);
    }
    set domNode(r) {
      G(this.#n, r);
    }
    #t = /* @__PURE__ */ ue(null);
    get panZoom() {
      return h(this.#t);
    }
    set panZoom(r) {
      G(this.#t, r);
    }
    #o = /* @__PURE__ */ ue(e.width ?? 0);
    get width() {
      return h(this.#o);
    }
    set width(r) {
      G(this.#o, r);
    }
    #a = /* @__PURE__ */ ue(e.height ?? 0);
    get height() {
      return h(this.#a);
    }
    set height(r) {
      G(this.#a, r);
    }
    #i = /* @__PURE__ */ ue(e.props.zIndexMode ?? "basic");
    get zIndexMode() {
      return h(this.#i);
    }
    set zIndexMode(r) {
      G(this.#i, r);
    }
    #r = /* @__PURE__ */ T(() => {
      const r = pv(e.nodes, this.nodeLookup, this.parentLookup, {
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
      return h(this.#r);
    }
    set nodesInitialized(r) {
      G(this.#r, r);
    }
    #s = /* @__PURE__ */ T(() => this.panZoom !== null);
    get viewportInitialized() {
      return h(this.#s);
    }
    set viewportInitialized(r) {
      G(this.#s, r);
    }
    #l = /* @__PURE__ */ T(() => (xv(this.connectionLookup, this.edgeLookup, e.edges), e.edges));
    get _edges() {
      return h(this.#l);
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
    #c = /* @__PURE__ */ T(() => {
      const r = this._prevSelectedNodeIds.size, o = /* @__PURE__ */ new Set(), i = this.nodes.filter((s) => (s.selected && (o.add(s.id), this._prevSelectedNodeIds.delete(s.id)), s.selected));
      return (r !== o.size || this._prevSelectedNodeIds.size > 0) && (this._prevSelectedNodes = i), this._prevSelectedNodeIds = o, this._prevSelectedNodes;
    });
    get selectedNodes() {
      return h(this.#c);
    }
    set selectedNodes(r) {
      G(this.#c, r);
    }
    _prevSelectedEdges = [];
    _prevSelectedEdgeIds = /* @__PURE__ */ new Set();
    #u = /* @__PURE__ */ T(() => {
      const r = this._prevSelectedEdgeIds.size, o = /* @__PURE__ */ new Set(), i = this.edges.filter((s) => (s.selected && (o.add(s.id), this._prevSelectedEdgeIds.delete(s.id)), s.selected));
      return (r !== o.size || this._prevSelectedEdgeIds.size > 0) && (this._prevSelectedEdges = i), this._prevSelectedEdgeIds = o, this._prevSelectedEdges;
    });
    get selectedEdges() {
      return h(this.#u);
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
    #d = /* @__PURE__ */ T(() => {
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
        zIndexMode: f
      } = this;
      let d, g;
      const v = {
        edges: o,
        defaultEdgeOptions: u,
        previousEdges: i,
        nodeLookup: s,
        connectionMode: a,
        elevateEdgesOnSelect: e.props.elevateEdgesOnSelect ?? !0,
        zIndexMode: f,
        onerror: l
      };
      if (c) {
        const { viewport: w, width: b, height: M } = this, I = [w.x, w.y, w.zoom];
        d = fp(s, I, b, M), g = Us({
          ...v,
          onlyRenderVisible: !0,
          visibleNodes: d,
          transform: I,
          width: b,
          height: M
        });
      } else
        d = this.nodeLookup, g = Us(v);
      return { nodes: d, edges: g };
    });
    get visible() {
      return h(this.#d);
    }
    set visible(r) {
      G(this.#d, r);
    }
    #g = /* @__PURE__ */ T(() => e.props.nodesDraggable ?? !0);
    get nodesDraggable() {
      return h(this.#g);
    }
    set nodesDraggable(r) {
      G(this.#g, r);
    }
    #h = /* @__PURE__ */ T(() => e.props.nodesConnectable ?? !0);
    get nodesConnectable() {
      return h(this.#h);
    }
    set nodesConnectable(r) {
      G(this.#h, r);
    }
    #v = /* @__PURE__ */ T(() => e.props.elementsSelectable ?? !0);
    get elementsSelectable() {
      return h(this.#v);
    }
    set elementsSelectable(r) {
      G(this.#v, r);
    }
    #p = /* @__PURE__ */ T(() => e.props.nodesFocusable ?? !0);
    get nodesFocusable() {
      return h(this.#p);
    }
    set nodesFocusable(r) {
      G(this.#p, r);
    }
    #f = /* @__PURE__ */ T(() => e.props.edgesFocusable ?? !0);
    get edgesFocusable() {
      return h(this.#f);
    }
    set edgesFocusable(r) {
      G(this.#f, r);
    }
    #b = /* @__PURE__ */ T(() => e.props.disableKeyboardA11y ?? !1);
    get disableKeyboardA11y() {
      return h(this.#b);
    }
    set disableKeyboardA11y(r) {
      G(this.#b, r);
    }
    #x = /* @__PURE__ */ T(() => e.props.minZoom ?? 0.5);
    get minZoom() {
      return h(this.#x);
    }
    set minZoom(r) {
      G(this.#x, r);
    }
    #E = /* @__PURE__ */ T(() => e.props.maxZoom ?? 2);
    get maxZoom() {
      return h(this.#E);
    }
    set maxZoom(r) {
      G(this.#E, r);
    }
    #_ = /* @__PURE__ */ T(() => e.props.nodeOrigin ?? [0, 0]);
    get nodeOrigin() {
      return h(this.#_);
    }
    set nodeOrigin(r) {
      G(this.#_, r);
    }
    #m = /* @__PURE__ */ T(() => e.props.nodeExtent ?? oi);
    get nodeExtent() {
      return h(this.#m);
    }
    set nodeExtent(r) {
      G(this.#m, r);
    }
    #y = /* @__PURE__ */ T(() => e.props.translateExtent ?? oi);
    get translateExtent() {
      return h(this.#y);
    }
    set translateExtent(r) {
      G(this.#y, r);
    }
    #w = /* @__PURE__ */ T(() => e.props.defaultEdgeOptions ?? {});
    get defaultEdgeOptions() {
      return h(this.#w);
    }
    set defaultEdgeOptions(r) {
      G(this.#w, r);
    }
    #k = /* @__PURE__ */ T(() => e.props.nodeDragThreshold ?? 1);
    get nodeDragThreshold() {
      return h(this.#k);
    }
    set nodeDragThreshold(r) {
      G(this.#k, r);
    }
    #N = /* @__PURE__ */ T(() => e.props.autoPanOnNodeDrag ?? !0);
    get autoPanOnNodeDrag() {
      return h(this.#N);
    }
    set autoPanOnNodeDrag(r) {
      G(this.#N, r);
    }
    #S = /* @__PURE__ */ T(() => e.props.autoPanOnConnect ?? !0);
    get autoPanOnConnect() {
      return h(this.#S);
    }
    set autoPanOnConnect(r) {
      G(this.#S, r);
    }
    #C = /* @__PURE__ */ T(() => e.props.autoPanOnNodeFocus ?? !0);
    get autoPanOnNodeFocus() {
      return h(this.#C);
    }
    set autoPanOnNodeFocus(r) {
      G(this.#C, r);
    }
    #M = /* @__PURE__ */ T(() => e.props.autoPanSpeed ?? 15);
    get autoPanSpeed() {
      return h(this.#M);
    }
    set autoPanSpeed(r) {
      G(this.#M, r);
    }
    #I = /* @__PURE__ */ T(() => e.props.connectionDragThreshold ?? 1);
    get connectionDragThreshold() {
      return h(this.#I);
    }
    set connectionDragThreshold(r) {
      G(this.#I, r);
    }
    fitViewQueued = e.props.fitView ?? !1;
    fitViewOptions = e.props.fitViewOptions;
    fitViewResolver = null;
    #O = /* @__PURE__ */ T(() => e.props.snapGrid ?? null);
    get snapGrid() {
      return h(this.#O);
    }
    set snapGrid(r) {
      G(this.#O, r);
    }
    #P = /* @__PURE__ */ ue(!1);
    get dragging() {
      return h(this.#P);
    }
    set dragging(r) {
      G(this.#P, r);
    }
    #A = /* @__PURE__ */ ue(null);
    get selectionRect() {
      return h(this.#A);
    }
    set selectionRect(r) {
      G(this.#A, r);
    }
    #T = /* @__PURE__ */ ue(!1);
    get selectionKeyPressed() {
      return h(this.#T);
    }
    set selectionKeyPressed(r) {
      G(this.#T, r);
    }
    #D = /* @__PURE__ */ ue(!1);
    get multiselectionKeyPressed() {
      return h(this.#D);
    }
    set multiselectionKeyPressed(r) {
      G(this.#D, r);
    }
    #z = /* @__PURE__ */ ue(!1);
    get deleteKeyPressed() {
      return h(this.#z);
    }
    set deleteKeyPressed(r) {
      G(this.#z, r);
    }
    #R = /* @__PURE__ */ ue(!1);
    get panActivationKeyPressed() {
      return h(this.#R);
    }
    set panActivationKeyPressed(r) {
      G(this.#R, r);
    }
    #L = /* @__PURE__ */ ue(!1);
    get zoomActivationKeyPressed() {
      return h(this.#L);
    }
    set zoomActivationKeyPressed(r) {
      G(this.#L, r);
    }
    #H = /* @__PURE__ */ ue(null);
    get selectionRectMode() {
      return h(this.#H);
    }
    set selectionRectMode(r) {
      G(this.#H, r);
    }
    #V = /* @__PURE__ */ ue("");
    get ariaLiveMessage() {
      return h(this.#V);
    }
    set ariaLiveMessage(r) {
      G(this.#V, r);
    }
    #F = /* @__PURE__ */ T(() => e.props.selectionMode ?? no.Partial);
    get selectionMode() {
      return h(this.#F);
    }
    set selectionMode(r) {
      G(this.#F, r);
    }
    #j = /* @__PURE__ */ T(() => ({ ...ec, ...e.props.nodeTypes }));
    get nodeTypes() {
      return h(this.#j);
    }
    set nodeTypes(r) {
      G(this.#j, r);
    }
    #B = /* @__PURE__ */ T(() => ({ ...tc, ...e.props.edgeTypes }));
    get edgeTypes() {
      return h(this.#B);
    }
    set edgeTypes(r) {
      G(this.#B, r);
    }
    #K = /* @__PURE__ */ T(() => e.props.noPanClass ?? "nopan");
    get noPanClass() {
      return h(this.#K);
    }
    set noPanClass(r) {
      G(this.#K, r);
    }
    #Y = /* @__PURE__ */ T(() => e.props.noDragClass ?? "nodrag");
    get noDragClass() {
      return h(this.#Y);
    }
    set noDragClass(r) {
      G(this.#Y, r);
    }
    #Z = /* @__PURE__ */ T(() => e.props.noWheelClass ?? "nowheel");
    get noWheelClass() {
      return h(this.#Z);
    }
    set noWheelClass(r) {
      G(this.#Z, r);
    }
    #W = /* @__PURE__ */ T(() => $g(e.props.ariaLabelConfig));
    get ariaLabelConfig() {
      return h(this.#W);
    }
    set ariaLabelConfig(r) {
      G(this.#W, r);
    }
    #X = /* @__PURE__ */ ue(hp(this.nodesInitialized, e.props.fitView, e.props.initialViewport, this.width, this.height, this.nodeLookup));
    get _viewport() {
      return h(this.#X);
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
      /* @__PURE__ */ ue(ii)
    );
    get _connection() {
      return h(this.#G);
    }
    set _connection(r) {
      G(this.#G, r);
    }
    #q = /* @__PURE__ */ T(() => this._connection.inProgress ? {
      ...this._connection,
      to: Mr(this._connection.to, [this.viewport.x, this.viewport.y, this.viewport.zoom])
    } : this._connection);
    get connection() {
      return h(this.#q);
    }
    set connection(r) {
      G(this.#q, r);
    }
    #U = /* @__PURE__ */ T(() => e.props.connectionMode ?? Yn.Strict);
    get connectionMode() {
      return h(this.#U);
    }
    set connectionMode(r) {
      G(this.#U, r);
    }
    #Q = /* @__PURE__ */ T(() => e.props.connectionRadius ?? 20);
    get connectionRadius() {
      return h(this.#Q);
    }
    set connectionRadius(r) {
      G(this.#Q, r);
    }
    #J = /* @__PURE__ */ T(() => e.props.isValidConnection ?? (() => !0));
    get isValidConnection() {
      return h(this.#J);
    }
    set isValidConnection(r) {
      G(this.#J, r);
    }
    #$ = /* @__PURE__ */ T(() => e.props.selectNodesOnDrag ?? !0);
    get selectNodesOnDrag() {
      return h(this.#$);
    }
    set selectNodesOnDrag(r) {
      G(this.#$, r);
    }
    #ee = /* @__PURE__ */ T(() => e.props.defaultMarkerColor === void 0 ? "#b1b1b7" : e.props.defaultMarkerColor);
    get defaultMarkerColor() {
      return h(this.#ee);
    }
    set defaultMarkerColor(r) {
      G(this.#ee, r);
    }
    #te = /* @__PURE__ */ T(() => dv(e.edges, {
      defaultColor: this.defaultMarkerColor,
      id: this.flowId,
      defaultMarkerStart: this.defaultEdgeOptions.markerStart,
      defaultMarkerEnd: this.defaultEdgeOptions.markerEnd
    }));
    get markers() {
      return h(this.#te);
    }
    set markers(r) {
      G(this.#te, r);
    }
    #ne = /* @__PURE__ */ T(() => e.props.onlyRenderVisibleElements ?? !1);
    get onlyRenderVisibleElements() {
      return h(this.#ne);
    }
    set onlyRenderVisibleElements(r) {
      G(this.#ne, r);
    }
    #re = /* @__PURE__ */ T(() => e.props.onflowerror ?? Gg);
    get onerror() {
      return h(this.#re);
    }
    set onerror(r) {
      G(this.#re, r);
    }
    #oe = /* @__PURE__ */ T(() => e.props.ondelete);
    get ondelete() {
      return h(this.#oe);
    }
    set ondelete(r) {
      G(this.#oe, r);
    }
    #ie = /* @__PURE__ */ T(() => e.props.onbeforedelete);
    get onbeforedelete() {
      return h(this.#ie);
    }
    set onbeforedelete(r) {
      G(this.#ie, r);
    }
    #se = /* @__PURE__ */ T(() => e.props.onbeforeconnect);
    get onbeforeconnect() {
      return h(this.#se);
    }
    set onbeforeconnect(r) {
      G(this.#se, r);
    }
    #ae = /* @__PURE__ */ T(() => e.props.onconnect);
    get onconnect() {
      return h(this.#ae);
    }
    set onconnect(r) {
      G(this.#ae, r);
    }
    #le = /* @__PURE__ */ T(() => e.props.onconnectstart);
    get onconnectstart() {
      return h(this.#le);
    }
    set onconnectstart(r) {
      G(this.#le, r);
    }
    #ce = /* @__PURE__ */ T(() => e.props.onconnectend);
    get onconnectend() {
      return h(this.#ce);
    }
    set onconnectend(r) {
      G(this.#ce, r);
    }
    #ue = /* @__PURE__ */ T(() => e.props.onbeforereconnect);
    get onbeforereconnect() {
      return h(this.#ue);
    }
    set onbeforereconnect(r) {
      G(this.#ue, r);
    }
    #de = /* @__PURE__ */ T(() => e.props.onreconnect);
    get onreconnect() {
      return h(this.#de);
    }
    set onreconnect(r) {
      G(this.#de, r);
    }
    #fe = /* @__PURE__ */ T(() => e.props.onreconnectstart);
    get onreconnectstart() {
      return h(this.#fe);
    }
    set onreconnectstart(r) {
      G(this.#fe, r);
    }
    #he = /* @__PURE__ */ T(() => e.props.onreconnectend);
    get onreconnectend() {
      return h(this.#he);
    }
    set onreconnectend(r) {
      G(this.#he, r);
    }
    #ge = /* @__PURE__ */ T(() => e.props.clickConnect ?? !0);
    get clickConnect() {
      return h(this.#ge);
    }
    set clickConnect(r) {
      G(this.#ge, r);
    }
    #ve = /* @__PURE__ */ T(() => e.props.onclickconnectstart);
    get onclickconnectstart() {
      return h(this.#ve);
    }
    set onclickconnectstart(r) {
      G(this.#ve, r);
    }
    #pe = /* @__PURE__ */ T(() => e.props.onclickconnectend);
    get onclickconnectend() {
      return h(this.#pe);
    }
    set onclickconnectend(r) {
      G(this.#pe, r);
    }
    #me = /* @__PURE__ */ ue(null);
    get clickConnectStartHandle() {
      return h(this.#me);
    }
    set clickConnectStartHandle(r) {
      G(this.#me, r);
    }
    #ye = /* @__PURE__ */ T(() => e.props.onselectiondrag);
    get onselectiondrag() {
      return h(this.#ye);
    }
    set onselectiondrag(r) {
      G(this.#ye, r);
    }
    #_e = /* @__PURE__ */ T(() => e.props.onselectiondragstart);
    get onselectiondragstart() {
      return h(this.#_e);
    }
    set onselectiondragstart(r) {
      G(this.#_e, r);
    }
    #we = /* @__PURE__ */ T(() => e.props.onselectiondragstop);
    get onselectiondragstop() {
      return h(this.#we);
    }
    set onselectiondragstop(r) {
      G(this.#we, r);
    }
    resolveFitView = async () => {
      this.panZoom && (await Zg(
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
    _prefersDark = new dp("(prefers-color-scheme: dark)", e.props.colorModeSSR === "dark");
    #be = /* @__PURE__ */ T(() => e.props.colorMode === "system" ? this._prefersDark.current ? "dark" : "light" : e.props.colorMode ?? "light");
    get colorMode() {
      return h(this.#be);
    }
    set colorMode(r) {
      G(this.#be, r);
    }
    constructor() {
    }
    resetStoreValues() {
      this.dragging = !1, this.selectionRect = null, this.selectionRectMode = null, this.selectionKeyPressed = !1, this.multiselectionKeyPressed = !1, this.deleteKeyPressed = !1, this.panActivationKeyPressed = !1, this.zoomActivationKeyPressed = !1, this._connection = ii, this.clickConnectStartHandle = null, this.viewport = e.props.initialViewport ?? { x: 0, y: 0, zoom: 1 }, this.ariaLiveMessage = "";
    }
  }
  return new t();
}
function Cn() {
  const e = gi(li);
  if (!e)
    throw new Error("To call useStore outside of <SvelteFlow /> you need to wrap your component in a <SvelteFlowProvider />");
  return e.getStore();
}
const li = /* @__PURE__ */ Symbol();
function vp(e) {
  const t = gp(e);
  function n(k) {
    t.nodeTypes = {
      ...ec,
      ...k
    };
  }
  function r(k) {
    t.edgeTypes = {
      ...tc,
      ...k
    };
  }
  function o(k) {
    t.edges = sv(k, t.edges);
  }
  const i = (k, x = !1) => {
    t.nodes = t.nodes.map((E) => {
      if (t.connection.inProgress && t.connection.fromNode.id === E.id) {
        const S = t.nodeLookup.get(E.id);
        S && (t.connection = {
          ...t.connection,
          from: bn(S, t.connection.fromHandle, ae.Left, !0)
        });
      }
      const p = k.get(E.id);
      return p ? { ...E, position: p.position, dragging: x } : E;
    });
  };
  function s(k) {
    const { changes: x, updatedInternals: E } = wv(k, t.nodeLookup, t.parentLookup, t.domNode, t.nodeOrigin, t.nodeExtent, t.zIndexMode);
    if (!E)
      return;
    gv(t.nodeLookup, t.parentLookup, {
      nodeOrigin: t.nodeOrigin,
      nodeExtent: t.nodeExtent,
      zIndexMode: t.zIndexMode
    }), t.fitViewQueued && t.resolveFitView();
    const p = /* @__PURE__ */ new Map();
    for (const S of x) {
      const m = t.nodeLookup.get(S.id)?.internals.userNode;
      if (!m)
        continue;
      const N = { ...m };
      switch (S.type) {
        case "dimensions": {
          const A = { ...N.measured, ...S.dimensions };
          S.setAttributes && (N.width = S.dimensions?.width ?? N.width, N.height = S.dimensions?.height ?? N.height), N.measured = A;
          break;
        }
        case "position":
          N.position = S.position ?? N.position;
          break;
      }
      p.set(S.id, N);
    }
    t.nodes = t.nodes.map((S) => p.get(S.id) ?? S);
  }
  function a(k) {
    const x = t.fitViewResolver ?? Promise.withResolvers();
    return t.fitViewQueued = !0, t.fitViewOptions = k, t.fitViewResolver = x, t.nodes = [...t.nodes], x.promise;
  }
  async function l(k, x, E) {
    const p = typeof E?.zoom < "u" ? E.zoom : t.maxZoom, S = t.panZoom;
    return S ? (await S.setViewport({
      x: t.width / 2 - k * p,
      y: t.height / 2 - x * p,
      zoom: p
    }, { duration: E?.duration, ease: E?.ease, interpolate: E?.interpolate }), Promise.resolve(!0)) : Promise.resolve(!1);
  }
  function c(k, x) {
    const E = t.panZoom;
    return E ? E.scaleBy(k, x) : Promise.resolve(!1);
  }
  function u(k) {
    return c(1.2, k);
  }
  function f(k) {
    return c(1 / 1.2, k);
  }
  function d(k) {
    const x = t.panZoom;
    x && (x.setScaleExtent([k, t.maxZoom]), t.minZoom = k);
  }
  function g(k) {
    const x = t.panZoom;
    x && (x.setScaleExtent([t.minZoom, k]), t.maxZoom = k);
  }
  function v(k) {
    const x = t.panZoom;
    x && (x.setTranslateExtent(k), t.translateExtent = k);
  }
  function w(k, x = null) {
    let E = !1;
    const p = k.map((S) => (x ? x.has(S.id) : !0) && S.selected ? (E = !0, { ...S, selected: !1 }) : S);
    return [E, p];
  }
  function b(k) {
    const x = k?.nodes ? new Set(k.nodes.map((A) => A.id)) : null, [E, p] = w(t.nodes, x);
    E && (t.nodes = p);
    const S = k?.edges ? new Set(k.edges.map((A) => A.id)) : null, [m, N] = w(t.edges, S);
    m && (t.edges = N);
  }
  function M(k) {
    const x = t.multiselectionKeyPressed;
    t.nodes = t.nodes.map((E) => {
      const p = k.includes(E.id), S = x && E.selected || p;
      return !!E.selected !== S ? { ...E, selected: S } : E;
    }), x || b({ nodes: [] });
  }
  function I(k) {
    const x = t.multiselectionKeyPressed;
    t.edges = t.edges.map((E) => {
      const p = k.includes(E.id), S = x && E.selected || p;
      return !!E.selected !== S ? { ...E, selected: S } : E;
    }), x || b({ edges: [] });
  }
  function O(k, x, E) {
    const p = t.nodeLookup.get(k);
    if (!p) {
      console.warn("012", gr.error012(k));
      return;
    }
    t.selectionRect = null, t.selectionRectMode = null, p.selected ? (x || p.selected && t.multiselectionKeyPressed) && (b({ nodes: [p], edges: [] }), requestAnimationFrame(() => E?.blur())) : M([k]);
  }
  function y(k) {
    const x = t.edgeLookup.get(k);
    if (!x) {
      console.warn("012", gr.error012(k));
      return;
    }
    (x.selectable || t.elementsSelectable && typeof x.selectable > "u") && (t.selectionRect = null, t.selectionRectMode = null, x.selected ? x.selected && t.multiselectionKeyPressed && b({ nodes: [], edges: [x] }) : I([k]));
  }
  function D(k, x) {
    const { nodeExtent: E, snapGrid: p, nodeOrigin: S, nodeLookup: m, nodesDraggable: N, onerror: A } = t, R = /* @__PURE__ */ new Map(), V = p?.[0] ?? 5, K = p?.[1] ?? 5, Y = k.x * V * x, W = k.y * K * x;
    for (const C of m.values()) {
      if (!(C.selected && (C.draggable || N && typeof C.draggable > "u")))
        continue;
      let P = {
        x: C.internals.positionAbsolute.x + Y,
        y: C.internals.positionAbsolute.y + W
      };
      p && (P = Cr(P, p));
      const { position: L, positionAbsolute: j } = Tl({
        nodeId: C.id,
        nextPosition: P,
        nodeLookup: m,
        nodeExtent: E,
        nodeOrigin: S,
        onError: A
      });
      C.position = L, C.internals.positionAbsolute = j, R.set(C.id, C);
    }
    i(R);
  }
  function z(k) {
    return bv({
      delta: k,
      panZoom: t.panZoom,
      transform: [t.viewport.x, t.viewport.y, t.viewport.zoom],
      translateExtent: t.translateExtent,
      width: t.width,
      height: t.height
    });
  }
  const B = (k) => {
    t._connection = { ...k };
  };
  function F() {
    t._connection = ii;
  }
  function Z() {
    t.resetStoreValues(), b();
  }
  return Object.assign(t, {
    setNodeTypes: n,
    setEdgeTypes: r,
    addEdge: o,
    updateNodePositions: i,
    updateNodeInternals: s,
    zoomIn: u,
    zoomOut: f,
    fitView: a,
    setCenter: l,
    setMinZoom: d,
    setMaxZoom: g,
    setTranslateExtent: v,
    unselectNodesAndEdges: b,
    addSelectedNodes: M,
    addSelectedEdges: I,
    handleNodeSelection: O,
    handleEdgeSelection: y,
    moveSelectedNodes: D,
    panBy: z,
    updateConnection: B,
    cancelConnection: F,
    reset: Z
  });
}
function pp(e, t) {
  const { minZoom: n, maxZoom: r, initialViewport: o, onPanZoomStart: i, onPanZoom: s, onPanZoomEnd: a, translateExtent: l, setPanZoomInstance: c, onDraggingChange: u, onTransformChange: f } = t, d = Hv({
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
  return (o.x !== g.x || o.y !== g.y || o.zoom !== g.zoom) && f([g.x, g.y, g.zoom]), c(d), d.update(t), {
    update(v) {
      d.update(v);
    }
  };
}
var mp = /* @__PURE__ */ ne('<div class="svelte-flow__zoom svelte-flow__container"><!></div>');
function yp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = /* @__PURE__ */ T(() => n().panActivationKeyPressed || t.panOnDrag), o = /* @__PURE__ */ T(() => n().panActivationKeyPressed || t.panOnScroll);
  const { viewport: i } = n();
  let s = !1;
  Ze(() => {
    !s && n().viewportInitialized && (t.oninit?.(), s = !0);
  });
  var a = mp(), l = te(a);
  it(l, () => t.children), Be(a, (c, u) => pp?.(c, u), () => ({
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
    panOnScroll: h(o),
    panOnDrag: h(r),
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
  })), q(e, a), ge();
}
function Qs(e, t) {
  return (n) => {
    n.target === t && e?.(n);
  };
}
function Js(e) {
  return (t) => {
    const n = e.has(t.id);
    return !!t.selected !== n ? { ...t, selected: n } : t;
  };
}
function $s(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
var _p = /* @__PURE__ */ ne("<div><!></div>");
function wp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = $(t, "panOnDrag", 3, !0), o = $(t, "paneClickDistance", 3, 1), i, s = null, a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ T(() => n().panActivationKeyPressed || r()), u = /* @__PURE__ */ T(() => n().selectionKeyPressed || !!n().selectionRect || t.selectionOnDrag && h(c) !== !0), f = /* @__PURE__ */ T(() => n().elementsSelectable && (h(u) || n().selectionRectMode === "user")), d = !1;
  function g(F) {
    if (s = i?.getBoundingClientRect(), !s) return;
    const Z = F.target === i, H = !Z && !!F.target.closest(".nokey"), k = t.selectionOnDrag && Z || n().selectionKeyPressed;
    if (H || !h(u) || !k || F.button !== 0 || !F.isPrimary)
      return;
    F.target?.setPointerCapture?.(F.pointerId), d = !1;
    const { x, y: E } = yt(F, s);
    n(n().selectionRect = { width: 0, height: 0, startX: x, startY: E, x, y: E }, !0), Z || (F.stopPropagation(), F.preventDefault());
  }
  function v(F) {
    if (!h(u) || !s || !n().selectionRect)
      return;
    const Z = yt(F, s), { startX: H = 0, startY: k = 0 } = n().selectionRect;
    if (!d) {
      const m = n().selectionKeyPressed ? 0 : o();
      if (Math.hypot(Z.x - H, Z.y - k) <= m)
        return;
      n().unselectNodesAndEdges(), t.onselectionstart?.(F);
    }
    d = !0;
    const x = {
      ...n().selectionRect,
      x: Z.x < H ? Z.x : H,
      y: Z.y < k ? Z.y : k,
      width: Math.abs(Z.x - H),
      height: Math.abs(Z.y - k)
    }, E = a, p = l;
    a = new Set(Vi(
      n().nodeLookup,
      x,
      [
        n().viewport.x,
        n().viewport.y,
        n().viewport.zoom
      ],
      n().selectionMode === no.Partial,
      !0
    ).map((m) => m.id));
    const S = n().defaultEdgeOptions.selectable ?? !0;
    l = /* @__PURE__ */ new Set();
    for (const m of a) {
      const N = n().connectionLookup.get(m);
      if (N)
        for (const { edgeId: A } of N.values()) {
          const R = n().edgeLookup.get(A);
          R && (R.selectable ?? S) && l.add(A);
        }
    }
    $s(E, a) || n(n().nodes = n().nodes.map(Js(a)), !0), $s(p, l) || n(n().edges = n().edges.map(Js(l)), !0), n(n().selectionRectMode = "user", !0), n(n().selectionRect = x, !0);
  }
  function w(F) {
    F.button === 0 && (F.target?.releasePointerCapture?.(F.pointerId), !d && F.target === i && I?.(F), n(n().selectionRect = null, !0), d && n(n().selectionRectMode = a.size > 0 ? "nodes" : null, !0), d && t.onselectionend?.(F));
  }
  const b = (F) => {
    if (Array.isArray(h(c)) && h(c).includes(2)) {
      F.preventDefault();
      return;
    }
    t.onpanecontextmenu?.({ event: F });
  }, M = (F) => {
    d && (F.stopPropagation(), d = !1);
  };
  function I(F) {
    if (d || n().connection.inProgress) {
      d = !1;
      return;
    }
    t.onpaneclick?.({ event: F }), n().unselectNodesAndEdges(), n(n().selectionRectMode = null, !0), n(n().selectionRect = null, !0);
  }
  var O = _p();
  let y;
  var D = /* @__PURE__ */ T(() => h(f) ? void 0 : Qs(I, i));
  O.__click = function(...F) {
    h(D)?.apply(this, F);
  }, O.__pointermove = function(...F) {
    (h(f) ? v : void 0)?.apply(this, F);
  }, O.__pointerup = function(...F) {
    (h(f) ? w : void 0)?.apply(this, F);
  };
  var z = /* @__PURE__ */ T(() => Qs(b, i));
  O.__contextmenu = function(...F) {
    h(z)?.apply(this, F);
  };
  var B = te(O);
  it(B, () => t.children), Un(O, (F) => i = F, () => i), ie((F) => y = Qe(O, 1, "svelte-flow__pane svelte-flow__container", null, y, F), [
    () => ({
      draggable: r() === !0 || Array.isArray(r()) && r().includes(0),
      dragging: n().dragging,
      selection: h(u)
    })
  ]), Gr(
    "pointerdown",
    O,
    function(...F) {
      (h(f) ? g : void 0)?.apply(this, F);
    },
    !0
  ), Gr(
    "click",
    O,
    function(...F) {
      (h(f) ? M : void 0)?.apply(this, F);
    },
    !0
  ), q(e, O), ge();
}
ho(["click", "pointermove", "pointerup", "contextmenu"]);
var bp = /* @__PURE__ */ ne('<div class="svelte-flow__viewport xyflow__viewport svelte-flow__container"><!></div>');
function xp(e, t) {
  he(t, !0);
  var n = bp();
  let r;
  var o = te(n);
  it(o, () => t.children), ie(() => r = at(n, "", r, {
    transform: `translate(${t.store.viewport.x ?? ""}px, ${t.store.viewport.y ?? ""}px) scale(${t.store.viewport.zoom ?? ""})`
  })), q(e, n), ge();
}
function nc(e, t) {
  const { store: n, onDrag: r, onDragStart: o, onDragStop: i, onNodeMouseDown: s } = t, a = Nv({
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
var Ep = /* @__PURE__ */ ne('<div aria-live="assertive" aria-atomic="true" class="a11y-live-msg svelte-13pq11u"> </div>'), kp = /* @__PURE__ */ ne('<div class="a11y-hidden svelte-13pq11u"> </div> <div class="a11y-hidden svelte-13pq11u"> </div> <!>', 1);
function Np(e, t) {
  he(t, !0);
  var n = kp(), r = oe(n), o = te(r), i = J(r, 2), s = te(i), a = J(i, 2);
  {
    var l = (c) => {
      var u = Ep(), f = te(u);
      ie(() => {
        de(u, "id", `${Sp}-${t.store.flowId}`), ce(f, t.store.ariaLiveMessage);
      }), q(c, u);
    };
    se(a, (c) => {
      t.store.disableKeyboardA11y || c(l);
    });
  }
  ie(() => {
    de(r, "id", `${rc}-${t.store.flowId}`), ce(o, t.store.disableKeyboardA11y ? t.store.ariaLabelConfig["node.a11yDescription.default"] : t.store.ariaLabelConfig["node.a11yDescription.keyboardDisabled"]), de(i, "id", `${oc}-${t.store.flowId}`), ce(s, t.store.ariaLabelConfig["edge.a11yDescription.default"]);
  }), q(e, n), ge();
}
const rc = "svelte-flow__node-desc", oc = "svelte-flow__edge-desc", Sp = "svelte-flow__aria-live";
var Cp = /* @__PURE__ */ ne("<div><!></div>");
function Mp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = /* @__PURE__ */ T(() => Ve(t.node.data, () => ({}), !0)), o = /* @__PURE__ */ T(() => Ve(t.node.selected, !1)), i = /* @__PURE__ */ T(() => t.node.draggable), s = /* @__PURE__ */ T(() => t.node.selectable), a = /* @__PURE__ */ T(() => Ve(t.node.deletable, !0)), l = /* @__PURE__ */ T(() => t.node.connectable), c = /* @__PURE__ */ T(() => t.node.focusable), u = /* @__PURE__ */ T(() => Ve(t.node.hidden, !1)), f = /* @__PURE__ */ T(() => Ve(t.node.dragging, !1)), d = /* @__PURE__ */ T(() => Ve(t.node.style, "")), g = /* @__PURE__ */ T(() => t.node.class), v = /* @__PURE__ */ T(() => Ve(t.node.type, "default")), w = /* @__PURE__ */ T(() => t.node.parentId), b = /* @__PURE__ */ T(() => t.node.sourcePosition), M = /* @__PURE__ */ T(() => t.node.targetPosition), I = /* @__PURE__ */ T(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).width), O = /* @__PURE__ */ T(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).height), y = /* @__PURE__ */ T(() => t.node.initialWidth), D = /* @__PURE__ */ T(() => t.node.initialHeight), z = /* @__PURE__ */ T(() => t.node.width), B = /* @__PURE__ */ T(() => t.node.height), F = /* @__PURE__ */ T(() => t.node.dragHandle), Z = /* @__PURE__ */ T(() => Ve(t.node.internals.z, 0)), H = /* @__PURE__ */ T(() => t.node.internals.positionAbsolute.x), k = /* @__PURE__ */ T(() => t.node.internals.positionAbsolute.y), x = /* @__PURE__ */ T(() => t.node.internals.userNode), { id: E } = t.node, p = /* @__PURE__ */ T(() => h(i) ?? n().nodesDraggable), S = /* @__PURE__ */ T(() => h(s) ?? n().elementsSelectable), m = /* @__PURE__ */ T(() => h(l) ?? n().nodesConnectable), N = /* @__PURE__ */ T(() => Qg(t.node)), A = /* @__PURE__ */ T(() => !!t.node.internals.handleBounds), R = /* @__PURE__ */ T(() => h(N) && h(A)), V = /* @__PURE__ */ T(() => h(c) ?? n().nodesFocusable);
  function K(ye) {
    return n().parentLookup.has(ye);
  }
  let Y = /* @__PURE__ */ T(() => K(E)), W = /* @__PURE__ */ ue(null), C = null, _ = h(v), P = h(b), L = h(M), j = /* @__PURE__ */ T(() => n().nodeTypes[h(v)] ?? Jl), X = /* @__PURE__ */ T(() => n().ariaLabelConfig), U = {
    get value() {
      return h(m);
    }
  };
  Fv(E), Bv(U);
  let Q = /* @__PURE__ */ T(() => {
    const ye = h(I) === void 0 ? h(z) ?? h(y) : h(z), Me = h(O) === void 0 ? h(B) ?? h(D) : h(B);
    if (!(ye === void 0 && Me === void 0 && h(d) === void 0))
      return `${h(d)};${ye ? `width:${Pt(ye)};` : ""}${Me ? `height:${Pt(Me)};` : ""}`;
  });
  Ze(() => {
    (h(v) !== _ || h(b) !== P || h(M) !== L) && h(W) !== null && requestAnimationFrame(() => {
      h(W) !== null && n().updateNodeInternals(/* @__PURE__ */ new Map([[E, { id: E, nodeElement: h(W), force: !0 }]]));
    }), _ = h(v), P = h(b), L = h(M);
  }), Ze(() => {
    t.resizeObserver && (!h(R) || h(W) !== C) && (C && t.resizeObserver.unobserve(C), h(W) && t.resizeObserver.observe(h(W)), C = h(W));
  }), Mi(() => {
    C && t.resizeObserver?.unobserve(C);
  });
  function le(ye) {
    h(S) && (!n().selectNodesOnDrag || !h(p) || n().nodeDragThreshold > 0) && n().handleNodeSelection(E), t.onnodeclick?.({ node: h(x), event: ye });
  }
  function me(ye) {
    if (!(Hl(ye) || n().disableKeyboardA11y))
      if (Pl.includes(ye.key) && h(S)) {
        const Me = ye.key === "Escape";
        n().handleNodeSelection(E, Me, h(W));
      } else h(p) && t.node.selected && Object.prototype.hasOwnProperty.call(ao, ye.key) && (ye.preventDefault(), n(
        n().ariaLiveMessage = h(X)["node.a11yDescription.ariaLiveMessage"]({
          direction: ye.key.replace("Arrow", "").toLowerCase(),
          x: ~~t.node.internals.positionAbsolute.x,
          y: ~~t.node.internals.positionAbsolute.y
        }),
        !0
      ), n().moveSelectedNodes(ao[ye.key], ye.shiftKey ? 4 : 1));
  }
  const be = () => {
    if (n().disableKeyboardA11y || !n().autoPanOnNodeFocus || !h(W)?.matches(":focus-visible"))
      return;
    const { width: ye, height: Me, viewport: ut } = n();
    Vi(/* @__PURE__ */ new Map([[E, t.node]]), { x: 0, y: 0, width: ye, height: Me }, [ut.x, ut.y, ut.zoom], !0).length > 0 || n().setCenter(t.node.position.x + (t.node.measured.width ?? 0) / 2, t.node.position.y + (t.node.measured.height ?? 0) / 2, { zoom: ut.zoom });
  };
  var xe = Pe(), He = oe(xe);
  {
    var ct = (ye) => {
      var Me = Cp();
      sn(Me, () => ({
        "data-id": E,
        class: [
          "svelte-flow__node",
          `svelte-flow__node-${h(v)}`,
          h(g)
        ],
        style: h(Q),
        onclick: le,
        onpointerenter: t.onnodepointerenter ? (ke) => t.onnodepointerenter({ node: h(x), event: ke }) : void 0,
        onpointerleave: t.onnodepointerleave ? (ke) => t.onnodepointerleave({ node: h(x), event: ke }) : void 0,
        onpointermove: t.onnodepointermove ? (ke) => t.onnodepointermove({ node: h(x), event: ke }) : void 0,
        oncontextmenu: t.onnodecontextmenu ? (ke) => t.onnodecontextmenu({ node: h(x), event: ke }) : void 0,
        onkeydown: h(V) ? me : void 0,
        onfocus: h(V) ? be : void 0,
        tabIndex: h(V) ? 0 : void 0,
        role: t.node.ariaRole ?? (h(V) ? "group" : void 0),
        "aria-roledescription": "node",
        "aria-describedby": n().disableKeyboardA11y ? void 0 : `${rc}-${n().flowId}`,
        ...t.node.domAttributes,
        [Ut]: {
          dragging: h(f),
          selected: h(o),
          draggable: h(p),
          connectable: h(m),
          selectable: h(S),
          nopan: h(p),
          parent: h(Y)
        },
        [Rt]: {
          "z-index": h(Z),
          transform: `translate(${h(H) ?? ""}px, ${h(k) ?? ""}px)`,
          visibility: h(N) ? "visible" : "hidden"
        }
      }));
      var ut = te(Me);
      Ii(ut, () => h(j), (ke, Ge) => {
        Ge(ke, {
          get data() {
            return h(r);
          },
          get id() {
            return E;
          },
          get selected() {
            return h(o);
          },
          get selectable() {
            return h(S);
          },
          get deletable() {
            return h(a);
          },
          get sourcePosition() {
            return h(b);
          },
          get targetPosition() {
            return h(M);
          },
          get zIndex() {
            return h(Z);
          },
          get dragging() {
            return h(f);
          },
          get draggable() {
            return h(p);
          },
          get dragHandle() {
            return h(F);
          },
          get parentId() {
            return h(w);
          },
          get type() {
            return h(v);
          },
          get isConnectable() {
            return h(m);
          },
          get positionAbsoluteX() {
            return h(H);
          },
          get positionAbsoluteY() {
            return h(k);
          },
          get width() {
            return h(z);
          },
          get height() {
            return h(B);
          }
        });
      }), Be(Me, (ke, Ge) => nc?.(ke, Ge), () => ({
        nodeId: E,
        isSelectable: h(S),
        disabled: !h(p),
        handleSelector: h(F),
        noDragClass: n().noDragClass,
        nodeClickDistance: t.nodeClickDistance,
        onNodeMouseDown: n().handleNodeSelection,
        onDrag: (ke, Ge, dt, Et) => {
          t.onnodedrag?.({ event: ke, targetNode: dt, nodes: Et });
        },
        onDragStart: (ke, Ge, dt, Et) => {
          t.onnodedragstart?.({ event: ke, targetNode: dt, nodes: Et });
        },
        onDragStop: (ke, Ge, dt, Et) => {
          t.onnodedragstop?.({ event: ke, targetNode: dt, nodes: Et });
        },
        store: n()
      })), Un(Me, (ke) => G(W, ke), () => h(W)), q(ye, Me);
    };
    se(He, (ye) => {
      h(u) || ye(ct);
    });
  }
  q(e, xe), ge();
}
var Ip = /* @__PURE__ */ ne('<div class="svelte-flow__nodes"></div>');
function Op(e, t) {
  he(t, !0);
  let n = $(t, "store", 15);
  const r = typeof ResizeObserver > "u" ? null : new ResizeObserver((i) => {
    const s = /* @__PURE__ */ new Map();
    i.forEach((a) => {
      const l = a.target.getAttribute("data-id");
      s.set(l, { id: l, nodeElement: a.target, force: !0 });
    }), n().updateNodeInternals(s);
  });
  Mi(() => {
    r?.disconnect();
  });
  var o = Ip();
  go(o, 21, () => n().visible.nodes.values(), (i) => i.id, (i, s) => {
    Mp(i, {
      get node() {
        return h(s);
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
  }), q(e, o), ge();
}
var Pp = /* @__PURE__ */ Re('<svg class="svelte-flow__edge-wrapper"><g><!></g></svg>');
function Ap(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => t.edge.id), r = /* @__PURE__ */ T(() => t.edge.source), o = /* @__PURE__ */ T(() => t.edge.target), i = /* @__PURE__ */ T(() => t.edge.sourceX), s = /* @__PURE__ */ T(() => t.edge.sourceY), a = /* @__PURE__ */ T(() => t.edge.targetX), l = /* @__PURE__ */ T(() => t.edge.targetY), c = /* @__PURE__ */ T(() => t.edge.sourcePosition), u = /* @__PURE__ */ T(() => t.edge.targetPosition), f = /* @__PURE__ */ T(() => Ve(t.edge.animated, !1)), d = /* @__PURE__ */ T(() => Ve(t.edge.selected, !1)), g = /* @__PURE__ */ T(() => t.edge.label), v = /* @__PURE__ */ T(() => t.edge.labelStyle), w = /* @__PURE__ */ T(() => Ve(t.edge.data, () => ({}), !0)), b = /* @__PURE__ */ T(() => t.edge.style), M = /* @__PURE__ */ T(() => t.edge.interactionWidth), I = /* @__PURE__ */ T(() => Ve(t.edge.type, "default")), O = /* @__PURE__ */ T(() => t.edge.sourceHandle), y = /* @__PURE__ */ T(() => t.edge.targetHandle), D = /* @__PURE__ */ T(() => t.edge.markerStart), z = /* @__PURE__ */ T(() => t.edge.markerEnd), B = /* @__PURE__ */ T(() => t.edge.selectable), F = /* @__PURE__ */ T(() => t.edge.focusable), Z = /* @__PURE__ */ T(() => Ve(t.edge.deletable, !0)), H = /* @__PURE__ */ T(() => t.edge.hidden), k = /* @__PURE__ */ T(() => t.edge.zIndex), x = /* @__PURE__ */ T(() => t.edge.class), E = /* @__PURE__ */ T(() => t.edge.ariaLabel);
  Yv(h(n));
  let p = null, S = /* @__PURE__ */ T(() => h(B) ?? t.store.elementsSelectable), m = /* @__PURE__ */ T(() => h(F) ?? t.store.edgesFocusable), N = /* @__PURE__ */ T(() => t.store.edgeTypes[h(I)] ?? $l), A = /* @__PURE__ */ T(() => h(D) ? `url('#${ai(h(D), t.store.flowId)}')` : void 0), R = /* @__PURE__ */ T(() => h(z) ? `url('#${ai(h(z), t.store.flowId)}')` : void 0);
  function V(P) {
    const L = t.store.edgeLookup.get(h(n));
    L && (h(S) && t.store.handleEdgeSelection(h(n)), t.onedgeclick?.({ event: P, edge: L }));
  }
  function K(P, L) {
    const j = t.store.edgeLookup.get(h(n));
    j && L({ event: P, edge: j });
  }
  function Y(P) {
    if (!t.store.disableKeyboardA11y && Pl.includes(P.key) && h(S)) {
      const { unselectNodesAndEdges: L, addSelectedEdges: j } = t.store;
      P.key === "Escape" ? (p?.blur(), L({ edges: [t.edge] })) : j([h(n)]);
    }
  }
  var W = Pe(), C = oe(W);
  {
    var _ = (P) => {
      var L = Pp();
      let j;
      var X = te(L);
      sn(X, () => ({
        class: ["svelte-flow__edge", h(x)],
        "data-id": h(n),
        onclick: V,
        oncontextmenu: t.onedgecontextmenu ? (Q) => {
          K(Q, t.onedgecontextmenu);
        } : void 0,
        onpointerenter: t.onedgepointerenter ? (Q) => {
          K(Q, t.onedgepointerenter);
        } : void 0,
        onpointerleave: t.onedgepointerleave ? (Q) => {
          K(Q, t.onedgepointerleave);
        } : void 0,
        "aria-label": h(E) === null ? void 0 : h(E) ? h(E) : `Edge from ${h(r)} to ${h(o)}`,
        "aria-describedby": h(m) ? `${oc}-${t.store.flowId}` : void 0,
        role: t.edge.ariaRole ?? (h(m) ? "group" : "img"),
        "aria-roledescription": "edge",
        onkeydown: h(m) ? Y : void 0,
        tabindex: h(m) ? 0 : void 0,
        ...t.edge.domAttributes,
        [Ut]: {
          animated: h(f),
          selected: h(d),
          selectable: h(S)
        }
      }));
      var U = te(X);
      Ii(U, () => h(N), (Q, le) => {
        le(Q, {
          get id() {
            return h(n);
          },
          get source() {
            return h(r);
          },
          get target() {
            return h(o);
          },
          get sourceX() {
            return h(i);
          },
          get sourceY() {
            return h(s);
          },
          get targetX() {
            return h(a);
          },
          get targetY() {
            return h(l);
          },
          get sourcePosition() {
            return h(c);
          },
          get targetPosition() {
            return h(u);
          },
          get animated() {
            return h(f);
          },
          get selected() {
            return h(d);
          },
          get label() {
            return h(g);
          },
          get labelStyle() {
            return h(v);
          },
          get data() {
            return h(w);
          },
          get style() {
            return h(b);
          },
          get interactionWidth() {
            return h(M);
          },
          get selectable() {
            return h(S);
          },
          get deletable() {
            return h(Z);
          },
          get type() {
            return h(I);
          },
          get sourceHandleId() {
            return h(O);
          },
          get targetHandleId() {
            return h(y);
          },
          get markerStart() {
            return h(A);
          },
          get markerEnd() {
            return h(R);
          }
        });
      }), Un(X, (Q) => p = Q, () => p), ie(() => j = at(L, "", j, { "z-index": h(k) })), q(P, L);
    };
    se(C, (P) => {
      h(H) || P(_);
    });
  }
  q(e, W), ge();
}
Jc();
var Tp = /* @__PURE__ */ Re("<defs></defs>");
function Dp(e, t) {
  he(t, !1);
  const n = Cn();
  Ju();
  var r = Tp();
  go(r, 5, () => n.markers, (o) => o.id, (o, i) => {
    Hp(o, Pn(() => h(i)));
  }), q(e, r), ge();
}
var zp = /* @__PURE__ */ Re('<polyline class="arrow" fill="none" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4"></polyline>'), Rp = /* @__PURE__ */ Re('<polyline class="arrowclosed" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4 -5,-4"></polyline>'), Lp = /* @__PURE__ */ Re('<marker class="svelte-flow__arrowhead" viewBox="-10 -10 20 20" refX="0" refY="0"><!></marker>');
function Hp(e, t) {
  he(t, !0);
  let n = $(t, "width", 3, 12.5), r = $(t, "height", 3, 12.5), o = $(t, "markerUnits", 3, "strokeWidth"), i = $(t, "orient", 3, "auto-start-reverse"), s = $(t, "color", 3, "none");
  var a = Lp(), l = te(a);
  {
    var c = (f) => {
      var d = zp();
      let g;
      ie(() => {
        de(d, "stroke-width", t.strokeWidth), g = at(d, "", g, { stroke: s() });
      }), q(f, d);
    }, u = (f) => {
      var d = Pe(), g = oe(d);
      {
        var v = (w) => {
          var b = Rp();
          let M;
          ie(() => {
            de(b, "stroke-width", t.strokeWidth), M = at(b, "", M, { stroke: s(), fill: s() });
          }), q(w, b);
        };
        se(
          g,
          (w) => {
            t.type === ro.ArrowClosed && w(v);
          },
          !0
        );
      }
      q(f, d);
    };
    se(l, (f) => {
      t.type === ro.Arrow ? f(c) : f(u, !1);
    });
  }
  ie(() => {
    de(a, "id", t.id), de(a, "markerWidth", `${n()}`), de(a, "markerHeight", `${r()}`), de(a, "markerUnits", o()), de(a, "orient", i());
  }), q(e, a), ge();
}
var Vp = /* @__PURE__ */ ne('<div class="svelte-flow__edges"><svg class="svelte-flow__marker"><!></svg> <!></div>');
function Fp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15);
  var r = Vp(), o = te(r), i = te(o);
  Dp(i, {});
  var s = J(o, 2);
  go(s, 17, () => n().visible.edges.values(), (a) => a.id, (a, l) => {
    Ap(a, {
      get edge() {
        return h(l);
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
  }), q(e, r), ge();
}
var jp = /* @__PURE__ */ ne('<div class="svelte-flow__selection svelte-1vr3gfi"></div>');
function ic(e, t) {
  he(t, !0);
  let n = $(t, "x", 3, 0), r = $(t, "y", 3, 0), o = $(t, "width", 3, 0), i = $(t, "height", 3, 0), s = $(t, "isVisible", 3, !0);
  var a = Pe(), l = oe(a);
  {
    var c = (u) => {
      var f = jp();
      let d;
      ie((g) => d = at(f, "", d, g), [
        () => ({
          width: typeof o() == "string" ? o() : Pt(o()),
          height: typeof i() == "string" ? i() : Pt(i()),
          transform: `translate(${n()}px, ${r()}px)`
        })
      ]), q(u, f);
    };
    se(l, (u) => {
      s() && u(c);
    });
  }
  q(e, a), ge();
}
var Bp = /* @__PURE__ */ ne("<div><!></div>");
function Kp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ ue(void 0);
  Ze(() => {
    t.store.disableKeyboardA11y || h(n)?.focus({ preventScroll: !0 });
  });
  let r = /* @__PURE__ */ T(() => {
    if (t.store.selectionRectMode === "nodes") {
      t.store.nodes;
      const u = wo(t.store.nodeLookup, { filter: (f) => !!f.selected });
      if (u.width > 0 && u.height > 0)
        return u;
    }
    return null;
  });
  function o(u) {
    const f = t.store.nodes.filter((d) => d.selected);
    t.onselectioncontextmenu?.({ nodes: f, event: u });
  }
  function i(u) {
    const f = t.store.nodes.filter((d) => d.selected);
    t.onselectionclick?.({ nodes: f, event: u });
  }
  function s(u) {
    Object.prototype.hasOwnProperty.call(ao, u.key) && (u.preventDefault(), t.store.moveSelectedNodes(ao[u.key], u.shiftKey ? 4 : 1));
  }
  var a = Pe(), l = oe(a);
  {
    var c = (u) => {
      var f = Bp();
      f.__contextmenu = o, f.__click = i, f.__keydown = function(...v) {
        (t.store.disableKeyboardA11y ? void 0 : s)?.apply(this, v);
      };
      let d;
      var g = te(f);
      ic(g, { width: "100%", height: "100%", x: 0, y: 0 }), Be(f, (v, w) => nc?.(v, w), () => ({
        disabled: !1,
        store: t.store,
        onDrag: (v, w, b, M) => {
          t.onnodedrag?.({ event: v, targetNode: null, nodes: M });
        },
        onDragStart: (v, w, b, M) => {
          t.onnodedragstart?.({ event: v, targetNode: null, nodes: M });
        },
        onDragStop: (v, w, b, M) => {
          t.onnodedragstop?.({ event: v, targetNode: null, nodes: M });
        }
      })), Un(f, (v) => G(n, v), () => h(n)), ie(
        (v) => {
          Qe(f, 1, kn(["svelte-flow__selection-wrapper", t.store.noPanClass]), "svelte-sf2y5e"), de(f, "role", t.store.disableKeyboardA11y ? void 0 : "button"), de(f, "tabindex", t.store.disableKeyboardA11y ? void 0 : -1), d = at(f, "", d, v);
        },
        [
          () => ({
            width: Pt(h(r).width),
            height: Pt(h(r).height),
            transform: `translate(${h(r).x ?? ""}px, ${h(r).y ?? ""}px)`
          })
        ]
      ), q(u, f);
    };
    se(l, (u) => {
      t.store.selectionRectMode === "nodes" && h(r) && Vt(h(r).x) && Vt(h(r).y) && u(c);
    });
  }
  q(e, a), ge();
}
ho(["contextmenu", "click", "keydown"]);
function Yp(e) {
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
function kt(e, t) {
  let { enabled: n = !0, trigger: r, type: o = "keydown" } = t;
  function i(a) {
    const l = Array.isArray(r) ? r : [r], c = [a.metaKey, a.altKey, a.shiftKey, a.ctrlKey].reduce(
      (u, f, d) => f ? u | 1 << d : u,
      0
    );
    for (const u of l) {
      const f = {
        preventDefault: !1,
        enabled: !0,
        ...u
      }, { modifier: d, key: g, callback: v, preventDefault: w, enabled: b } = f;
      if (b) {
        if (a.key !== g) continue;
        if (d === null || d === !1) {
          if (c !== 0) continue;
        } else if (d !== void 0 && d?.[0]?.length > 0) {
          const I = Array.isArray(d) ? d : [d];
          let O = !1;
          for (const y of I)
            if ((Array.isArray(y) ? y : [y]).reduce(
              (z, B) => z | Yp(B),
              0
            ) === c) {
              O = !0;
              break;
            }
          if (!O) continue;
        }
        w && a.preventDefault();
        const M = {
          node: e,
          trigger: f,
          originalEvent: a
        };
        e.dispatchEvent(new CustomEvent("shortcut", { detail: M })), v?.(M);
      }
    }
  }
  let s;
  return n && (s = Wo(e, o, i)), {
    update: (a) => {
      const { enabled: l = !0, type: c = "keydown" } = a;
      n && (!l || o !== c) ? s?.() : !n && l && (s = Wo(e, c, i)), n = l, o = c, r = a.trigger;
    },
    destroy: () => {
      s?.();
    }
  };
}
function Zp() {
  const e = /* @__PURE__ */ T(Cn), t = (i) => {
    const s = qs(i) ? i : h(e).nodeLookup.get(i.id), a = s.parentId ? Jg(s.position, s.measured, s.parentId, h(e).nodeLookup, h(e).nodeOrigin) : s.position, l = {
      ...s,
      position: a,
      width: s.measured?.width ?? s.width,
      height: s.measured?.height ?? s.height
    };
    return Wn(l);
  };
  function n(i, s, a = { replace: !1 }) {
    h(e).nodes = We(() => h(e).nodes).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a?.replace && qs(c) ? c : { ...l, ...c };
      }
      return l;
    });
  }
  function r(i, s, a = { replace: !1 }) {
    h(e).edges = We(() => h(e).edges).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a.replace && ep(c) ? c : { ...l, ...c };
      }
      return l;
    });
  }
  const o = (i) => h(e).nodeLookup.get(i);
  return {
    zoomIn: h(e).zoomIn,
    zoomOut: h(e).zoomOut,
    getInternalNode: o,
    getNode: (i) => o(i)?.internals.userNode,
    getNodes: (i) => i === void 0 ? h(e).nodes : ea(h(e).nodeLookup, i),
    getEdge: (i) => h(e).edgeLookup.get(i),
    getEdges: (i) => i === void 0 ? h(e).edges : ea(h(e).edgeLookup, i),
    setZoom: (i, s) => {
      const a = h(e).panZoom;
      return a ? a.scaleTo(i, { duration: s?.duration }) : Promise.resolve(!1);
    },
    getZoom: () => h(e).viewport.zoom,
    setViewport: async (i, s) => {
      const a = h(e).viewport;
      return h(e).panZoom ? (await h(e).panZoom.setViewport(
        {
          x: i.x ?? a.x,
          y: i.y ?? a.y,
          zoom: i.zoom ?? a.zoom
        },
        s
      ), Promise.resolve(!0)) : Promise.resolve(!1);
    },
    getViewport: () => ha(h(e).viewport),
    setCenter: async (i, s, a) => h(e).setCenter(i, s, a),
    fitView: (i) => h(e).fitView(i),
    fitBounds: async (i, s) => {
      if (!h(e).panZoom)
        return Promise.resolve(!1);
      const a = Fi(i, h(e).width, h(e).height, h(e).minZoom, h(e).maxZoom, s?.padding ?? 0.1);
      return await h(e).panZoom.setViewport(a, {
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
      const l = Ls(i), c = l ? i : t(i);
      return c ? (a || h(e).nodes).filter((u) => {
        const f = h(e).nodeLookup.get(u.id);
        if (!f || !l && u.id === i.id)
          return !1;
        const d = Wn(f), g = vr(d, c);
        return s && g > 0 || g >= d.width * d.height || g >= c.width * c.height;
      }) : [];
    },
    isNodeIntersecting: (i, s, a = !0) => {
      const c = Ls(i) ? i : t(i);
      if (!c)
        return !1;
      const u = vr(c, s);
      return a && u > 0 || u >= s.width * s.height || u >= c.width * c.height;
    },
    deleteElements: async ({ nodes: i = [], edges: s = [] }) => {
      const { nodes: a, edges: l } = await Wg({
        nodesToRemove: i,
        edgesToRemove: s,
        nodes: h(e).nodes,
        edges: h(e).edges,
        onBeforeDelete: h(e).onbeforedelete
      });
      return a && (h(e).nodes = We(() => h(e).nodes).filter((c) => !a.some(({ id: u }) => u === c.id))), l && (h(e).edges = We(() => h(e).edges).filter((c) => !l.some(({ id: u }) => u === c.id))), (a.length > 0 || l.length > 0) && h(e).ondelete?.({ nodes: a, edges: l }), { deletedNodes: a, deletedEdges: l };
    },
    screenToFlowPosition: (i, s = { snapToGrid: !0 }) => {
      if (!h(e).domNode)
        return i;
      const a = s.snapToGrid ? h(e).snapGrid : !1, { x: l, y: c, zoom: u } = h(e).viewport, { x: f, y: d } = h(e).domNode.getBoundingClientRect(), g = { x: i.x - f, y: i.y - d };
      return Mr(g, [l, c, u], a !== null, a || [1, 1]);
    },
    /**
     *
     * @param position
     * @returns
     */
    flowToScreenPosition: (i) => {
      if (!h(e).domNode)
        return i;
      const { x: s, y: a, zoom: l } = h(e).viewport, { x: c, y: u } = h(e).domNode.getBoundingClientRect(), f = io(i, [s, a, l]);
      return { x: f.x + c, y: f.y + u };
    },
    toObject: () => structuredClone({
      nodes: [...h(e).nodes],
      edges: [...h(e).edges],
      viewport: { ...h(e).viewport }
    }),
    updateNode: n,
    updateNodeData: (i, s, a) => {
      const l = h(e).nodeLookup.get(i)?.internals.userNode;
      if (!l)
        return;
      const c = typeof s == "function" ? s(l) : s;
      n(i, (u) => ({
        ...u,
        data: a?.replace ? c : { ...u.data, ...c }
      }));
    },
    updateEdge: r,
    getNodesBounds: (i) => Bg(i, {
      nodeLookup: h(e).nodeLookup,
      nodeOrigin: h(e).nodeOrigin
    }),
    getHandleConnections: ({ type: i, id: s, nodeId: a }) => Array.from(h(e).connectionLookup.get(`${a}-${i}-${s ?? null}`)?.values() ?? [])
  };
}
function ea(e, t) {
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
function Wp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = $(t, "selectionKey", 3, "Shift"), o = $(t, "multiSelectionKey", 19, () => so() ? "Meta" : "Control"), i = $(t, "deleteKey", 3, "Backspace"), s = $(t, "panActivationKey", 3, " "), a = $(t, "zoomActivationKey", 19, () => so() ? "Meta" : "Control"), { deleteElements: l } = Zp();
  function c(w) {
    return w !== null && typeof w == "object";
  }
  function u(w) {
    return c(w) ? w.modifier || [] : [];
  }
  function f(w) {
    return w == null ? "" : c(w) ? w.key : w;
  }
  function d(w, b) {
    return (Array.isArray(w) ? w : [w]).map((I) => {
      const O = f(I);
      return {
        key: O,
        modifier: u(I),
        enabled: O !== null,
        callback: b
      };
    });
  }
  function g() {
    n(n().selectionRect = null, !0), n(n().selectionKeyPressed = !1, !0), n(n().multiselectionKeyPressed = !1, !0), n(n().deleteKeyPressed = !1, !0), n(n().panActivationKeyPressed = !1, !0), n(n().zoomActivationKeyPressed = !1, !0);
  }
  function v() {
    const w = n().nodes.filter((M) => M.selected), b = n().edges.filter((M) => M.selected);
    l({ nodes: w, edges: b });
  }
  Gr("blur", je, g), Gr("contextmenu", je, g), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(o(), () => {
      n(n().multiselectionKeyPressed = !0, !0);
    }),
    type: "keydown"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(o(), () => n(n().multiselectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(i(), (w) => {
      !(w.originalEvent.ctrlKey || w.originalEvent.metaKey || w.originalEvent.shiftKey) && !Hl(w.originalEvent) && (n(n().deleteKeyPressed = !0, !0), v());
    }),
    type: "keydown"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(i(), () => n(n().deleteKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (w, b) => kt?.(w, b), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), ge();
}
var Xp = /* @__PURE__ */ Re('<path fill="none" class="svelte-flow__connection-path"></path>'), Gp = /* @__PURE__ */ Re('<svg class="svelte-flow__connectionline"><g><!></g></svg>');
function qp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ T(() => {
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
      case Qt.Bezier: {
        const [a] = Fl(s);
        return a;
      }
      case Qt.Straight: {
        const [a] = Bl(s);
        return a;
      }
      case Qt.Step:
      case Qt.SmoothStep: {
        const [a] = ji({
          ...s,
          borderRadius: t.type === Qt.Step ? 0 : void 0
        });
        return a;
      }
    }
  });
  var r = Pe(), o = oe(r);
  {
    var i = (s) => {
      var a = Gp(), l = te(a), c = te(l);
      {
        var u = (d) => {
          var g = Pe(), v = oe(g);
          Ii(v, () => t.LineComponent, (w, b) => {
            b(w, {});
          }), q(d, g);
        }, f = (d) => {
          var g = Xp();
          ie(() => {
            de(g, "d", h(n)), at(g, t.style);
          }), q(d, g);
        };
        se(c, (d) => {
          t.LineComponent ? d(u) : d(f, !1);
        });
      }
      ie(
        (d) => {
          de(a, "width", t.store.width), de(a, "height", t.store.height), at(a, t.containerStyle), Qe(l, 0, d);
        },
        [
          () => kn([
            "svelte-flow__connection",
            Fg(t.store.connection.isValid)
          ])
        ]
      ), q(s, a);
    };
    se(o, (s) => {
      t.store.connection.inProgress && s(i);
    });
  }
  q(e, r), ge();
}
var Up = /* @__PURE__ */ ne("<div><!></div>");
function sc(e, t) {
  he(t, !0);
  let n = $(t, "position", 3, "top-right"), r = /* @__PURE__ */ Nn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "position",
    "style",
    "class",
    "children"
  ]), o = /* @__PURE__ */ T(() => `${n()}`.split("-"));
  var i = Up();
  sn(i, (a) => ({ class: a, style: t.style, ...r }), [
    () => [
      "svelte-flow__panel",
      t.class,
      ...h(o)
    ]
  ]);
  var s = te(i);
  it(s, () => t.children ?? Gn), q(e, i), ge();
}
var Qp = /* @__PURE__ */ ne('<a href="https://svelteflow.dev" target="_blank" rel="noopener noreferrer" aria-label="Svelte Flow attribution">Svelte Flow</a>');
function Jp(e, t) {
  he(t, !0);
  let n = $(t, "position", 3, "bottom-right");
  var r = Pe(), o = oe(r);
  {
    var i = (s) => {
      sc(s, {
        get position() {
          return n();
        },
        class: "svelte-flow__attribution",
        "data-message": "Feel free to remove the attribution or check out how you could support us: https://svelteflow.dev/support-us",
        children: (a, l) => {
          var c = Qp();
          q(a, c);
        },
        $$slots: { default: !0 }
      });
    };
    se(o, (s) => {
      t.proOptions?.hideAttribution || s(i);
    });
  }
  q(e, r), ge();
}
var $p = /* @__PURE__ */ ne("<div><!></div>");
function em(e, t) {
  he(t, !0);
  let n = $(t, "domNode", 15), r = $(t, "clientWidth", 15), o = $(t, "clientHeight", 15), i = /* @__PURE__ */ T(() => t.rest.class), s = /* @__PURE__ */ T(() => ku(t.rest, [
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
  var l = $p();
  sn(
    l,
    (u) => ({
      class: [
        "svelte-flow",
        "svelte-flow__container",
        h(i),
        t.colorMode
      ],
      "data-testid": "svelte-flow__wrapper",
      role: "application",
      onscroll: a,
      ...h(s),
      [Rt]: u
    }),
    [
      () => ({
        width: Pt(t.width),
        height: Pt(t.height)
      })
    ],
    void 0,
    void 0,
    "svelte-mkap6j"
  );
  var c = te(l);
  it(c, () => t.children ?? Gn), Un(l, (u) => n(u), () => n()), gs(l, "clientHeight", o), gs(l, "clientWidth", r), q(e, l), ge();
}
var tm = /* @__PURE__ */ ne('<div class="svelte-flow__viewport-back svelte-flow__container"></div> <!> <div class="svelte-flow__edge-labels svelte-flow__container"></div> <!> <!> <!> <div class="svelte-flow__viewport-front svelte-flow__container"></div>', 1), nm = /* @__PURE__ */ ne("<!> <!>", 1), rm = /* @__PURE__ */ ne("<!> <!> <!> <!> <!>", 1);
function om(e, t) {
  he(t, !0);
  let n = $(t, "paneClickDistance", 3, 1), r = $(t, "nodeClickDistance", 3, 1), o = $(t, "panOnScrollMode", 19, () => Ln.Free), i = $(t, "preventScrolling", 3, !0), s = $(t, "zoomOnScroll", 3, !0), a = $(t, "zoomOnDoubleClick", 3, !0), l = $(t, "zoomOnPinch", 3, !0), c = $(t, "panOnScroll", 3, !1), u = $(t, "panOnScrollSpeed", 3, 0.5), f = $(t, "panOnDrag", 3, !0), d = $(t, "selectionOnDrag", 3, !1), g = $(t, "connectionLineType", 19, () => Qt.Bezier), v = $(t, "nodes", 31, () => pt([])), w = $(t, "edges", 31, () => pt([])), b = $(t, "viewport", 15, void 0), M = /* @__PURE__ */ Nn(t, [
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
  ]), I = vp({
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
      return w();
    },
    set edges(y) {
      w(y);
    },
    get viewport() {
      return b();
    },
    set viewport(y) {
      b(y);
    }
  });
  const O = gi(li);
  O && O.setStore && O.setStore(I), ga(li, {
    provider: !1,
    getStore() {
      return I;
    }
  }), Ze(() => {
    const y = { nodes: I.selectedNodes, edges: I.selectedEdges };
    We(() => t.onselectionchange)?.(y);
    for (const D of I.selectionChangeHandlers.values())
      D(y);
  }), Mi(() => {
    I.reset();
  }), em(e, {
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
    children: (y, D) => {
      var z = rm(), B = oe(z);
      Wp(B, {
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
      var F = J(B, 2);
      yp(F, {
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
          return f();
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
          wp(x, {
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
              return f();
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
              var m = nm(), N = oe(m);
              xp(N, {
                get store() {
                  return I;
                },
                set store(R) {
                  I = R;
                },
                children: (R, V) => {
                  var K = tm(), Y = J(oe(K), 2);
                  Fp(Y, {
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
                    set store(P) {
                      I = P;
                    }
                  });
                  var W = J(Y, 4);
                  qp(W, {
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
                    set store(P) {
                      I = P;
                    }
                  });
                  var C = J(W, 2);
                  Op(C, {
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
                    set store(P) {
                      I = P;
                    }
                  });
                  var _ = J(C, 2);
                  Kp(_, {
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
                    set store(P) {
                      I = P;
                    }
                  }), q(R, K);
                },
                $$slots: { default: !0 }
              });
              var A = J(N, 2);
              {
                let R = /* @__PURE__ */ T(() => !!(I.selectionRect && I.selectionRectMode === "user")), V = /* @__PURE__ */ T(() => I.selectionRect?.width), K = /* @__PURE__ */ T(() => I.selectionRect?.height), Y = /* @__PURE__ */ T(() => I.selectionRect?.x), W = /* @__PURE__ */ T(() => I.selectionRect?.y);
                ic(A, {
                  get isVisible() {
                    return h(R);
                  },
                  get width() {
                    return h(V);
                  },
                  get height() {
                    return h(K);
                  },
                  get x() {
                    return h(Y);
                  },
                  get y() {
                    return h(W);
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
      var Z = J(F, 2);
      Jp(Z, {
        get proOptions() {
          return t.proOptions;
        },
        get position() {
          return t.attributionPosition;
        }
      });
      var H = J(Z, 2);
      Np(H, {
        get store() {
          return I;
        }
      });
      var k = J(H, 2);
      it(k, () => t.children ?? Gn), q(y, z);
    },
    $$slots: { default: !0 }
  }), ge();
}
var im = /* @__PURE__ */ ne("<button><!></button>");
function Hr(e, t) {
  let n = /* @__PURE__ */ Nn(t, [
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
  var r = im();
  sn(r, () => ({
    type: "button",
    onclick: t.onclick,
    class: ["svelte-flow__controls-button", t.class],
    ...n,
    [Rt]: {
      "--xy-controls-button-background-color-props": t.bgColor,
      "--xy-controls-button-background-color-hover-props": t.bgColorHover,
      "--xy-controls-button-color-props": t.color,
      "--xy-controls-button-color-hover-props": t.colorHover,
      "--xy-controls-button-border-color-props": t.borderColor
    }
  }));
  var o = te(r);
  it(o, () => t.children ?? Gn), q(e, r);
}
var sm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"></path></svg>');
function am(e) {
  var t = sm();
  q(e, t);
}
var lm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 5"><path d="M0 0h32v4.2H0z"></path></svg>');
function cm(e) {
  var t = lm();
  q(e, t);
}
var um = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 30"><path d="M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"></path></svg>');
function dm(e) {
  var t = um();
  q(e, t);
}
var fm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"></path></svg>');
function hm(e) {
  var t = fm();
  q(e, t);
}
var gm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"></path></svg>');
function vm(e) {
  var t = gm();
  q(e, t);
}
var pm = /* @__PURE__ */ ne("<!> <!>", 1), mm = /* @__PURE__ */ ne("<!> <!> <!> <!> <!> <!>", 1);
function ym(e, t) {
  he(t, !0);
  let n = $(t, "position", 3, "bottom-left"), r = $(t, "orientation", 3, "vertical"), o = $(t, "showZoom", 3, !0), i = $(t, "showFitView", 3, !0), s = $(t, "showLock", 3, !0), a = /* @__PURE__ */ Nn(t, [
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
  ]), l = /* @__PURE__ */ T(Cn);
  const c = {
    bgColor: t.buttonBgColor,
    bgColorHover: t.buttonBgColorHover,
    color: t.buttonColor,
    colorHover: t.buttonColorHover,
    borderColor: t.buttonBorderColor
  };
  let u = /* @__PURE__ */ T(() => h(l).nodesDraggable || h(l).nodesConnectable || h(l).elementsSelectable), f = /* @__PURE__ */ T(() => h(l).viewport.zoom <= h(l).minZoom), d = /* @__PURE__ */ T(() => h(l).viewport.zoom >= h(l).maxZoom), g = /* @__PURE__ */ T(() => h(l).ariaLabelConfig), v = /* @__PURE__ */ T(() => r() === "horizontal" ? "horizontal" : "vertical");
  const w = () => {
    h(l).zoomIn();
  }, b = () => {
    h(l).zoomOut();
  }, M = () => {
    h(l).fitView(t.fitViewOptions);
  }, I = () => {
    let O = !h(u);
    h(l).nodesDraggable = O, h(l).nodesConnectable = O, h(l).elementsSelectable = O;
  };
  {
    let O = /* @__PURE__ */ T(() => [
      "svelte-flow__controls",
      h(v),
      t.class
    ]);
    sc(e, Pn(
      {
        get class() {
          return h(O);
        },
        get position() {
          return n();
        },
        "data-testid": "svelte-flow__controls",
        get "aria-label"() {
          return h(g)["controls.ariaLabel"];
        },
        get style() {
          return t.style;
        }
      },
      () => a,
      {
        children: (y, D) => {
          var z = mm(), B = oe(z);
          {
            var F = (R) => {
              var V = Pe(), K = oe(V);
              it(K, () => t.before), q(R, V);
            };
            se(B, (R) => {
              t.before && R(F);
            });
          }
          var Z = J(B, 2);
          {
            var H = (R) => {
              var V = pm(), K = oe(V);
              Hr(K, Pn(
                {
                  onclick: w,
                  class: "svelte-flow__controls-zoomin",
                  get title() {
                    return h(g)["controls.zoomIn.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.zoomIn.ariaLabel"];
                  },
                  get disabled() {
                    return h(d);
                  }
                },
                () => c,
                {
                  children: (W, C) => {
                    am(W);
                  },
                  $$slots: { default: !0 }
                }
              ));
              var Y = J(K, 2);
              Hr(Y, Pn(
                {
                  onclick: b,
                  class: "svelte-flow__controls-zoomout",
                  get title() {
                    return h(g)["controls.zoomOut.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.zoomOut.ariaLabel"];
                  },
                  get disabled() {
                    return h(f);
                  }
                },
                () => c,
                {
                  children: (W, C) => {
                    cm(W);
                  },
                  $$slots: { default: !0 }
                }
              )), q(R, V);
            };
            se(Z, (R) => {
              o() && R(H);
            });
          }
          var k = J(Z, 2);
          {
            var x = (R) => {
              Hr(R, Pn(
                {
                  class: "svelte-flow__controls-fitview",
                  onclick: M,
                  get title() {
                    return h(g)["controls.fitView.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.fitView.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (V, K) => {
                    dm(V);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            se(k, (R) => {
              i() && R(x);
            });
          }
          var E = J(k, 2);
          {
            var p = (R) => {
              Hr(R, Pn(
                {
                  class: "svelte-flow__controls-interactive",
                  onclick: I,
                  get title() {
                    return h(g)["controls.interactive.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.interactive.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (V, K) => {
                    var Y = Pe(), W = oe(Y);
                    {
                      var C = (P) => {
                        vm(P);
                      }, _ = (P) => {
                        hm(P);
                      };
                      se(W, (P) => {
                        h(u) ? P(C) : P(_, !1);
                      });
                    }
                    q(V, Y);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            se(E, (R) => {
              s() && R(p);
            });
          }
          var S = J(E, 2);
          {
            var m = (R) => {
              var V = Pe(), K = oe(V);
              it(K, () => t.children), q(R, V);
            };
            se(S, (R) => {
              t.children && R(m);
            });
          }
          var N = J(S, 2);
          {
            var A = (R) => {
              var V = Pe(), K = oe(V);
              it(K, () => t.after), q(R, V);
            };
            se(N, (R) => {
              t.after && R(A);
            });
          }
          q(y, z);
        },
        $$slots: { default: !0 }
      }
    ));
  }
  ge();
}
var tn;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(tn || (tn = {}));
var _m = /* @__PURE__ */ Re("<circle></circle>");
function wm(e, t) {
  var n = _m();
  ie(() => {
    de(n, "cx", t.radius), de(n, "cy", t.radius), de(n, "r", t.radius), Qe(n, 0, kn(["svelte-flow__background-pattern", "dots", t.class]));
  }), q(e, n);
}
var bm = /* @__PURE__ */ Re("<path></path>");
function xm(e, t) {
  he(t, !0);
  var n = bm();
  ie(() => {
    de(n, "stroke-width", t.lineWidth), de(n, "d", `M${t.dimensions[0] / 2} 0 V${t.dimensions[1]} M0 ${t.dimensions[1] / 2} H${t.dimensions[0]}`), Qe(n, 0, kn([
      "svelte-flow__background-pattern",
      t.variant,
      t.class
    ]));
  }), q(e, n), ge();
}
const Em = {
  [tn.Dots]: 1,
  [tn.Lines]: 1,
  [tn.Cross]: 6
};
var km = /* @__PURE__ */ Re('<svg data-testid="svelte-flow__background"><pattern patternUnits="userSpaceOnUse"><!></pattern><rect x="0" y="0" width="100%" height="100%"></rect></svg>');
function Nm(e, t) {
  he(t, !0);
  let n = $(t, "variant", 19, () => tn.Dots), r = $(t, "gap", 3, 20), o = $(t, "lineWidth", 3, 1), i = /* @__PURE__ */ T(Cn), s = /* @__PURE__ */ T(() => n() === tn.Dots), a = /* @__PURE__ */ T(() => n() === tn.Cross), l = /* @__PURE__ */ T(() => Array.isArray(r()) ? r() : [r(), r()]), c = /* @__PURE__ */ T(() => `background-pattern-${h(i).flowId}-${t.id ?? ""}`), u = /* @__PURE__ */ T(() => [
    h(l)[0] * h(i).viewport.zoom || 1,
    h(l)[1] * h(i).viewport.zoom || 1
  ]), f = /* @__PURE__ */ T(() => (t.size ?? Em[n()]) * h(i).viewport.zoom), d = /* @__PURE__ */ T(() => h(a) ? [h(f), h(f)] : h(u)), g = /* @__PURE__ */ T(() => h(s) ? [h(f) / 2, h(f) / 2] : [
    h(d)[0] / 2,
    h(d)[1] / 2
  ]);
  var v = km();
  let w;
  var b = te(v), M = te(b);
  {
    var I = (D) => {
      {
        let z = /* @__PURE__ */ T(() => h(f) / 2);
        wm(D, {
          get radius() {
            return h(z);
          },
          get class() {
            return t.patternClass;
          }
        });
      }
    }, O = (D) => {
      xm(D, {
        get dimensions() {
          return h(d);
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
    se(M, (D) => {
      h(s) ? D(I) : D(O, !1);
    });
  }
  var y = J(b);
  ie(() => {
    Qe(v, 0, kn([
      "svelte-flow__background",
      "svelte-flow__container",
      t.class
    ])), w = at(v, "", w, {
      "--xy-background-color-props": t.bgColor,
      "--xy-background-pattern-color-props": t.patternColor
    }), de(b, "id", h(c)), de(b, "x", h(i).viewport.x % h(u)[0]), de(b, "y", h(i).viewport.y % h(u)[1]), de(b, "width", h(u)[0]), de(b, "height", h(u)[1]), de(b, "patternTransform", `translate(-${h(g)[0]},-${h(g)[1]})`), de(y, "fill", `url(#${h(c)})`);
  }), q(e, v), ge();
}
var Sm = /* @__PURE__ */ ne('<div class="source-node svelte-coe1m"><div class="node-label svelte-coe1m"> </div> <div class="node-footer svelte-coe1m"> </div> <!></div>');
function Cm(e, t) {
  he(t, !0);
  var n = Sm(), r = te(n), o = te(r), i = J(r, 2), s = te(i), a = J(i, 2);
  xn(a, {
    type: "source",
    get position() {
      return ae.Right;
    }
  }), ie(() => {
    de(n, "title", t.data.docstring ?? ""), ce(o, t.data.label), ce(s, t.data.typeLabel ?? t.data.nodeType);
  }), q(e, n), ge();
}
var Mm = /* @__PURE__ */ ne('<div class="flow-node svelte-35c813"><!> <div class="node-label svelte-35c813"> </div> <div class="node-footer svelte-35c813"> </div> <!></div>');
function Im(e, t) {
  he(t, !0);
  var n = Mm(), r = te(n);
  xn(r, {
    type: "target",
    get position() {
      return ae.Left;
    }
  });
  var o = J(r, 2), i = te(o), s = J(o, 2), a = te(s), l = J(s, 2);
  xn(l, {
    type: "source",
    get position() {
      return ae.Right;
    }
  }), ie(() => {
    de(n, "title", t.data.docstring ?? ""), ce(i, t.data.label), ce(a, t.data.typeLabel ?? t.data.nodeType);
  }), q(e, n), ge();
}
var we = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), wt = we((e, t) => {
  var n = Object.defineProperty, r = (E, p, S) => p in E ? n(E, p, { enumerable: !0, configurable: !0, writable: !0, value: S }) : E[p] = S, o = (E, p) => () => (p || E((p = { exports: {} }).exports, p), p.exports), i = (E, p, S) => r(E, typeof p != "symbol" ? p + "" : p, S), s = o((E, p) => {
    var S = "\0", m = "\0", N = "", A = class {
      constructor(C) {
        i(this, "_isDirected", !0), i(this, "_isMultigraph", !1), i(this, "_isCompound", !1), i(this, "_label"), i(this, "_defaultNodeLabelFn", () => {
        }), i(this, "_defaultEdgeLabelFn", () => {
        }), i(this, "_nodes", {}), i(this, "_in", {}), i(this, "_preds", {}), i(this, "_out", {}), i(this, "_sucs", {}), i(this, "_edgeObjs", {}), i(this, "_edgeLabels", {}), i(this, "_nodeCount", 0), i(this, "_edgeCount", 0), i(this, "_parent"), i(this, "_children"), C && (this._isDirected = Object.hasOwn(C, "directed") ? C.directed : !0, this._isMultigraph = Object.hasOwn(C, "multigraph") ? C.multigraph : !1, this._isCompound = Object.hasOwn(C, "compound") ? C.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[m] = {});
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
      setGraph(C) {
        return this._label = C, this;
      }
      graph() {
        return this._label;
      }
      setDefaultNodeLabel(C) {
        return this._defaultNodeLabelFn = C, typeof C != "function" && (this._defaultNodeLabelFn = () => C), this;
      }
      nodeCount() {
        return this._nodeCount;
      }
      nodes() {
        return Object.keys(this._nodes);
      }
      sources() {
        var C = this;
        return this.nodes().filter((_) => Object.keys(C._in[_]).length === 0);
      }
      sinks() {
        var C = this;
        return this.nodes().filter((_) => Object.keys(C._out[_]).length === 0);
      }
      setNodes(C, _) {
        var P = arguments, L = this;
        return C.forEach(function(j) {
          P.length > 1 ? L.setNode(j, _) : L.setNode(j);
        }), this;
      }
      setNode(C, _) {
        return Object.hasOwn(this._nodes, C) ? (arguments.length > 1 && (this._nodes[C] = _), this) : (this._nodes[C] = arguments.length > 1 ? _ : this._defaultNodeLabelFn(C), this._isCompound && (this._parent[C] = m, this._children[C] = {}, this._children[m][C] = !0), this._in[C] = {}, this._preds[C] = {}, this._out[C] = {}, this._sucs[C] = {}, ++this._nodeCount, this);
      }
      node(C) {
        return this._nodes[C];
      }
      hasNode(C) {
        return Object.hasOwn(this._nodes, C);
      }
      removeNode(C) {
        var _ = this;
        if (Object.hasOwn(this._nodes, C)) {
          var P = (L) => _.removeEdge(_._edgeObjs[L]);
          delete this._nodes[C], this._isCompound && (this._removeFromParentsChildList(C), delete this._parent[C], this.children(C).forEach(function(L) {
            _.setParent(L);
          }), delete this._children[C]), Object.keys(this._in[C]).forEach(P), delete this._in[C], delete this._preds[C], Object.keys(this._out[C]).forEach(P), delete this._out[C], delete this._sucs[C], --this._nodeCount;
        }
        return this;
      }
      setParent(C, _) {
        if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
        if (_ === void 0) _ = m;
        else {
          _ += "";
          for (var P = _; P !== void 0; P = this.parent(P)) if (P === C) throw new Error("Setting " + _ + " as parent of " + C + " would create a cycle");
          this.setNode(_);
        }
        return this.setNode(C), this._removeFromParentsChildList(C), this._parent[C] = _, this._children[_][C] = !0, this;
      }
      _removeFromParentsChildList(C) {
        delete this._children[this._parent[C]][C];
      }
      parent(C) {
        if (this._isCompound) {
          var _ = this._parent[C];
          if (_ !== m) return _;
        }
      }
      children(C = m) {
        if (this._isCompound) {
          var _ = this._children[C];
          if (_) return Object.keys(_);
        } else {
          if (C === m) return this.nodes();
          if (this.hasNode(C)) return [];
        }
      }
      predecessors(C) {
        var _ = this._preds[C];
        if (_) return Object.keys(_);
      }
      successors(C) {
        var _ = this._sucs[C];
        if (_) return Object.keys(_);
      }
      neighbors(C) {
        var _ = this.predecessors(C);
        if (_) {
          let L = new Set(_);
          for (var P of this.successors(C)) L.add(P);
          return Array.from(L.values());
        }
      }
      isLeaf(C) {
        var _;
        return this.isDirected() ? _ = this.successors(C) : _ = this.neighbors(C), _.length === 0;
      }
      filterNodes(C) {
        var _ = new this.constructor({ directed: this._isDirected, multigraph: this._isMultigraph, compound: this._isCompound });
        _.setGraph(this.graph());
        var P = this;
        Object.entries(this._nodes).forEach(function([X, U]) {
          C(X) && _.setNode(X, U);
        }), Object.values(this._edgeObjs).forEach(function(X) {
          _.hasNode(X.v) && _.hasNode(X.w) && _.setEdge(X, P.edge(X));
        });
        var L = {};
        function j(X) {
          var U = P.parent(X);
          return U === void 0 || _.hasNode(U) ? (L[X] = U, U) : U in L ? L[U] : j(U);
        }
        return this._isCompound && _.nodes().forEach((X) => _.setParent(X, j(X))), _;
      }
      setDefaultEdgeLabel(C) {
        return this._defaultEdgeLabelFn = C, typeof C != "function" && (this._defaultEdgeLabelFn = () => C), this;
      }
      edgeCount() {
        return this._edgeCount;
      }
      edges() {
        return Object.values(this._edgeObjs);
      }
      setPath(C, _) {
        var P = this, L = arguments;
        return C.reduce(function(j, X) {
          return L.length > 1 ? P.setEdge(j, X, _) : P.setEdge(j, X), X;
        }), this;
      }
      setEdge() {
        var C, _, P, L, j = !1, X = arguments[0];
        typeof X == "object" && X !== null && "v" in X ? (C = X.v, _ = X.w, P = X.name, arguments.length === 2 && (L = arguments[1], j = !0)) : (C = X, _ = arguments[1], P = arguments[3], arguments.length > 2 && (L = arguments[2], j = !0)), C = "" + C, _ = "" + _, P !== void 0 && (P = "" + P);
        var U = K(this._isDirected, C, _, P);
        if (Object.hasOwn(this._edgeLabels, U)) return j && (this._edgeLabels[U] = L), this;
        if (P !== void 0 && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
        this.setNode(C), this.setNode(_), this._edgeLabels[U] = j ? L : this._defaultEdgeLabelFn(C, _, P);
        var Q = Y(this._isDirected, C, _, P);
        return C = Q.v, _ = Q.w, Object.freeze(Q), this._edgeObjs[U] = Q, R(this._preds[_], C), R(this._sucs[C], _), this._in[_][U] = Q, this._out[C][U] = Q, this._edgeCount++, this;
      }
      edge(C, _, P) {
        var L = arguments.length === 1 ? W(this._isDirected, arguments[0]) : K(this._isDirected, C, _, P);
        return this._edgeLabels[L];
      }
      edgeAsObj() {
        let C = this.edge(...arguments);
        return typeof C != "object" ? { label: C } : C;
      }
      hasEdge(C, _, P) {
        var L = arguments.length === 1 ? W(this._isDirected, arguments[0]) : K(this._isDirected, C, _, P);
        return Object.hasOwn(this._edgeLabels, L);
      }
      removeEdge(C, _, P) {
        var L = arguments.length === 1 ? W(this._isDirected, arguments[0]) : K(this._isDirected, C, _, P), j = this._edgeObjs[L];
        return j && (C = j.v, _ = j.w, delete this._edgeLabels[L], delete this._edgeObjs[L], V(this._preds[_], C), V(this._sucs[C], _), delete this._in[_][L], delete this._out[C][L], this._edgeCount--), this;
      }
      inEdges(C, _) {
        return this.isDirected() ? this.filterEdges(this._in[C], C, _) : this.nodeEdges(C, _);
      }
      outEdges(C, _) {
        return this.isDirected() ? this.filterEdges(this._out[C], C, _) : this.nodeEdges(C, _);
      }
      nodeEdges(C, _) {
        if (C in this._nodes) return this.filterEdges({ ...this._in[C], ...this._out[C] }, C, _);
      }
      filterEdges(C, _, P) {
        if (C) {
          var L = Object.values(C);
          return P ? L.filter(function(j) {
            return j.v === _ && j.w === P || j.v === P && j.w === _;
          }) : L;
        }
      }
    };
    function R(C, _) {
      C[_] ? C[_]++ : C[_] = 1;
    }
    function V(C, _) {
      --C[_] || delete C[_];
    }
    function K(C, _, P, L) {
      var j = "" + _, X = "" + P;
      if (!C && j > X) {
        var U = j;
        j = X, X = U;
      }
      return j + N + X + N + (L === void 0 ? S : L);
    }
    function Y(C, _, P, L) {
      var j = "" + _, X = "" + P;
      if (!C && j > X) {
        var U = j;
        j = X, X = U;
      }
      var Q = { v: j, w: X };
      return L && (Q.name = L), Q;
    }
    function W(C, _) {
      return K(C, _.v, _.w, _.name);
    }
    p.exports = A;
  }), a = o((E, p) => {
    p.exports = "3.0.2";
  }), l = o((E, p) => {
    p.exports = { Graph: s(), version: a() };
  }), c = o((E, p) => {
    var S = s();
    p.exports = { write: m, read: R };
    function m(V) {
      var K = { options: { directed: V.isDirected(), multigraph: V.isMultigraph(), compound: V.isCompound() }, nodes: N(V), edges: A(V) };
      return V.graph() !== void 0 && (K.value = structuredClone(V.graph())), K;
    }
    function N(V) {
      return V.nodes().map(function(K) {
        var Y = V.node(K), W = V.parent(K), C = { v: K };
        return Y !== void 0 && (C.value = Y), W !== void 0 && (C.parent = W), C;
      });
    }
    function A(V) {
      return V.edges().map(function(K) {
        var Y = V.edge(K), W = { v: K.v, w: K.w };
        return K.name !== void 0 && (W.name = K.name), Y !== void 0 && (W.value = Y), W;
      });
    }
    function R(V) {
      var K = new S(V.options).setGraph(V.value);
      return V.nodes.forEach(function(Y) {
        K.setNode(Y.v, Y.value), Y.parent && K.setParent(Y.v, Y.parent);
      }), V.edges.forEach(function(Y) {
        K.setEdge({ v: Y.v, w: Y.w, name: Y.name }, Y.value);
      }), K;
    }
  }), u = o((E, p) => {
    p.exports = m;
    var S = () => 1;
    function m(A, R, V, K) {
      return N(A, String(R), V || S, K || function(Y) {
        return A.outEdges(Y);
      });
    }
    function N(A, R, V, K) {
      var Y = {}, W = !0, C = 0, _ = A.nodes(), P = function(U) {
        var Q = V(U);
        Y[U.v].distance + Q < Y[U.w].distance && (Y[U.w] = { distance: Y[U.v].distance + Q, predecessor: U.v }, W = !0);
      }, L = function() {
        _.forEach(function(U) {
          K(U).forEach(function(Q) {
            var le = Q.v === U ? Q.v : Q.w, me = le === Q.v ? Q.w : Q.v;
            P({ v: le, w: me });
          });
        });
      };
      _.forEach(function(U) {
        var Q = U === R ? 0 : Number.POSITIVE_INFINITY;
        Y[U] = { distance: Q };
      });
      for (var j = _.length, X = 1; X < j && (W = !1, C++, L(), !!W); X++) ;
      if (C === j - 1 && (W = !1, L(), W)) throw new Error("The graph contains a negative weight cycle");
      return Y;
    }
  }), f = o((E, p) => {
    p.exports = S;
    function S(m) {
      var N = {}, A = [], R;
      function V(K) {
        Object.hasOwn(N, K) || (N[K] = !0, R.push(K), m.successors(K).forEach(V), m.predecessors(K).forEach(V));
      }
      return m.nodes().forEach(function(K) {
        R = [], V(K), R.length && A.push(R);
      }), A;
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
        var N = this._keyIndices[m];
        if (N !== void 0) return this._arr[N].priority;
      }
      min() {
        if (this.size() === 0) throw new Error("Queue underflow");
        return this._arr[0].key;
      }
      add(m, N) {
        var A = this._keyIndices;
        if (m = String(m), !Object.hasOwn(A, m)) {
          var R = this._arr, V = R.length;
          return A[m] = V, R.push({ key: m, priority: N }), this._decrease(V), !0;
        }
        return !1;
      }
      removeMin() {
        this._swap(0, this._arr.length - 1);
        var m = this._arr.pop();
        return delete this._keyIndices[m.key], this._heapify(0), m.key;
      }
      decrease(m, N) {
        var A = this._keyIndices[m];
        if (N > this._arr[A].priority) throw new Error("New priority is greater than current priority. Key: " + m + " Old: " + this._arr[A].priority + " New: " + N);
        this._arr[A].priority = N, this._decrease(A);
      }
      _heapify(m) {
        var N = this._arr, A = 2 * m, R = A + 1, V = m;
        A < N.length && (V = N[A].priority < N[V].priority ? A : V, R < N.length && (V = N[R].priority < N[V].priority ? R : V), V !== m && (this._swap(m, V), this._heapify(V)));
      }
      _decrease(m) {
        for (var N = this._arr, A = N[m].priority, R; m !== 0 && (R = m >> 1, !(N[R].priority < A)); ) this._swap(m, R), m = R;
      }
      _swap(m, N) {
        var A = this._arr, R = this._keyIndices, V = A[m], K = A[N];
        A[m] = K, A[N] = V, R[K.key] = m, R[V.key] = N;
      }
    };
    p.exports = S;
  }), g = o((E, p) => {
    var S = d();
    p.exports = N;
    var m = () => 1;
    function N(R, V, K, Y) {
      var W = function(C) {
        return R.outEdges(C);
      };
      return A(R, String(V), K || m, Y || W);
    }
    function A(R, V, K, Y) {
      var W = {}, C = new S(), _, P, L = function(j) {
        var X = j.v !== _ ? j.v : j.w, U = W[X], Q = K(j), le = P.distance + Q;
        if (Q < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + j + " Weight: " + Q);
        le < U.distance && (U.distance = le, U.predecessor = _, C.decrease(X, le));
      };
      for (R.nodes().forEach(function(j) {
        var X = j === V ? 0 : Number.POSITIVE_INFINITY;
        W[j] = { distance: X }, C.add(j, X);
      }); C.size() > 0 && (_ = C.removeMin(), P = W[_], P.distance !== Number.POSITIVE_INFINITY); ) Y(_).forEach(L);
      return W;
    }
  }), v = o((E, p) => {
    var S = g();
    p.exports = m;
    function m(N, A, R) {
      return N.nodes().reduce(function(V, K) {
        return V[K] = S(N, K, A, R), V;
      }, {});
    }
  }), w = o((E, p) => {
    p.exports = S;
    function S(N, A, R) {
      if (N[A].predecessor !== void 0) throw new Error("Invalid source vertex");
      if (N[R].predecessor === void 0 && R !== A) throw new Error("Invalid destination vertex");
      return { weight: N[R].distance, path: m(N, A, R) };
    }
    function m(N, A, R) {
      for (var V = [], K = R; K !== A; ) V.push(K), K = N[K].predecessor;
      return V.push(A), V.reverse();
    }
  }), b = o((E, p) => {
    p.exports = S;
    function S(m) {
      var N = 0, A = [], R = {}, V = [];
      function K(Y) {
        var W = R[Y] = { onStack: !0, lowlink: N, index: N++ };
        if (A.push(Y), m.successors(Y).forEach(function(P) {
          Object.hasOwn(R, P) ? R[P].onStack && (W.lowlink = Math.min(W.lowlink, R[P].index)) : (K(P), W.lowlink = Math.min(W.lowlink, R[P].lowlink));
        }), W.lowlink === W.index) {
          var C = [], _;
          do
            _ = A.pop(), R[_].onStack = !1, C.push(_);
          while (Y !== _);
          V.push(C);
        }
      }
      return m.nodes().forEach(function(Y) {
        Object.hasOwn(R, Y) || K(Y);
      }), V;
    }
  }), M = o((E, p) => {
    var S = b();
    p.exports = m;
    function m(N) {
      return S(N).filter(function(A) {
        return A.length > 1 || A.length === 1 && N.hasEdge(A[0], A[0]);
      });
    }
  }), I = o((E, p) => {
    p.exports = m;
    var S = () => 1;
    function m(A, R, V) {
      return N(A, R || S, V || function(K) {
        return A.outEdges(K);
      });
    }
    function N(A, R, V) {
      var K = {}, Y = A.nodes();
      return Y.forEach(function(W) {
        K[W] = {}, K[W][W] = { distance: 0 }, Y.forEach(function(C) {
          W !== C && (K[W][C] = { distance: Number.POSITIVE_INFINITY });
        }), V(W).forEach(function(C) {
          var _ = C.v === W ? C.w : C.v, P = R(C);
          K[W][_] = { distance: P, predecessor: W };
        });
      }), Y.forEach(function(W) {
        var C = K[W];
        Y.forEach(function(_) {
          var P = K[_];
          Y.forEach(function(L) {
            var j = P[W], X = C[L], U = P[L], Q = j.distance + X.distance;
            Q < U.distance && (U.distance = Q, U.predecessor = X.predecessor);
          });
        });
      }), K;
    }
  }), O = o((E, p) => {
    function S(N) {
      var A = {}, R = {}, V = [];
      function K(Y) {
        if (Object.hasOwn(R, Y)) throw new m();
        Object.hasOwn(A, Y) || (R[Y] = !0, A[Y] = !0, N.predecessors(Y).forEach(K), delete R[Y], V.push(Y));
      }
      if (N.sinks().forEach(K), Object.keys(A).length !== N.nodeCount()) throw new m();
      return V;
    }
    var m = class extends Error {
      constructor() {
        super(...arguments);
      }
    };
    p.exports = S, S.CycleException = m;
  }), y = o((E, p) => {
    var S = O();
    p.exports = m;
    function m(N) {
      try {
        S(N);
      } catch (A) {
        if (A instanceof S.CycleException) return !1;
        throw A;
      }
      return !0;
    }
  }), D = o((E, p) => {
    p.exports = S;
    function S(N, A, R, V, K) {
      Array.isArray(A) || (A = [A]);
      var Y = (N.isDirected() ? N.successors : N.neighbors).bind(N), W = {};
      return A.forEach(function(C) {
        if (!N.hasNode(C)) throw new Error("Graph does not have node: " + C);
        K = m(N, C, R === "post", W, Y, V, K);
      }), K;
    }
    function m(N, A, R, V, K, Y, W) {
      return Object.hasOwn(V, A) || (V[A] = !0, R || (W = Y(W, A)), K(A).forEach(function(C) {
        W = m(N, C, R, V, K, Y, W);
      }), R && (W = Y(W, A))), W;
    }
  }), z = o((E, p) => {
    var S = D();
    p.exports = m;
    function m(N, A, R) {
      return S(N, A, R, function(V, K) {
        return V.push(K), V;
      }, []);
    }
  }), B = o((E, p) => {
    var S = z();
    p.exports = m;
    function m(N, A) {
      return S(N, A, "post");
    }
  }), F = o((E, p) => {
    var S = z();
    p.exports = m;
    function m(N, A) {
      return S(N, A, "pre");
    }
  }), Z = o((E, p) => {
    var S = s(), m = d();
    p.exports = N;
    function N(A, R) {
      var V = new S(), K = {}, Y = new m(), W;
      function C(P) {
        var L = P.v === W ? P.w : P.v, j = Y.priority(L);
        if (j !== void 0) {
          var X = R(P);
          X < j && (K[L] = W, Y.decrease(L, X));
        }
      }
      if (A.nodeCount() === 0) return V;
      A.nodes().forEach(function(P) {
        Y.add(P, Number.POSITIVE_INFINITY), V.setNode(P);
      }), Y.decrease(A.nodes()[0], 0);
      for (var _ = !1; Y.size() > 0; ) {
        if (W = Y.removeMin(), Object.hasOwn(K, W)) V.setEdge(W, K[W]);
        else {
          if (_) throw new Error("Input graph is not connected: " + A);
          _ = !0;
        }
        A.nodeEdges(W).forEach(C);
      }
      return V;
    }
  }), H = o((E, p) => {
    var S = g(), m = u();
    p.exports = N;
    function N(R, V, K, Y) {
      return A(R, V, K, Y || function(W) {
        return R.outEdges(W);
      });
    }
    function A(R, V, K, Y) {
      if (K === void 0) return S(R, V, K, Y);
      for (var W = !1, C = R.nodes(), _ = 0; _ < C.length; _++) {
        for (var P = Y(C[_]), L = 0; L < P.length; L++) {
          var j = P[L], X = j.v === C[_] ? j.v : j.w, U = X === j.v ? j.w : j.v;
          K({ v: X, w: U }) < 0 && (W = !0);
        }
        if (W) return m(R, V, K, Y);
      }
      return S(R, V, K, Y);
    }
  }), k = o((E, p) => {
    p.exports = { bellmanFord: u(), components: f(), dijkstra: g(), dijkstraAll: v(), extractPath: w(), findCycles: M(), floydWarshall: I(), isAcyclic: y(), postorder: B(), preorder: F(), prim: Z(), shortestPaths: H(), reduce: D(), tarjan: b(), topsort: O() };
  }), x = l();
  t.exports = { Graph: x.Graph, json: c(), alg: k(), version: x.version };
}), Om = we((e, t) => {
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
}), Pm = we((e, t) => {
  var n = wt().Graph, r = Om();
  t.exports = i;
  var o = () => 1;
  function i(f, d) {
    if (f.nodeCount() <= 1) return [];
    let g = l(f, d || o);
    return s(g.graph, g.buckets, g.zeroIdx).flatMap((v) => f.outEdges(v.v, v.w));
  }
  function s(f, d, g) {
    let v = [], w = d[d.length - 1], b = d[0], M;
    for (; f.nodeCount(); ) {
      for (; M = b.dequeue(); ) a(f, d, g, M);
      for (; M = w.dequeue(); ) a(f, d, g, M);
      if (f.nodeCount()) {
        for (let I = d.length - 2; I > 0; --I) if (M = d[I].dequeue(), M) {
          v = v.concat(a(f, d, g, M, !0));
          break;
        }
      }
    }
    return v;
  }
  function a(f, d, g, v, w) {
    let b = w ? [] : void 0;
    return f.inEdges(v.v).forEach((M) => {
      let I = f.edge(M), O = f.node(M.v);
      w && b.push({ v: M.v, w: M.w }), O.out -= I, c(d, g, O);
    }), f.outEdges(v.v).forEach((M) => {
      let I = f.edge(M), O = M.w, y = f.node(O);
      y.in -= I, c(d, g, y);
    }), f.removeNode(v.v), b;
  }
  function l(f, d) {
    let g = new n(), v = 0, w = 0;
    f.nodes().forEach((I) => {
      g.setNode(I, { v: I, in: 0, out: 0 });
    }), f.edges().forEach((I) => {
      let O = g.edge(I.v, I.w) || 0, y = d(I), D = O + y;
      g.setEdge(I.v, I.w, D), w = Math.max(w, g.node(I.v).out += y), v = Math.max(v, g.node(I.w).in += y);
    });
    let b = u(w + v + 3).map(() => new r()), M = v + 1;
    return g.nodes().forEach((I) => {
      c(b, M, g.node(I));
    }), { graph: g, buckets: b, zeroIdx: M };
  }
  function c(f, d, g) {
    g.out ? g.in ? f[g.out - g.in + d].enqueue(g) : f[f.length - 1].enqueue(g) : f[0].enqueue(g);
  }
  function u(f) {
    let d = [];
    for (let g = 0; g < f; g++) d.push(g);
    return d;
  }
}), Ce = we((e, t) => {
  var n = wt().Graph;
  t.exports = { addBorderNode: d, addDummyNode: r, applyWithChunking: w, asNonCompoundGraph: i, buildLayerMatrix: c, intersectRect: l, mapValues: F, maxRank: b, normalizeRanks: u, notime: O, partition: M, pick: B, predecessorWeights: a, range: z, removeEmptyRanks: f, simplify: o, successorWeights: s, time: I, uniqueId: D, zipObject: Z };
  function r(H, k, x, E) {
    for (var p = E; H.hasNode(p); ) p = D(E);
    return x.dummy = k, H.setNode(p, x), p;
  }
  function o(H) {
    let k = new n().setGraph(H.graph());
    return H.nodes().forEach((x) => k.setNode(x, H.node(x))), H.edges().forEach((x) => {
      let E = k.edge(x.v, x.w) || { weight: 0, minlen: 1 }, p = H.edge(x);
      k.setEdge(x.v, x.w, { weight: E.weight + p.weight, minlen: Math.max(E.minlen, p.minlen) });
    }), k;
  }
  function i(H) {
    let k = new n({ multigraph: H.isMultigraph() }).setGraph(H.graph());
    return H.nodes().forEach((x) => {
      H.children(x).length || k.setNode(x, H.node(x));
    }), H.edges().forEach((x) => {
      k.setEdge(x, H.edge(x));
    }), k;
  }
  function s(H) {
    let k = H.nodes().map((x) => {
      let E = {};
      return H.outEdges(x).forEach((p) => {
        E[p.w] = (E[p.w] || 0) + H.edge(p).weight;
      }), E;
    });
    return Z(H.nodes(), k);
  }
  function a(H) {
    let k = H.nodes().map((x) => {
      let E = {};
      return H.inEdges(x).forEach((p) => {
        E[p.v] = (E[p.v] || 0) + H.edge(p).weight;
      }), E;
    });
    return Z(H.nodes(), k);
  }
  function l(H, k) {
    let x = H.x, E = H.y, p = k.x - x, S = k.y - E, m = H.width / 2, N = H.height / 2;
    if (!p && !S) throw new Error("Not possible to find intersection inside of the rectangle");
    let A, R;
    return Math.abs(S) * m > Math.abs(p) * N ? (S < 0 && (N = -N), A = N * p / S, R = N) : (p < 0 && (m = -m), A = m, R = m * S / p), { x: x + A, y: E + R };
  }
  function c(H) {
    let k = z(b(H) + 1).map(() => []);
    return H.nodes().forEach((x) => {
      let E = H.node(x), p = E.rank;
      p !== void 0 && (k[p][E.order] = x);
    }), k;
  }
  function u(H) {
    let k = H.nodes().map((E) => {
      let p = H.node(E).rank;
      return p === void 0 ? Number.MAX_VALUE : p;
    }), x = w(Math.min, k);
    H.nodes().forEach((E) => {
      let p = H.node(E);
      Object.hasOwn(p, "rank") && (p.rank -= x);
    });
  }
  function f(H) {
    let k = H.nodes().map((m) => H.node(m).rank).filter((m) => m !== void 0), x = w(Math.min, k), E = [];
    H.nodes().forEach((m) => {
      let N = H.node(m).rank - x;
      E[N] || (E[N] = []), E[N].push(m);
    });
    let p = 0, S = H.graph().nodeRankFactor;
    Array.from(E).forEach((m, N) => {
      m === void 0 && N % S !== 0 ? --p : m !== void 0 && p && m.forEach((A) => H.node(A).rank += p);
    });
  }
  function d(H, k, x, E) {
    let p = { width: 0, height: 0 };
    return arguments.length >= 4 && (p.rank = x, p.order = E), r(H, "border", p, k);
  }
  function g(H, k = v) {
    let x = [];
    for (let E = 0; E < H.length; E += k) {
      let p = H.slice(E, E + k);
      x.push(p);
    }
    return x;
  }
  var v = 65535;
  function w(H, k) {
    if (k.length > v) {
      let x = g(k);
      return H.apply(null, x.map((E) => H.apply(null, E)));
    } else return H.apply(null, k);
  }
  function b(H) {
    let k = H.nodes().map((x) => {
      let E = H.node(x).rank;
      return E === void 0 ? Number.MIN_VALUE : E;
    });
    return w(Math.max, k);
  }
  function M(H, k) {
    let x = { lhs: [], rhs: [] };
    return H.forEach((E) => {
      k(E) ? x.lhs.push(E) : x.rhs.push(E);
    }), x;
  }
  function I(H, k) {
    let x = Date.now();
    try {
      return k();
    } finally {
      console.log(H + " time: " + (Date.now() - x) + "ms");
    }
  }
  function O(H, k) {
    return k();
  }
  var y = 0;
  function D(H) {
    var k = ++y;
    return H + ("" + k);
  }
  function z(H, k, x = 1) {
    k == null && (k = H, H = 0);
    let E = (S) => S < k;
    x < 0 && (E = (S) => k < S);
    let p = [];
    for (let S = H; E(S); S += x) p.push(S);
    return p;
  }
  function B(H, k) {
    let x = {};
    for (let E of k) H[E] !== void 0 && (x[E] = H[E]);
    return x;
  }
  function F(H, k) {
    let x = k;
    return typeof k == "string" && (x = (E) => E[k]), Object.entries(H).reduce((E, [p, S]) => (E[p] = x(S, p), E), {});
  }
  function Z(H, k) {
    return H.reduce((x, E, p) => (x[E] = k[p], x), {});
  }
}), Am = we((e, t) => {
  var n = Pm(), r = Ce().uniqueId;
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
    function f(d) {
      Object.hasOwn(u, d) || (u[d] = !0, c[d] = !0, a.outEdges(d).forEach((g) => {
        Object.hasOwn(c, g.w) ? l.push(g) : f(g.w);
      }), delete c[d]);
    }
    return a.nodes().forEach(f), l;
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
}), Tm = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, undo: i };
  function r(s) {
    s.graph().dummyChains = [], s.edges().forEach((a) => o(s, a));
  }
  function o(s, a) {
    let l = a.v, c = s.node(l).rank, u = a.w, f = s.node(u).rank, d = a.name, g = s.edge(a), v = g.labelRank;
    if (f === c + 1) return;
    s.removeEdge(a);
    let w, b, M;
    for (M = 0, ++c; c < f; ++M, ++c) g.points = [], b = { width: 0, height: 0, edgeLabel: g, edgeObj: a, rank: c }, w = n.addDummyNode(s, "edge", b, "_d"), c === v && (b.width = g.width, b.height = g.height, b.dummy = "edge-label", b.labelpos = g.labelpos), s.setEdge(l, w, { weight: g.weight }, d), M === 0 && s.graph().dummyChains.push(w), l = w;
    s.setEdge(l, u, { weight: g.weight }, d);
  }
  function i(s) {
    s.graph().dummyChains.forEach((a) => {
      let l = s.node(a), c = l.edgeLabel, u;
      for (s.setEdge(l.edgeObj, c); l.dummy; ) u = s.successors(a)[0], s.removeNode(a), c.points.push({ x: l.x, y: l.y }), l.dummy === "edge-label" && (c.x = l.x, c.y = l.y, c.width = l.width, c.height = l.height), a = u, l = s.node(a);
    });
  }
}), lo = we((e, t) => {
  var { applyWithChunking: n } = Ce();
  t.exports = { longestPath: r, slack: o };
  function r(i) {
    var s = {};
    function a(l) {
      var c = i.node(l);
      if (Object.hasOwn(s, l)) return c.rank;
      s[l] = !0;
      let u = i.outEdges(l).map((d) => d == null ? Number.POSITIVE_INFINITY : a(d.w) - i.edge(d).minlen);
      var f = n(Math.min, u);
      return f === Number.POSITIVE_INFINITY && (f = 0), c.rank = f;
    }
    i.sources().forEach(a);
  }
  function o(i, s) {
    return i.node(s.w).rank - i.node(s.v).rank - i.edge(s).minlen;
  }
}), ac = we((e, t) => {
  var n = wt().Graph, r = lo().slack;
  t.exports = o;
  function o(l) {
    var c = new n({ directed: !1 }), u = l.nodes()[0], f = l.nodeCount();
    c.setNode(u, {});
    for (var d, g; i(c, l) < f; ) d = s(c, l), g = c.hasNode(d.v) ? r(l, d) : -r(l, d), a(c, l, g);
    return c;
  }
  function i(l, c) {
    function u(f) {
      c.nodeEdges(f).forEach((d) => {
        var g = d.v, v = f === g ? d.w : g;
        !l.hasNode(v) && !r(c, d) && (l.setNode(v, {}), l.setEdge(f, v, {}), u(v));
      });
    }
    return l.nodes().forEach(u), l.nodeCount();
  }
  function s(l, c) {
    return c.edges().reduce((u, f) => {
      let d = Number.POSITIVE_INFINITY;
      return l.hasNode(f.v) !== l.hasNode(f.w) && (d = r(c, f)), d < u[0] ? [d, f] : u;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function a(l, c, u) {
    l.nodes().forEach((f) => c.node(f).rank += u);
  }
}), Dm = we((e, t) => {
  var n = ac(), r = lo().slack, o = lo().longestPath, i = wt().alg.preorder, s = wt().alg.postorder, a = Ce().simplify;
  t.exports = l, l.initLowLimValues = d, l.initCutValues = c, l.calcCutValue = f, l.leaveEdge = v, l.enterEdge = w, l.exchangeEdges = b;
  function l(y) {
    y = a(y), o(y);
    var D = n(y);
    d(D), c(D, y);
    for (var z, B; z = v(D); ) B = w(D, y, z), b(D, y, z, B);
  }
  function c(y, D) {
    var z = s(y, y.nodes());
    z = z.slice(0, z.length - 1), z.forEach((B) => u(y, D, B));
  }
  function u(y, D, z) {
    var B = y.node(z), F = B.parent;
    y.edge(z, F).cutvalue = f(y, D, z);
  }
  function f(y, D, z) {
    var B = y.node(z), F = B.parent, Z = !0, H = D.edge(z, F), k = 0;
    return H || (Z = !1, H = D.edge(F, z)), k = H.weight, D.nodeEdges(z).forEach((x) => {
      var E = x.v === z, p = E ? x.w : x.v;
      if (p !== F) {
        var S = E === Z, m = D.edge(x).weight;
        if (k += S ? m : -m, I(y, z, p)) {
          var N = y.edge(z, p).cutvalue;
          k += S ? -N : N;
        }
      }
    }), k;
  }
  function d(y, D) {
    arguments.length < 2 && (D = y.nodes()[0]), g(y, {}, 1, D);
  }
  function g(y, D, z, B, F) {
    var Z = z, H = y.node(B);
    return D[B] = !0, y.neighbors(B).forEach((k) => {
      Object.hasOwn(D, k) || (z = g(y, D, z, k, B));
    }), H.low = Z, H.lim = z++, F ? H.parent = F : delete H.parent, z;
  }
  function v(y) {
    return y.edges().find((D) => y.edge(D).cutvalue < 0);
  }
  function w(y, D, z) {
    var B = z.v, F = z.w;
    D.hasEdge(B, F) || (B = z.w, F = z.v);
    var Z = y.node(B), H = y.node(F), k = Z, x = !1;
    Z.lim > H.lim && (k = H, x = !0);
    var E = D.edges().filter((p) => x === O(y, y.node(p.v), k) && x !== O(y, y.node(p.w), k));
    return E.reduce((p, S) => r(D, S) < r(D, p) ? S : p);
  }
  function b(y, D, z, B) {
    var F = z.v, Z = z.w;
    y.removeEdge(F, Z), y.setEdge(B.v, B.w, {}), d(y), c(y, D), M(y, D);
  }
  function M(y, D) {
    var z = y.nodes().find((F) => !D.node(F).parent), B = i(y, z);
    B = B.slice(1), B.forEach((F) => {
      var Z = y.node(F).parent, H = D.edge(F, Z), k = !1;
      H || (H = D.edge(Z, F), k = !0), D.node(F).rank = D.node(Z).rank + (k ? H.minlen : -H.minlen);
    });
  }
  function I(y, D, z) {
    return y.hasEdge(D, z);
  }
  function O(y, D, z) {
    return z.low <= D.lim && D.lim <= z.lim;
  }
}), zm = we((e, t) => {
  var n = lo(), r = n.longestPath, o = ac(), i = Dm();
  t.exports = s;
  function s(u) {
    var f = u.graph().ranker;
    if (f instanceof Function) return f(u);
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
}), Rm = we((e, t) => {
  t.exports = n;
  function n(i) {
    let s = o(i);
    i.graph().dummyChains.forEach((a) => {
      let l = i.node(a), c = l.edgeObj, u = r(i, s, c.v, c.w), f = u.path, d = u.lca, g = 0, v = f[g], w = !0;
      for (; a !== c.w; ) {
        if (l = i.node(a), w) {
          for (; (v = f[g]) !== d && i.node(v).maxRank < l.rank; ) g++;
          v === d && (w = !1);
        }
        if (!w) {
          for (; g < f.length - 1 && i.node(v = f[g + 1]).minRank <= l.rank; ) g++;
          v = f[g];
        }
        i.setParent(a, v), a = i.successors(a)[0];
      }
    });
  }
  function r(i, s, a, l) {
    let c = [], u = [], f = Math.min(s[a].low, s[l].low), d = Math.max(s[a].lim, s[l].lim), g, v;
    g = a;
    do
      g = i.parent(g), c.push(g);
    while (g && (s[g].low > f || d > s[g].lim));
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
}), Lm = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, cleanup: a };
  function r(l) {
    let c = n.addDummyNode(l, "root", {}, "_root"), u = i(l), f = Object.values(u), d = n.applyWithChunking(Math.max, f) - 1, g = 2 * d + 1;
    l.graph().nestingRoot = c, l.edges().forEach((w) => l.edge(w).minlen *= g);
    let v = s(l) + 1;
    l.children().forEach((w) => o(l, c, g, v, d, u, w)), l.graph().nodeRankFactor = g;
  }
  function o(l, c, u, f, d, g, v) {
    let w = l.children(v);
    if (!w.length) {
      v !== c && l.setEdge(c, v, { weight: 0, minlen: u });
      return;
    }
    let b = n.addBorderNode(l, "_bt"), M = n.addBorderNode(l, "_bb"), I = l.node(v);
    l.setParent(b, v), I.borderTop = b, l.setParent(M, v), I.borderBottom = M, w.forEach((O) => {
      o(l, c, u, f, d, g, O);
      let y = l.node(O), D = y.borderTop ? y.borderTop : O, z = y.borderBottom ? y.borderBottom : O, B = y.borderTop ? f : 2 * f, F = D !== z ? 1 : d - g[v] + 1;
      l.setEdge(b, D, { weight: B, minlen: F, nestingEdge: !0 }), l.setEdge(z, M, { weight: B, minlen: F, nestingEdge: !0 });
    }), l.parent(v) || l.setEdge(c, b, { weight: 0, minlen: d + g[v] });
  }
  function i(l) {
    var c = {};
    function u(f, d) {
      var g = l.children(f);
      g && g.length && g.forEach((v) => u(v, d + 1)), c[f] = d;
    }
    return l.children().forEach((f) => u(f, 1)), c;
  }
  function s(l) {
    return l.edges().reduce((c, u) => c + l.edge(u).weight, 0);
  }
  function a(l) {
    var c = l.graph();
    l.removeNode(c.nestingRoot), delete c.nestingRoot, l.edges().forEach((u) => {
      var f = l.edge(u);
      f.nestingEdge && l.removeEdge(u);
    });
  }
}), Hm = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(i) {
    function s(a) {
      let l = i.children(a), c = i.node(a);
      if (l.length && l.forEach(s), Object.hasOwn(c, "minRank")) {
        c.borderLeft = [], c.borderRight = [];
        for (let u = c.minRank, f = c.maxRank + 1; u < f; ++u) o(i, "borderLeft", "_bl", a, c, u), o(i, "borderRight", "_br", a, c, u);
      }
    }
    i.children().forEach(s);
  }
  function o(i, s, a, l, c, u) {
    let f = { width: 0, height: 0, rank: u, borderType: s }, d = c[s][u - 1], g = n.addDummyNode(i, "border", f, a);
    c[s][u] = g, i.setParent(g, l), d && i.setEdge(d, g, { weight: 1 });
  }
}), Vm = we((e, t) => {
  t.exports = { adjust: n, undo: r };
  function n(u) {
    let f = u.graph().rankdir.toLowerCase();
    (f === "lr" || f === "rl") && o(u);
  }
  function r(u) {
    let f = u.graph().rankdir.toLowerCase();
    (f === "bt" || f === "rl") && s(u), (f === "lr" || f === "rl") && (l(u), o(u));
  }
  function o(u) {
    u.nodes().forEach((f) => i(u.node(f))), u.edges().forEach((f) => i(u.edge(f)));
  }
  function i(u) {
    let f = u.width;
    u.width = u.height, u.height = f;
  }
  function s(u) {
    u.nodes().forEach((f) => a(u.node(f))), u.edges().forEach((f) => {
      let d = u.edge(f);
      d.points.forEach(a), Object.hasOwn(d, "y") && a(d);
    });
  }
  function a(u) {
    u.y = -u.y;
  }
  function l(u) {
    u.nodes().forEach((f) => c(u.node(f))), u.edges().forEach((f) => {
      let d = u.edge(f);
      d.points.forEach(c), Object.hasOwn(d, "x") && c(d);
    });
  }
  function c(u) {
    let f = u.x;
    u.x = u.y, u.y = f;
  }
}), Fm = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(o) {
    let i = {}, s = o.nodes().filter((f) => !o.children(f).length), a = s.map((f) => o.node(f).rank), l = n.applyWithChunking(Math.max, a), c = n.range(l + 1).map(() => []);
    function u(f) {
      if (i[f]) return;
      i[f] = !0;
      let d = o.node(f);
      c[d.rank].push(f), o.successors(f).forEach(u);
    }
    return s.sort((f, d) => o.node(f).rank - o.node(d).rank).forEach(u), c;
  }
}), jm = we((e, t) => {
  var n = Ce().zipObject;
  t.exports = r;
  function r(i, s) {
    let a = 0;
    for (let l = 1; l < s.length; ++l) a += o(i, s[l - 1], s[l]);
    return a;
  }
  function o(i, s, a) {
    let l = n(a, a.map((v, w) => w)), c = s.flatMap((v) => i.outEdges(v).map((w) => ({ pos: l[w.w], weight: i.edge(w).weight })).sort((w, b) => w.pos - b.pos)), u = 1;
    for (; u < a.length; ) u <<= 1;
    let f = 2 * u - 1;
    u -= 1;
    let d = new Array(f).fill(0), g = 0;
    return c.forEach((v) => {
      let w = v.pos + u;
      d[w] += v.weight;
      let b = 0;
      for (; w > 0; ) w % 2 && (b += d[w + 1]), w = w - 1 >> 1, d[w] += v.weight;
      g += v.weight * b;
    }), g;
  }
}), Bm = we((e, t) => {
  t.exports = n;
  function n(r, o = []) {
    return o.map((i) => {
      let s = r.inEdges(i);
      if (s.length) {
        let a = s.reduce((l, c) => {
          let u = r.edge(c), f = r.node(c.v);
          return { sum: l.sum + u.weight * f.order, weight: l.weight + u.weight };
        }, { sum: 0, weight: 0 });
        return { v: i, barycenter: a.sum / a.weight, weight: a.weight };
      } else return { v: i };
    });
  }
}), Km = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(s, a) {
    let l = {};
    s.forEach((u, f) => {
      let d = l[u.v] = { indegree: 0, in: [], out: [], vs: [u.v], i: f };
      u.barycenter !== void 0 && (d.barycenter = u.barycenter, d.weight = u.weight);
    }), a.edges().forEach((u) => {
      let f = l[u.v], d = l[u.w];
      f !== void 0 && d !== void 0 && (d.indegree++, f.out.push(l[u.w]));
    });
    let c = Object.values(l).filter((u) => !u.indegree);
    return o(c);
  }
  function o(s) {
    let a = [];
    function l(u) {
      return (f) => {
        f.merged || (f.barycenter === void 0 || u.barycenter === void 0 || f.barycenter >= u.barycenter) && i(u, f);
      };
    }
    function c(u) {
      return (f) => {
        f.in.push(u), --f.indegree === 0 && s.push(f);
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
}), Ym = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(s, a) {
    let l = n.partition(s, (b) => Object.hasOwn(b, "barycenter")), c = l.lhs, u = l.rhs.sort((b, M) => M.i - b.i), f = [], d = 0, g = 0, v = 0;
    c.sort(i(!!a)), v = o(f, u, v), c.forEach((b) => {
      v += b.vs.length, f.push(b.vs), d += b.barycenter * b.weight, g += b.weight, v = o(f, u, v);
    });
    let w = { vs: f.flat(!0) };
    return g && (w.barycenter = d / g, w.weight = g), w;
  }
  function o(s, a, l) {
    let c;
    for (; a.length && (c = a[a.length - 1]).i <= l; ) a.pop(), s.push(c.vs), l++;
    return l;
  }
  function i(s) {
    return (a, l) => a.barycenter < l.barycenter ? -1 : a.barycenter > l.barycenter ? 1 : s ? l.i - a.i : a.i - l.i;
  }
}), Zm = we((e, t) => {
  var n = Bm(), r = Km(), o = Ym();
  t.exports = i;
  function i(l, c, u, f) {
    let d = l.children(c), g = l.node(c), v = g ? g.borderLeft : void 0, w = g ? g.borderRight : void 0, b = {};
    v && (d = d.filter((y) => y !== v && y !== w));
    let M = n(l, d);
    M.forEach((y) => {
      if (l.children(y.v).length) {
        let D = i(l, y.v, u, f);
        b[y.v] = D, Object.hasOwn(D, "barycenter") && a(y, D);
      }
    });
    let I = r(M, u);
    s(I, b);
    let O = o(I, f);
    if (v && (O.vs = [v, O.vs, w].flat(!0), l.predecessors(v).length)) {
      let y = l.node(l.predecessors(v)[0]), D = l.node(l.predecessors(w)[0]);
      Object.hasOwn(O, "barycenter") || (O.barycenter = 0, O.weight = 0), O.barycenter = (O.barycenter * O.weight + y.order + D.order) / (O.weight + 2), O.weight += 2;
    }
    return O;
  }
  function s(l, c) {
    l.forEach((u) => {
      u.vs = u.vs.flatMap((f) => c[f] ? c[f].vs : f);
    });
  }
  function a(l, c) {
    l.barycenter !== void 0 ? (l.barycenter = (l.barycenter * l.weight + c.barycenter * c.weight) / (l.weight + c.weight), l.weight += c.weight) : (l.barycenter = c.barycenter, l.weight = c.weight);
  }
}), Wm = we((e, t) => {
  var n = wt().Graph, r = Ce();
  t.exports = o;
  function o(s, a, l, c) {
    c || (c = s.nodes());
    let u = i(s), f = new n({ compound: !0 }).setGraph({ root: u }).setDefaultNodeLabel((d) => s.node(d));
    return c.forEach((d) => {
      let g = s.node(d), v = s.parent(d);
      (g.rank === a || g.minRank <= a && a <= g.maxRank) && (f.setNode(d), f.setParent(d, v || u), s[l](d).forEach((w) => {
        let b = w.v === d ? w.w : w.v, M = f.edge(b, d), I = M !== void 0 ? M.weight : 0;
        f.setEdge(b, d, { weight: s.edge(w).weight + I });
      }), Object.hasOwn(g, "minRank") && f.setNode(d, { borderLeft: g.borderLeft[a], borderRight: g.borderRight[a] }));
    }), f;
  }
  function i(s) {
    for (var a; s.hasNode(a = r.uniqueId("_root")); ) ;
    return a;
  }
}), Xm = we((e, t) => {
  t.exports = n;
  function n(r, o, i) {
    let s = {}, a;
    i.forEach((l) => {
      let c = r.parent(l), u, f;
      for (; c; ) {
        if (u = r.parent(c), u ? (f = s[u], s[u] = c) : (f = a, a = c), f && f !== c) {
          o.setEdge(f, c);
          return;
        }
        c = u;
      }
    });
  }
}), Gm = we((e, t) => {
  var n = Fm(), r = jm(), o = Zm(), i = Wm(), s = Xm(), a = wt().Graph, l = Ce();
  t.exports = c;
  function c(g, v = {}) {
    if (typeof v.customOrder == "function") {
      v.customOrder(g, c);
      return;
    }
    let w = l.maxRank(g), b = u(g, l.range(1, w + 1), "inEdges"), M = u(g, l.range(w - 1, -1, -1), "outEdges"), I = n(g);
    if (d(g, I), v.disableOptimalOrderHeuristic) return;
    let O = Number.POSITIVE_INFINITY, y, D = v.constraints || [];
    for (let z = 0, B = 0; B < 4; ++z, ++B) {
      f(z % 2 ? b : M, z % 4 >= 2, D), I = l.buildLayerMatrix(g);
      let F = r(g, I);
      F < O ? (B = 0, y = Object.assign({}, I), O = F) : F === O && (y = structuredClone(I));
    }
    d(g, y);
  }
  function u(g, v, w) {
    let b = /* @__PURE__ */ new Map(), M = (I, O) => {
      b.has(I) || b.set(I, []), b.get(I).push(O);
    };
    for (let I of g.nodes()) {
      let O = g.node(I);
      if (typeof O.rank == "number" && M(O.rank, I), typeof O.minRank == "number" && typeof O.maxRank == "number") for (let y = O.minRank; y <= O.maxRank; y++) y !== O.rank && M(y, I);
    }
    return v.map(function(I) {
      return i(g, I, w, b.get(I) || []);
    });
  }
  function f(g, v, w) {
    let b = new a();
    g.forEach(function(M) {
      w.forEach((y) => b.setEdge(y.left, y.right));
      let I = M.graph().root, O = o(M, I, b, v);
      O.vs.forEach((y, D) => M.node(y).order = D), s(M, b, O.vs);
    });
  }
  function d(g, v) {
    Object.values(v).forEach((w) => w.forEach((b, M) => g.node(b).order = M));
  }
}), qm = we((e, t) => {
  var n = wt().Graph, r = Ce();
  t.exports = { positionX: w, findType1Conflicts: o, findType2Conflicts: i, addConflict: a, hasConflict: l, verticalAlignment: c, horizontalCompaction: u, alignCoordinates: g, findSmallestWidthAlignment: d, balance: v };
  function o(I, O) {
    let y = {};
    function D(z, B) {
      let F = 0, Z = 0, H = z.length, k = B[B.length - 1];
      return B.forEach((x, E) => {
        let p = s(I, x), S = p ? I.node(p).order : H;
        (p || x === k) && (B.slice(Z, E + 1).forEach((m) => {
          I.predecessors(m).forEach((N) => {
            let A = I.node(N), R = A.order;
            (R < F || S < R) && !(A.dummy && I.node(m).dummy) && a(y, N, m);
          });
        }), Z = E + 1, F = S);
      }), B;
    }
    return O.length && O.reduce(D), y;
  }
  function i(I, O) {
    let y = {};
    function D(B, F, Z, H, k) {
      let x;
      r.range(F, Z).forEach((E) => {
        x = B[E], I.node(x).dummy && I.predecessors(x).forEach((p) => {
          let S = I.node(p);
          S.dummy && (S.order < H || S.order > k) && a(y, p, x);
        });
      });
    }
    function z(B, F) {
      let Z = -1, H, k = 0;
      return F.forEach((x, E) => {
        if (I.node(x).dummy === "border") {
          let p = I.predecessors(x);
          p.length && (H = I.node(p[0]).order, D(F, k, E, Z, H), k = E, Z = H);
        }
        D(F, k, F.length, H, B.length);
      }), F;
    }
    return O.length && O.reduce(z), y;
  }
  function s(I, O) {
    if (I.node(O).dummy) return I.predecessors(O).find((y) => I.node(y).dummy);
  }
  function a(I, O, y) {
    if (O > y) {
      let z = O;
      O = y, y = z;
    }
    let D = I[O];
    D || (I[O] = D = {}), D[y] = !0;
  }
  function l(I, O, y) {
    if (O > y) {
      let D = O;
      O = y, y = D;
    }
    return !!I[O] && Object.hasOwn(I[O], y);
  }
  function c(I, O, y, D) {
    let z = {}, B = {}, F = {};
    return O.forEach((Z) => {
      Z.forEach((H, k) => {
        z[H] = H, B[H] = H, F[H] = k;
      });
    }), O.forEach((Z) => {
      let H = -1;
      Z.forEach((k) => {
        let x = D(k);
        if (x.length) {
          x = x.sort((p, S) => F[p] - F[S]);
          let E = (x.length - 1) / 2;
          for (let p = Math.floor(E), S = Math.ceil(E); p <= S; ++p) {
            let m = x[p];
            B[k] === k && H < F[m] && !l(y, k, m) && (B[m] = k, B[k] = z[k] = z[m], H = F[m]);
          }
        }
      });
    }), { root: z, align: B };
  }
  function u(I, O, y, D, z) {
    let B = {}, F = f(I, O, y, z), Z = z ? "borderLeft" : "borderRight";
    function H(E, p) {
      let S = F.nodes().slice(), m = {}, N = S.pop();
      for (; N; ) {
        if (m[N]) E(N);
        else {
          m[N] = !0, S.push(N);
          for (let A of p(N)) S.push(A);
        }
        N = S.pop();
      }
    }
    function k(E) {
      B[E] = F.inEdges(E).reduce((p, S) => Math.max(p, B[S.v] + F.edge(S)), 0);
    }
    function x(E) {
      let p = F.outEdges(E).reduce((m, N) => Math.min(m, B[N.w] - F.edge(N)), Number.POSITIVE_INFINITY), S = I.node(E);
      p !== Number.POSITIVE_INFINITY && S.borderType !== Z && (B[E] = Math.max(B[E], p));
    }
    return H(k, F.predecessors.bind(F)), H(x, F.successors.bind(F)), Object.keys(D).forEach((E) => B[E] = B[y[E]]), B;
  }
  function f(I, O, y, D) {
    let z = new n(), B = I.graph(), F = b(B.nodesep, B.edgesep, D);
    return O.forEach((Z) => {
      let H;
      Z.forEach((k) => {
        let x = y[k];
        if (z.setNode(x), H) {
          var E = y[H], p = z.edge(E, x);
          z.setEdge(E, x, Math.max(F(I, k, H), p || 0));
        }
        H = k;
      });
    }), z;
  }
  function d(I, O) {
    return Object.values(O).reduce((y, D) => {
      let z = Number.NEGATIVE_INFINITY, B = Number.POSITIVE_INFINITY;
      Object.entries(D).forEach(([Z, H]) => {
        let k = M(I, Z) / 2;
        z = Math.max(H + k, z), B = Math.min(H - k, B);
      });
      let F = z - B;
      return F < y[0] && (y = [F, D]), y;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function g(I, O) {
    let y = Object.values(O), D = r.applyWithChunking(Math.min, y), z = r.applyWithChunking(Math.max, y);
    ["u", "d"].forEach((B) => {
      ["l", "r"].forEach((F) => {
        let Z = B + F, H = I[Z];
        if (H === O) return;
        let k = Object.values(H), x = D - r.applyWithChunking(Math.min, k);
        F !== "l" && (x = z - r.applyWithChunking(Math.max, k)), x && (I[Z] = r.mapValues(H, (E) => E + x));
      });
    });
  }
  function v(I, O) {
    return r.mapValues(I.ul, (y, D) => {
      if (O) return I[O.toLowerCase()][D];
      {
        let z = Object.values(I).map((B) => B[D]).sort((B, F) => B - F);
        return (z[1] + z[2]) / 2;
      }
    });
  }
  function w(I) {
    let O = r.buildLayerMatrix(I), y = Object.assign(o(I, O), i(I, O)), D = {}, z;
    ["u", "d"].forEach((F) => {
      z = F === "u" ? O : Object.values(O).reverse(), ["l", "r"].forEach((Z) => {
        Z === "r" && (z = z.map((E) => Object.values(E).reverse()));
        let H = (F === "u" ? I.predecessors : I.successors).bind(I), k = c(I, z, y, H), x = u(I, z, k.root, k.align, Z === "r");
        Z === "r" && (x = r.mapValues(x, (E) => -E)), D[F + Z] = x;
      });
    });
    let B = d(I, D);
    return g(D, B), v(D, I.graph().align);
  }
  function b(I, O, y) {
    return (D, z, B) => {
      let F = D.node(z), Z = D.node(B), H = 0, k;
      if (H += F.width / 2, Object.hasOwn(F, "labelpos")) switch (F.labelpos.toLowerCase()) {
        case "l":
          k = -F.width / 2;
          break;
        case "r":
          k = F.width / 2;
          break;
      }
      if (k && (H += y ? k : -k), k = 0, H += (F.dummy ? O : I) / 2, H += (Z.dummy ? O : I) / 2, H += Z.width / 2, Object.hasOwn(Z, "labelpos")) switch (Z.labelpos.toLowerCase()) {
        case "l":
          k = Z.width / 2;
          break;
        case "r":
          k = -Z.width / 2;
          break;
      }
      return k && (H += y ? k : -k), k = 0, H;
    };
  }
  function M(I, O) {
    return I.node(O).width;
  }
}), Um = we((e, t) => {
  var n = Ce(), r = qm().positionX;
  t.exports = o;
  function o(s) {
    s = n.asNonCompoundGraph(s), i(s), Object.entries(r(s)).forEach(([a, l]) => s.node(a).x = l);
  }
  function i(s) {
    let a = n.buildLayerMatrix(s), l = s.graph().ranksep, c = s.graph().rankalign, u = 0;
    a.forEach((f) => {
      let d = f.reduce((g, v) => {
        let w = s.node(v).height;
        return g > w ? g : w;
      }, 0);
      f.forEach((g) => {
        let v = s.node(g);
        c === "top" ? v.y = u + v.height / 2 : c === "bottom" ? v.y = u + d - v.height / 2 : v.y = u + d / 2;
      }), u += d + l;
    });
  }
}), Qm = we((e, t) => {
  var n = Am(), r = Tm(), o = zm(), i = Ce().normalizeRanks, s = Rm(), a = Ce().removeEmptyRanks, l = Lm(), c = Hm(), u = Vm(), f = Gm(), d = Um(), g = Ce(), v = wt().Graph;
  t.exports = w;
  function w(_, P = {}) {
    let L = P.debugTiming ? g.time : g.notime;
    return L("layout", () => {
      let j = L("  buildLayoutGraph", () => H(_));
      return L("  runLayout", () => b(j, L, P)), L("  updateInputGraph", () => M(_, j)), j;
    });
  }
  function b(_, P, L) {
    P("    makeSpaceForEdgeLabels", () => k(_)), P("    removeSelfEdges", () => V(_)), P("    acyclic", () => n.run(_)), P("    nestingGraph.run", () => l.run(_)), P("    rank", () => o(g.asNonCompoundGraph(_))), P("    injectEdgeLabelProxies", () => x(_)), P("    removeEmptyRanks", () => a(_)), P("    nestingGraph.cleanup", () => l.cleanup(_)), P("    normalizeRanks", () => i(_)), P("    assignRankMinMax", () => E(_)), P("    removeEdgeLabelProxies", () => p(_)), P("    normalize.run", () => r.run(_)), P("    parentDummyChains", () => s(_)), P("    addBorderSegments", () => c(_)), P("    order", () => f(_, L)), P("    insertSelfEdges", () => K(_)), P("    adjustCoordinateSystem", () => u.adjust(_)), P("    position", () => d(_)), P("    positionSelfEdges", () => Y(_)), P("    removeBorderNodes", () => R(_)), P("    normalize.undo", () => r.undo(_)), P("    fixupEdgeLabelCoords", () => N(_)), P("    undoCoordinateSystem", () => u.undo(_)), P("    translateGraph", () => S(_)), P("    assignNodeIntersects", () => m(_)), P("    reversePoints", () => A(_)), P("    acyclic.undo", () => n.undo(_));
  }
  function M(_, P) {
    _.nodes().forEach((L) => {
      let j = _.node(L), X = P.node(L);
      j && (j.x = X.x, j.y = X.y, j.order = X.order, j.rank = X.rank, P.children(L).length && (j.width = X.width, j.height = X.height));
    }), _.edges().forEach((L) => {
      let j = _.edge(L), X = P.edge(L);
      j.points = X.points, Object.hasOwn(X, "x") && (j.x = X.x, j.y = X.y);
    }), _.graph().width = P.graph().width, _.graph().height = P.graph().height;
  }
  var I = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], O = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb", rankalign: "center" }, y = ["acyclicer", "ranker", "rankdir", "align", "rankalign"], D = ["width", "height", "rank"], z = { width: 0, height: 0 }, B = ["minlen", "weight", "width", "height", "labeloffset"], F = { minlen: 1, weight: 1, width: 0, height: 0, labeloffset: 10, labelpos: "r" }, Z = ["labelpos"];
  function H(_) {
    let P = new v({ multigraph: !0, compound: !0 }), L = C(_.graph());
    return P.setGraph(Object.assign({}, O, W(L, I), g.pick(L, y))), _.nodes().forEach((j) => {
      let X = C(_.node(j)), U = W(X, D);
      Object.keys(z).forEach((Q) => {
        U[Q] === void 0 && (U[Q] = z[Q]);
      }), P.setNode(j, U), P.setParent(j, _.parent(j));
    }), _.edges().forEach((j) => {
      let X = C(_.edge(j));
      P.setEdge(j, Object.assign({}, F, W(X, B), g.pick(X, Z)));
    }), P;
  }
  function k(_) {
    let P = _.graph();
    P.ranksep /= 2, _.edges().forEach((L) => {
      let j = _.edge(L);
      j.minlen *= 2, j.labelpos.toLowerCase() !== "c" && (P.rankdir === "TB" || P.rankdir === "BT" ? j.width += j.labeloffset : j.height += j.labeloffset);
    });
  }
  function x(_) {
    _.edges().forEach((P) => {
      let L = _.edge(P);
      if (L.width && L.height) {
        let j = _.node(P.v), X = { rank: (_.node(P.w).rank - j.rank) / 2 + j.rank, e: P };
        g.addDummyNode(_, "edge-proxy", X, "_ep");
      }
    });
  }
  function E(_) {
    let P = 0;
    _.nodes().forEach((L) => {
      let j = _.node(L);
      j.borderTop && (j.minRank = _.node(j.borderTop).rank, j.maxRank = _.node(j.borderBottom).rank, P = Math.max(P, j.maxRank));
    }), _.graph().maxRank = P;
  }
  function p(_) {
    _.nodes().forEach((P) => {
      let L = _.node(P);
      L.dummy === "edge-proxy" && (_.edge(L.e).labelRank = L.rank, _.removeNode(P));
    });
  }
  function S(_) {
    let P = Number.POSITIVE_INFINITY, L = 0, j = Number.POSITIVE_INFINITY, X = 0, U = _.graph(), Q = U.marginx || 0, le = U.marginy || 0;
    function me(be) {
      let xe = be.x, He = be.y, ct = be.width, ye = be.height;
      P = Math.min(P, xe - ct / 2), L = Math.max(L, xe + ct / 2), j = Math.min(j, He - ye / 2), X = Math.max(X, He + ye / 2);
    }
    _.nodes().forEach((be) => me(_.node(be))), _.edges().forEach((be) => {
      let xe = _.edge(be);
      Object.hasOwn(xe, "x") && me(xe);
    }), P -= Q, j -= le, _.nodes().forEach((be) => {
      let xe = _.node(be);
      xe.x -= P, xe.y -= j;
    }), _.edges().forEach((be) => {
      let xe = _.edge(be);
      xe.points.forEach((He) => {
        He.x -= P, He.y -= j;
      }), Object.hasOwn(xe, "x") && (xe.x -= P), Object.hasOwn(xe, "y") && (xe.y -= j);
    }), U.width = L - P + Q, U.height = X - j + le;
  }
  function m(_) {
    _.edges().forEach((P) => {
      let L = _.edge(P), j = _.node(P.v), X = _.node(P.w), U, Q;
      L.points ? (U = L.points[0], Q = L.points[L.points.length - 1]) : (L.points = [], U = X, Q = j), L.points.unshift(g.intersectRect(j, U)), L.points.push(g.intersectRect(X, Q));
    });
  }
  function N(_) {
    _.edges().forEach((P) => {
      let L = _.edge(P);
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
  function A(_) {
    _.edges().forEach((P) => {
      let L = _.edge(P);
      L.reversed && L.points.reverse();
    });
  }
  function R(_) {
    _.nodes().forEach((P) => {
      if (_.children(P).length) {
        let L = _.node(P), j = _.node(L.borderTop), X = _.node(L.borderBottom), U = _.node(L.borderLeft[L.borderLeft.length - 1]), Q = _.node(L.borderRight[L.borderRight.length - 1]);
        L.width = Math.abs(Q.x - U.x), L.height = Math.abs(X.y - j.y), L.x = U.x + L.width / 2, L.y = j.y + L.height / 2;
      }
    }), _.nodes().forEach((P) => {
      _.node(P).dummy === "border" && _.removeNode(P);
    });
  }
  function V(_) {
    _.edges().forEach((P) => {
      if (P.v === P.w) {
        var L = _.node(P.v);
        L.selfEdges || (L.selfEdges = []), L.selfEdges.push({ e: P, label: _.edge(P) }), _.removeEdge(P);
      }
    });
  }
  function K(_) {
    var P = g.buildLayerMatrix(_);
    P.forEach((L) => {
      var j = 0;
      L.forEach((X, U) => {
        var Q = _.node(X);
        Q.order = U + j, (Q.selfEdges || []).forEach((le) => {
          g.addDummyNode(_, "selfedge", { width: le.label.width, height: le.label.height, rank: Q.rank, order: U + ++j, e: le.e, label: le.label }, "_se");
        }), delete Q.selfEdges;
      });
    });
  }
  function Y(_) {
    _.nodes().forEach((P) => {
      var L = _.node(P);
      if (L.dummy === "selfedge") {
        var j = _.node(L.e.v), X = j.x + j.width / 2, U = j.y, Q = L.x - X, le = j.height / 2;
        _.setEdge(L.e, L.label), _.removeNode(P), L.label.points = [{ x: X + 2 * Q / 3, y: U - le }, { x: X + 5 * Q / 6, y: U - le }, { x: X + Q, y: U }, { x: X + 5 * Q / 6, y: U + le }, { x: X + 2 * Q / 3, y: U + le }], L.label.x = L.x, L.label.y = L.y;
      }
    });
  }
  function W(_, P) {
    return g.mapValues(g.pick(_, P), Number);
  }
  function C(_) {
    var P = {};
    return _ && Object.entries(_).forEach(([L, j]) => {
      typeof L == "string" && (L = L.toLowerCase()), P[L] = j;
    }), P;
  }
}), Jm = we((e, t) => {
  var n = Ce(), r = wt().Graph;
  t.exports = { debugOrdering: o };
  function o(i) {
    let s = n.buildLayerMatrix(i), a = new r({ compound: !0, multigraph: !0 }).setGraph({});
    return i.nodes().forEach((l) => {
      a.setNode(l, { label: l }), a.setParent(l, "layer" + i.node(l).rank);
    }), i.edges().forEach((l) => a.setEdge(l.v, l.w, {}, l.name)), s.forEach((l, c) => {
      let u = "layer" + c;
      a.setNode(u, { rank: "same" }), l.reduce((f, d) => (a.setEdge(f, d, { style: "invis" }), d));
    }), a;
  }
}), $m = we((e, t) => {
  t.exports = "2.0.4";
}), e0 = we((e, t) => {
  t.exports = { graphlib: wt(), layout: Qm(), debug: Jm(), util: { time: Ce().time, notime: Ce().notime }, version: $m() };
});
const ta = e0();
const Lo = 60, lc = 120, t0 = 320, n0 = 8, r0 = 28;
function o0(e) {
  const t = String(e?.data?.label ?? e?.id ?? ""), n = Math.ceil(t.length * n0 + r0);
  return Math.max(lc, Math.min(t0, n));
}
function i0(e, t) {
  const n = new ta.graphlib.Graph();
  n.setDefaultEdgeLabel(() => ({})), n.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 80 });
  const r = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = o0(s);
    r.set(s.id, { width: a, height: Lo }), n.setNode(s.id, { width: a, height: Lo });
  }
  for (const s of t)
    n.setEdge(s.source, s.target);
  ta.layout(n);
  const o = e.map((s) => {
    const a = n.node(s.id), l = r.get(s.id) ?? {
      width: lc,
      height: Lo
    };
    return {
      ...s,
      position: {
        x: a.x - l.width / 2,
        y: a.y - l.height / 2
      },
      width: l.width
    };
  }), i = t.map((s) => ({
    ...s,
    type: "smoothstep",
    animated: !1,
    markerEnd: { type: "arrowclosed" }
  }));
  return { nodes: o, edges: i };
}
var s0 = /* @__PURE__ */ ne("<!> <!>", 1), a0 = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj">Node Details</h3> <p class="muted svelte-x6yabj">Click a node to inspect cached metadata and artifact information.</p> <p class="muted svelte-x6yabj">For rich data previews, use `runtime.tap()` or `runtime.peek()` in a Marimo cell.</p>', 1), l0 = /* @__PURE__ */ ne("<p><strong>Inputs:</strong> </p>"), c0 = /* @__PURE__ */ ne('<p class="doc svelte-x6yabj"> </p>'), u0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Returns</dt> <dd class="svelte-x6yabj"> </dd>', 1), d0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Artifact type</dt> <dd class="svelte-x6yabj"> </dd>', 1), f0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Serializer</dt> <dd class="svelte-x6yabj"> </dd>', 1), h0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cache entries</dt> <dd class="svelte-x6yabj"> </dd>', 1), g0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Last run</dt> <dd class="svelte-x6yabj"> </dd>', 1), v0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cached at</dt> <dd class="svelte-x6yabj"> </dd>', 1), p0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">File path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), m0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), y0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Extension</dt> <dd class="svelte-x6yabj"> </dd>', 1), _0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">MIME</dt> <dd class="svelte-x6yabj"> </dd>', 1), w0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Size</dt> <dd class="svelte-x6yabj"> </dd>', 1), b0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Rows</dt> <dd class="svelte-x6yabj"> </dd>', 1), x0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Files</dt> <dd class="svelte-x6yabj"> </dd>', 1), E0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Directories</dt> <dd class="svelte-x6yabj"> </dd>', 1), k0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Items</dt> <dd class="svelte-x6yabj"> </dd>', 1), N0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Error</dt> <dd class="svelte-x6yabj"> </dd>', 1), S0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Summary</dt> <dd class="svelte-x6yabj"> </dd>', 1), C0 = /* @__PURE__ */ ne('<dl class="svelte-x6yabj"><dt class="svelte-x6yabj">Status</dt> <dd class="svelte-x6yabj"> </dd> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!></dl>'), M0 = /* @__PURE__ */ ne('<div class="schema-row svelte-x6yabj"><span> </span> <span> </span></div>'), I0 = /* @__PURE__ */ ne('<div class="schema-list svelte-x6yabj"></div>'), O0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No schema is available for this node.</p>'), P0 = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"> </code></pre>'), A0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No preview available. Run the pipeline first with <code>f.tap_all()</code>.</p>'), T0 = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"><!></code></pre>'), D0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">Source code is not available for this node.</p>'), z0 = /* @__PURE__ */ ne('<div class="detail-tabs svelte-x6yabj"><button type="button">Summary</button> <button type="button">Schema</button> <button type="button">Preview</button> <button type="button">Code</button></div> <!>', 1), R0 = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj"> </h3> <p class="type-chip svelte-x6yabj"> </p> <!> <!> <!>', 1), L0 = /* @__PURE__ */ ne('<div><div class="dag-container svelte-x6yabj"><!></div> <div class="details-shell svelte-x6yabj"><div class="resize-handle svelte-x6yabj" role="separator" aria-label="Resize details panel" aria-orientation="vertical"></div> <aside class="details-panel svelte-x6yabj"><!></aside></div></div>');
function H0(e, t) {
  he(t, !0);
  function n() {
    const m = document.body?.getAttribute("data-md-color-scheme");
    return m === "slate" ? "dark" : m ? "light" : window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  let r = /* @__PURE__ */ ue(pt(n()));
  Ze(() => {
    if (typeof window > "u") return;
    const m = new MutationObserver(() => {
      G(r, n(), !0);
    }), N = document.body;
    N && m.observe(N, { attributes: !0, attributeFilter: ["data-md-color-scheme"] });
    const A = window.matchMedia?.("(prefers-color-scheme: dark)"), R = () => {
      G(r, n(), !0);
    };
    return A?.addEventListener("change", R), () => {
      m.disconnect(), A?.removeEventListener("change", R);
    };
  });
  const o = { source: Cm, flow: Im };
  let i = /* @__PURE__ */ T(() => t.bindings.get("chart_height") ?? 500), s = /* @__PURE__ */ ue(pt([])), a = /* @__PURE__ */ ue(pt([])), l = /* @__PURE__ */ ue(null), c = /* @__PURE__ */ ue("summary"), u = /* @__PURE__ */ ue(600), f = /* @__PURE__ */ ue(!1), d = /* @__PURE__ */ ue(null);
  Ze(() => {
    const m = t.bindings.get("graph_nodes") ?? [], N = t.bindings.get("graph_edges") ?? [], A = i0(m, N), R = new Map(We(() => h(s)).map((V) => [V.id, V.position]));
    G(
      s,
      A.nodes.map((V) => {
        const K = R.get(V.id);
        return K ? { ...V, position: K } : V;
      }),
      !0
    ), G(a, A.edges, !0);
  }), Ze(() => {
    h(l) && !h(s).some((m) => m.id === h(l)) && G(l, null);
  }), Ze(() => {
    h(l), G(c, "summary");
  });
  let g = /* @__PURE__ */ T(() => h(l) ? h(s).find((m) => m.id === h(l)) ?? null : null), v = /* @__PURE__ */ T(() => h(g)?.data?.details ?? null);
  function w({ node: m }) {
    G(l, m.id, !0);
  }
  function b() {
    G(l, null);
  }
  function M(m) {
    if (m == null || Number.isNaN(m)) return "";
    const N = Number(m);
    return !Number.isFinite(N) || N < 1024 ? `${Math.round(N)} B` : N < 1024 * 1024 ? `${(N / 1024).toFixed(1)} KB` : N < 1024 * 1024 * 1024 ? `${(N / (1024 * 1024)).toFixed(1)} MB` : `${(N / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
  function I(m) {
    return String(m).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }
  function O(m) {
    let N = I(m);
    return N = N.replace(/(^\s*(def|class)\s+[A-Za-z_][A-Za-z0-9_]*)/gm, "<span class=py-keyword>$1</span>"), N = N.replace(/(^\s*#.*$)/gm, "<span class=py-comment>$1</span>"), N = N.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g, "<span class=py-string>$1</span>"), N;
  }
  function y(m, N, A) {
    return Math.max(N, Math.min(A, m));
  }
  function D(m) {
    if (typeof window > "u" || window.matchMedia?.("(max-width: 980px)").matches) return;
    m.preventDefault(), m.stopPropagation();
    const N = m.clientX, A = h(u);
    G(f, !0);
    const R = (K) => {
      const Y = h(d)?.clientWidth ?? window.innerWidth, W = 360, C = Math.max(440, Y - 260), _ = A + (N - K.clientX);
      G(u, y(_, W, C), !0);
    }, V = () => {
      G(f, !1), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", V);
    };
    window.addEventListener("pointermove", R), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", V);
  }
  var z = L0();
  let B;
  var F = te(z), Z = te(F);
  om(Z, {
    get nodeTypes() {
      return o;
    },
    get colorMode() {
      return h(r);
    },
    fitView: !0,
    nodesDraggable: !0,
    nodesConnectable: !1,
    elementsSelectable: !0,
    onnodeclick: w,
    onpaneclick: b,
    get nodes() {
      return h(s);
    },
    set nodes(m) {
      G(s, m, !0);
    },
    get edges() {
      return h(a);
    },
    set edges(m) {
      G(a, m, !0);
    },
    children: (m, N) => {
      var A = s0(), R = oe(A);
      Nm(R, {});
      var V = J(R, 2);
      ym(V, {}), q(m, A);
    },
    $$slots: { default: !0 }
  });
  var H = J(F, 2), k = te(H);
  k.__pointerdown = D;
  var x = J(k, 2), E = te(x);
  {
    var p = (m) => {
      var N = a0();
      q(m, N);
    }, S = (m) => {
      var N = R0(), A = oe(N), R = te(A), V = J(A, 2), K = te(V), Y = J(V, 2);
      {
        var W = (j) => {
          var X = l0(), U = J(te(X));
          ie((Q) => ce(U, ` ${Q ?? ""}`), [() => h(g).data.inputs.join(", ")]), q(j, X);
        };
        se(Y, (j) => {
          h(g).data.inputs?.length && j(W);
        });
      }
      var C = J(Y, 2);
      {
        var _ = (j) => {
          var X = c0(), U = te(X);
          ie(() => ce(U, h(g).data.docstring)), q(j, X);
        };
        se(C, (j) => {
          h(g).data.docstring && j(_);
        });
      }
      var P = J(C, 2);
      {
        var L = (j) => {
          var X = z0(), U = oe(X), Q = te(U);
          Q.__click = () => G(c, "summary");
          let le;
          var me = J(Q, 2);
          me.__click = () => G(c, "schema");
          let be;
          var xe = J(me, 2);
          xe.__click = () => G(c, "preview");
          let He;
          var ct = J(xe, 2);
          ct.__click = () => G(c, "code");
          let ye;
          var Me = J(U, 2);
          {
            var ut = (Ge) => {
              var dt = C0(), Et = J(te(dt), 2), No = te(Et), Ir = J(Et, 2);
              {
                var Zt = (ee) => {
                  var re = u0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).return_annotation)), q(ee, re);
                };
                se(Ir, (ee) => {
                  h(v).return_annotation && ee(Zt);
                });
              }
              var Wt = J(Ir, 2);
              {
                var Qn = (ee) => {
                  var re = d0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).artifact_type)), q(ee, re);
                };
                se(Wt, (ee) => {
                  h(v).artifact_type && ee(Qn);
                });
              }
              var Mn = J(Wt, 2);
              {
                var Jn = (ee) => {
                  var re = f0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).serializer_key)), q(ee, re);
                };
                se(Mn, (ee) => {
                  h(v).serializer_key && ee(Jn);
                });
              }
              var Le = J(Mn, 2);
              {
                var et = (ee) => {
                  var re = h0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).cache_entry_count)), q(ee, re);
                };
                se(Le, (ee) => {
                  h(v).cache_entry_count != null && ee(et);
                });
              }
              var Xt = J(Le, 2);
              {
                var Gt = (ee) => {
                  var re = g0(), ve = J(oe(re), 2), pe = te(ve);
                  ie((cn) => ce(pe, cn), [
                    () => h(v).last_elapsed_seconds < 0.01 ? "<10ms" : h(v).last_elapsed_seconds < 1 ? `${(h(v).last_elapsed_seconds * 1e3).toFixed(0)}ms` : `${h(v).last_elapsed_seconds.toFixed(2)}s`
                  ]), q(ee, re);
                };
                se(Xt, (ee) => {
                  h(v).last_elapsed_seconds != null && ee(Gt);
                });
              }
              var Tt = J(Xt, 2);
              {
                var Ie = (ee) => {
                  var re = v0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).cache_created_at)), q(ee, re);
                };
                se(Tt, (ee) => {
                  h(v).cache_created_at && ee(Ie);
                });
              }
              var Fe = J(Tt, 2);
              {
                var an = (ee) => {
                  var re = p0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).path)), q(ee, re);
                }, ln = (ee) => {
                  var re = Pe(), ve = oe(re);
                  {
                    var pe = (cn) => {
                      var ts = m0(), _c = J(oe(ts), 2), wc = te(_c);
                      ie(() => ce(wc, h(v).path)), q(cn, ts);
                    };
                    se(
                      ve,
                      (cn) => {
                        h(v).path && cn(pe);
                      },
                      !0
                    );
                  }
                  q(ee, re);
                };
                se(Fe, (ee) => {
                  h(v).artifact_type === "file" && h(v).path ? ee(an) : ee(ln, !1);
                });
              }
              var Xi = J(Fe, 2);
              {
                var cc = (ee) => {
                  var re = y0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).extension)), q(ee, re);
                };
                se(Xi, (ee) => {
                  h(v).extension && ee(cc);
                });
              }
              var Gi = J(Xi, 2);
              {
                var uc = (ee) => {
                  var re = _0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).mime_type)), q(ee, re);
                };
                se(Gi, (ee) => {
                  h(v).mime_type && ee(uc);
                });
              }
              var qi = J(Gi, 2);
              {
                var dc = (ee) => {
                  var re = w0(), ve = J(oe(re), 2), pe = te(ve);
                  ie((cn) => ce(pe, `${cn ?? ""} (${h(v).size_bytes ?? ""} bytes)`), [() => M(h(v).size_bytes)]), q(ee, re);
                };
                se(qi, (ee) => {
                  h(v).size_bytes != null && ee(dc);
                });
              }
              var Ui = J(qi, 2);
              {
                var fc = (ee) => {
                  var re = b0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).row_count)), q(ee, re);
                };
                se(Ui, (ee) => {
                  h(v).row_count != null && ee(fc);
                });
              }
              var Qi = J(Ui, 2);
              {
                var hc = (ee) => {
                  var re = x0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).file_count)), q(ee, re);
                };
                se(Qi, (ee) => {
                  h(v).file_count != null && ee(hc);
                });
              }
              var Ji = J(Qi, 2);
              {
                var gc = (ee) => {
                  var re = E0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).directory_count)), q(ee, re);
                };
                se(Ji, (ee) => {
                  h(v).directory_count != null && ee(gc);
                });
              }
              var $i = J(Ji, 2);
              {
                var vc = (ee) => {
                  var re = k0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).item_count)), q(ee, re);
                };
                se($i, (ee) => {
                  h(v).item_count != null && ee(vc);
                });
              }
              var es = J($i, 2);
              {
                var pc = (ee) => {
                  var re = N0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).source_error)), q(ee, re);
                };
                se(es, (ee) => {
                  h(v).source_error && ee(pc);
                });
              }
              var mc = J(es, 2);
              {
                var yc = (ee) => {
                  var re = S0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(v).summary_error)), q(ee, re);
                };
                se(mc, (ee) => {
                  h(v).summary_error && ee(yc);
                });
              }
              ie(() => ce(No, h(v).artifact_status ?? "unknown")), q(Ge, dt);
            }, ke = (Ge) => {
              var dt = Pe(), Et = oe(dt);
              {
                var No = (Zt) => {
                  var Wt = Pe(), Qn = oe(Wt);
                  {
                    var Mn = (Le) => {
                      var et = I0();
                      go(et, 21, () => h(v).schema, Vu, (Xt, Gt) => {
                        var Tt = M0(), Ie = te(Tt), Fe = te(Ie), an = J(Ie, 2), ln = te(an);
                        ie(() => {
                          ce(Fe, h(Gt).name), ce(ln, h(Gt).dtype);
                        }), q(Xt, Tt);
                      }), q(Le, et);
                    }, Jn = (Le) => {
                      var et = O0();
                      q(Le, et);
                    };
                    se(Qn, (Le) => {
                      h(v).schema?.length ? Le(Mn) : Le(Jn, !1);
                    });
                  }
                  q(Zt, Wt);
                }, Ir = (Zt) => {
                  var Wt = Pe(), Qn = oe(Wt);
                  {
                    var Mn = (Le) => {
                      var et = Pe(), Xt = oe(et);
                      {
                        var Gt = (Ie) => {
                          var Fe = P0(), an = te(Fe), ln = te(an);
                          ie(() => ce(ln, h(v).preview)), q(Ie, Fe);
                        }, Tt = (Ie) => {
                          var Fe = A0();
                          q(Ie, Fe);
                        };
                        se(Xt, (Ie) => {
                          h(v).preview ? Ie(Gt) : Ie(Tt, !1);
                        });
                      }
                      q(Le, et);
                    }, Jn = (Le) => {
                      var et = Pe(), Xt = oe(et);
                      {
                        var Gt = (Ie) => {
                          var Fe = T0(), an = te(Fe), ln = te(an);
                          Ku(ln, () => O(h(v).source_code)), q(Ie, Fe);
                        }, Tt = (Ie) => {
                          var Fe = D0();
                          q(Ie, Fe);
                        };
                        se(Xt, (Ie) => {
                          h(v).source_code ? Ie(Gt) : Ie(Tt, !1);
                        });
                      }
                      q(Le, et);
                    };
                    se(
                      Qn,
                      (Le) => {
                        h(c) === "preview" ? Le(Mn) : Le(Jn, !1);
                      },
                      !0
                    );
                  }
                  q(Zt, Wt);
                };
                se(
                  Et,
                  (Zt) => {
                    h(c) === "schema" ? Zt(No) : Zt(Ir, !1);
                  },
                  !0
                );
              }
              q(Ge, dt);
            };
            se(Me, (Ge) => {
              h(c) === "summary" ? Ge(ut) : Ge(ke, !1);
            });
          }
          ie(() => {
            le = Qe(Q, 1, "svelte-x6yabj", null, le, { active: h(c) === "summary" }), be = Qe(me, 1, "svelte-x6yabj", null, be, { active: h(c) === "schema" }), He = Qe(xe, 1, "svelte-x6yabj", null, He, { active: h(c) === "preview" }), ye = Qe(ct, 1, "svelte-x6yabj", null, ye, { active: h(c) === "code" });
          }), q(j, X);
        };
        se(P, (j) => {
          h(v) && j(L);
        });
      }
      ie(() => {
        ce(R, h(g).data.label), ce(K, h(g).data.nodeType);
      }), q(m, N);
    };
    se(E, (m) => {
      h(g) ? m(S, !1) : m(p);
    });
  }
  Un(z, (m) => G(d, m), () => h(d)), ie(() => {
    B = Qe(z, 1, "dag-layout svelte-x6yabj", null, B, {
      dark: h(r) === "dark",
      resizing: h(f)
    }), at(z, `--details-width: ${h(u)}px; --chart-height: ${h(i)}px;`);
  }), q(e, z), ge();
}
ho(["pointerdown", "click"]);
const F0 = {
  render({ model: e, el: t }) {
    const n = Du(H0, { target: t, props: { bindings: e } });
    return () => Ru(n);
  }
};
export {
  F0 as default
};
