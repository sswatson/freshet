typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
const wc = 1, bc = 2, ta = 4, xc = 8, Ec = 16, kc = 1, Nc = 2, Sc = 4, Cc = 8, Mc = 16, na = 1, Ic = 2, Oe = /* @__PURE__ */ Symbol(), Oc = "http://www.w3.org/1999/xhtml", Pc = "@attach", Lo = !1;
var co = Array.isArray, Ac = Array.prototype.indexOf, Hn = Array.prototype.includes, uo = Array.from, Tc = Object.defineProperty, Jt = Object.getOwnPropertyDescriptor, ra = Object.getOwnPropertyDescriptors, oa = Object.prototype, Dc = Array.prototype, fo = Object.getPrototypeOf, ts = Object.isExtensible;
function $n(e) {
  return typeof e == "function";
}
const Gn = () => {
};
function zc(e) {
  return e();
}
function Ho(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ia() {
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
const De = 2, Wr = 4, mr = 8, li = 1 << 24, Yt = 16, _t = 32, on = 64, ci = 128, rt = 512, Ae = 1024, ze = 2048, mt = 4096, Ue = 8192, Ft = 16384, ui = 32768, nn = 65536, ns = 1 << 17, sa = 1 << 18, En = 1 << 19, aa = 1 << 20, Lt = 1 << 25, vn = 32768, Vo = 1 << 21, di = 1 << 22, $t = 1 << 23, St = /* @__PURE__ */ Symbol("$state"), la = /* @__PURE__ */ Symbol("legacy props"), Rc = /* @__PURE__ */ Symbol(""), An = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
function fi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Lc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Hc(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Vc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Fc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function jc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Bc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Kc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Yc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Zc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
function Gc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function qc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ca(e) {
  return e === this.v;
}
function ua(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function da(e) {
  return !ua(e, this.v);
}
let qn = !1, Uc = !1;
function Qc() {
  qn = !0;
}
const Jc = [];
function fa(e, t = !1, n = !1) {
  return Vr(e, /* @__PURE__ */ new Map(), "", Jc, null, n);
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
    if (fo(e) === oa) {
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
function hi(e) {
  return (
    /** @type {T} */
    gi().get(e)
  );
}
function ha(e, t) {
  return gi().set(e, t), t;
}
function $c(e) {
  return gi().has(e);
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
      Pa(r);
  }
  return t.i = !0, Ee = t.p, /** @type {T} */
  {};
}
function yr() {
  return !qn || Ee !== null && Ee.l === null;
}
function gi(e) {
  return Ee === null && fi(), Ee.c ??= new Map(eu(Ee) || void 0);
}
function eu(e) {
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
function tu() {
  var e = Tn;
  Tn = [], Ho(e);
}
function Ct(e) {
  if (Tn.length === 0) {
    var t = Tn;
    queueMicrotask(() => {
      t === Tn && tu();
    });
  }
  Tn.push(e);
}
function ga(e) {
  var t = me;
  if (t === null)
    return fe.f |= $t, e;
  if ((t.f & ui) === 0) {
    if ((t.f & ci) === 0)
      throw e;
    t.b.error(e);
  } else
    Fn(e, t);
}
function Fn(e, t) {
  for (; t !== null; ) {
    if ((t.f & ci) !== 0)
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
const nu = -7169;
function Se(e, t) {
  e.f = e.f & nu | t;
}
function vi(e) {
  (e.f & rt) !== 0 || e.deps === null ? Se(e, Ae) : Se(e, mt);
}
function va(e) {
  if (e !== null)
    for (const t of e)
      (t.f & De) === 0 || (t.f & vn) === 0 || (t.f ^= vn, va(
        /** @type {Derived} */
        t.deps
      ));
}
function pa(e, t, n) {
  (e.f & ze) !== 0 ? t.add(e) : (e.f & mt) !== 0 && n.add(e), va(e.deps), Se(e, Ae);
}
const Or = /* @__PURE__ */ new Set();
let Ne = null, dt = null, nt = [], pi = null, Fo = !1;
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
        Se(r, ze), gt(r);
      for (r of n.m)
        Se(r, mt), gt(r);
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
        _a(o, i);
    } else {
      for (const o of this.#e) o();
      this.#e.clear(), this.#t === 0 && this.#d(), Ne = null, rs(r), rs(n), this.#a?.resolve();
    }
    dt = null;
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
      var s = o.f, a = (s & (_t | on)) !== 0, l = a && (s & Ae) !== 0, c = l || (s & Ue) !== 0 || this.#s.has(o);
      if (!c && o.fn !== null) {
        a ? o.f ^= Ae : i !== null && (s & (Wr | mr | li)) !== 0 ? i.b.defer_effect(o) : (s & Wr) !== 0 ? n.push(o) : Er(o) && ((s & Yt) !== 0 && this.#r.add(o), cr(o));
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
      pa(t[n], this.#i, this.#r);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Source} source
   * @param {any} value
   */
  capture(t, n) {
    n !== Oe && !this.previous.has(t) && this.previous.set(t, n), (t.f & $t) === 0 && (this.current.set(t, t.v), dt?.set(t, t.v));
  }
  activate() {
    Ne = this, this.apply();
  }
  deactivate() {
    Ne === this && (Ne = null, dt = null);
  }
  flush() {
    if (this.activate(), nt.length > 0) {
      if (ru(), Ne !== null && Ne !== this)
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
      var t = dt, n = !0;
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
            ma(c, s, a, l);
          if (nt.length > 0) {
            Ne = o, o.apply();
            for (const c of nt)
              o.#c(c, [], []);
            o.deactivate();
          }
          nt = r;
        }
      }
      Ne = null, dt = t;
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
    this.#t -= 1, t && (this.#o -= 1), !this.#l && (this.#l = !0, Ct(() => {
      this.#l = !1, this.is_deferred() ? nt.length > 0 && this.flush() : this.revive();
    }));
  }
  revive() {
    for (const t of this.#i)
      this.#r.delete(t), Se(t, ze), gt(t);
    for (const t of this.#r)
      Se(t, mt), gt(t);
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
    return (this.#a ??= ia()).promise;
  }
  static ensure() {
    if (Ne === null) {
      const t = Ne = new jt();
      Or.add(Ne), Ct(() => {
        Ne === t && t.flush();
      });
    }
    return Ne;
  }
  apply() {
  }
}
function ru() {
  Fo = !0;
  var e = null;
  try {
    for (var t = 0; nt.length > 0; ) {
      var n = jt.ensure();
      if (t++ > 1e3) {
        var r, o;
        ou();
      }
      n.process(nt), en.clear();
    }
  } finally {
    nt = [], Fo = !1, pi = null;
  }
}
function ou() {
  try {
    Bc();
  } catch (e) {
    Fn(e, pi);
  }
}
let zt = null;
function rs(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var r = e[n++];
      if ((r.f & (Ft | Ue)) === 0 && Er(r) && (zt = /* @__PURE__ */ new Set(), cr(r), r.deps === null && r.first === null && r.nodes === null && (r.teardown === null && r.ac === null ? Ha(r) : r.fn = null), zt?.size > 0)) {
        en.clear();
        for (const o of zt) {
          if ((o.f & (Ft | Ue)) !== 0) continue;
          const i = [o];
          let s = o.parent;
          for (; s !== null; )
            zt.has(s) && (zt.delete(s), i.push(s)), s = s.parent;
          for (let a = i.length - 1; a >= 0; a--) {
            const l = i[a];
            (l.f & (Ft | Ue)) === 0 && cr(l);
          }
        }
        zt.clear();
      }
    }
    zt = null;
  }
}
function ma(e, t, n, r) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const o of e.reactions) {
      const i = o.f;
      (i & De) !== 0 ? ma(
        /** @type {Derived} */
        o,
        t,
        n,
        r
      ) : (i & (di | Yt)) !== 0 && (i & ze) === 0 && ya(o, t, r) && (Se(o, ze), gt(
        /** @type {Effect} */
        o
      ));
    }
}
function ya(e, t, n) {
  const r = n.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const o of e.deps) {
      if (Hn.call(t, o))
        return !0;
      if ((o.f & De) !== 0 && ya(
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
function gt(e) {
  for (var t = pi = e; t.parent !== null; ) {
    t = t.parent;
    var n = t.f;
    if (Fo && t === me && (n & Yt) !== 0 && (n & sa) === 0)
      return;
    if ((n & (on | _t)) !== 0) {
      if ((n & Ae) === 0) return;
      t.f ^= Ae;
    }
  }
  nt.push(t);
}
function _a(e, t) {
  if (!((e.f & _t) !== 0 && (e.f & Ae) !== 0)) {
    (e.f & ze) !== 0 ? t.d.push(e) : (e.f & mt) !== 0 && t.m.push(e), Se(e, Ae);
    for (var n = e.first; n !== null; )
      _a(n, t), n = n.next;
  }
}
function wa(e) {
  let t = 0, n = pn(0), r;
  return () => {
    wi() && (h(n), xi(() => (t === 0 && (r = Ze(() => e(() => ar(n)))), t += 1, () => {
      Ct(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ar(n));
      });
    })));
  };
}
var iu = nn | En | ci;
function su(e, t, n) {
  new au(e, t, n);
}
class au {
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
  #b = wa(() => (this.#f = pn(this.#u), () => {
    this.#f = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   */
  constructor(t, n, r) {
    this.#e = t, this.#t = n, this.#o = r, this.parent = /** @type {Effect} */
    me.b, this.is_pending = !!this.#t.pending, this.#a = xr(() => {
      me.b = this;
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
    }, iu);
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
    t && (this.#r = Ye(() => t(this.#e)), Ct(() => {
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
    pa(t, this.#v, this.#p);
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
    var n = me, r = fe, o = Ee;
    It(this.#a), st(this.#a), Vn(this.#a.ctx);
    try {
      return t();
    } catch (i) {
      return ga(i), null;
    } finally {
      It(n), st(r), Vn(o);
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
    ), ja(this.#i, this.#l)), this.#r === null && (this.#r = Ye(() => t(this.#e)));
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
        Se(n, ze), gt(n);
      for (const n of this.#p)
        Se(n, mt), gt(n);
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
    this.#w(t), this.#u += t, !(!this.#f || this.#g) && (this.#g = !0, Ct(() => {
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
        qc();
        return;
      }
      o = !0, i && Xc(), jt.ensure(), this.#u = 0, this.#s !== null && fn(this.#s, () => {
        this.#s = null;
      }), this.is_pending = this.has_pending_snippet(), this.#i = this.#m(() => (this.#h = !1, Ye(() => this.#o(this.#e)))), this.#d > 0 ? this.#y() : this.is_pending = !1;
    };
    Ct(() => {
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
function ba(e, t, n, r) {
  const o = yr() ? _r : mi;
  var i = e.filter((d) => !d.settled);
  if (n.length === 0 && i.length === 0) {
    r(t.map(o));
    return;
  }
  var s = Ne, a = (
    /** @type {Effect} */
    me
  ), l = lu(), c = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((d) => d.promise)) : null;
  function u(d) {
    l();
    try {
      r(d);
    } catch (g) {
      (a.f & Ft) === 0 && Fn(g, a);
    }
    s?.deactivate(), jo();
  }
  if (n.length === 0) {
    c.then(() => u(t.map(o)));
    return;
  }
  function f() {
    l(), Promise.all(n.map((d) => /* @__PURE__ */ cu(d))).then((d) => u([...t.map(o), ...d])).catch((d) => Fn(d, a));
  }
  c ? c.then(f) : f();
}
function lu() {
  var e = me, t = fe, n = Ee, r = Ne;
  return function(i = !0) {
    It(e), st(t), Vn(n), i && r?.activate();
  };
}
function jo() {
  It(null), st(null), Vn(null);
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
  var t = De | ze, n = fe !== null && (fe.f & De) !== 0 ? (
    /** @type {Derived} */
    fe
  ) : null;
  return me !== null && (me.f |= En), {
    ctx: Ee,
    deps: null,
    effects: null,
    equals: ca,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Oe
    ),
    wv: 0,
    parent: n ?? me,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function cu(e, t, n) {
  let r = (
    /** @type {Effect | null} */
    me
  );
  r === null && Lc();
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
  return _u(() => {
    var c = ia();
    i = c.promise;
    try {
      Promise.resolve(e()).then(c.resolve, c.reject).then(() => {
        u === Ne && u.committed && u.deactivate(), jo();
      });
    } catch (g) {
      c.reject(g), jo();
    }
    var u = (
      /** @type {Batch} */
      Ne
    );
    if (a) {
      var f = o.is_rendered();
      o.update_pending_count(1), u.increment(f), l.get(u)?.reject(An), l.delete(u), l.set(u, c);
    }
    const d = (g, p = void 0) => {
      if (u.activate(), p)
        p !== An && (s.f |= $t, jn(s, p));
      else {
        (s.f & $t) !== 0 && (s.f ^= $t), jn(s, g);
        for (const [b, x] of l) {
          if (l.delete(b), b === u) break;
          x.reject(An);
        }
      }
      a && (o.update_pending_count(-1), u.decrement(f));
    };
    c.promise.then(d, (g) => d(null, g || "unknown"));
  }), bi(() => {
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
function z(e) {
  const t = /* @__PURE__ */ _r(e);
  return Ba(t), t;
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
  const t = /* @__PURE__ */ _r(e);
  return t.equals = da, t;
}
function xa(e) {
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
function uu(e) {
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
function yi(e) {
  var t, n = me;
  It(uu(e));
  try {
    e.f &= ~vn, xa(e), t = Wa(e);
  } finally {
    It(n);
  }
  return t;
}
function Ea(e) {
  var t = yi(e);
  if (!e.equals(t) && (e.wv = Ya(), (!Ne?.is_fork || e.deps === null) && (e.v = t, e.deps === null))) {
    Se(e, Ae);
    return;
  }
  rn || (dt !== null ? (wi() || Ne?.is_fork) && dt.set(e, t) : vi(e));
}
let Bo = /* @__PURE__ */ new Set();
const en = /* @__PURE__ */ new Map();
let ka = !1;
function pn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ca,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ue(e, t) {
  const n = pn(e);
  return Ba(n), n;
}
// @__NO_SIDE_EFFECTS__
function du(e, t = !1, n = !0) {
  const r = pn(e);
  return t || (r.equals = da), qn && n && Ee !== null && Ee.l !== null && (Ee.l.s ??= []).push(r), r;
}
function G(e, t, n = !1) {
  fe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!vt || (fe.f & ns) !== 0) && yr() && (fe.f & (De | Yt | di | ns)) !== 0 && (ot === null || !Hn.call(ot, e)) && Wc();
  let r = n ? Nt(t) : t;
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
      (e.f & ze) !== 0 && yi(o), vi(o);
    }
    e.wv = Ya(), Na(e, ze), yr() && me !== null && (me.f & Ae) !== 0 && (me.f & (_t | on)) === 0 && (tt === null ? bu([e]) : tt.push(e)), !r.is_fork && Bo.size > 0 && !ka && fu();
  }
  return t;
}
function fu() {
  ka = !1;
  for (const e of Bo)
    (e.f & Ae) !== 0 && Se(e, mt), Er(e) && cr(e);
  Bo.clear();
}
function ar(e) {
  G(e, e.v + 1);
}
function Na(e, t) {
  var n = e.reactions;
  if (n !== null)
    for (var r = yr(), o = n.length, i = 0; i < o; i++) {
      var s = n[i], a = s.f;
      if (!(!r && s === me)) {
        var l = (a & ze) === 0;
        if (l && Se(s, t), (a & De) !== 0) {
          var c = (
            /** @type {Derived} */
            s
          );
          dt?.delete(c), (a & vn) === 0 && (a & rt && (s.f |= vn), Na(c, mt));
        } else l && ((a & Yt) !== 0 && zt !== null && zt.add(
          /** @type {Effect} */
          s
        ), gt(
          /** @type {Effect} */
          s
        ));
      }
    }
}
function Nt(e) {
  if (typeof e != "object" || e === null || St in e)
    return e;
  const t = fo(e);
  if (t !== oa && t !== Dc)
    return e;
  var n = /* @__PURE__ */ new Map(), r = co(e), o = /* @__PURE__ */ ue(0), i = hn, s = (a) => {
    if (hn === i)
      return a();
    var l = fe, c = hn;
    st(null), ss(i);
    var u = a();
    return st(l), ss(c), u;
  };
  return r && n.set("length", /* @__PURE__ */ ue(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(a, l, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Yc();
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
        if (l === St)
          return e;
        var u = n.get(l), f = l in a;
        if (u === void 0 && (!f || Jt(a, l)?.writable) && (u = s(() => {
          var g = Nt(f ? a[l] : Oe), p = /* @__PURE__ */ ue(g);
          return p;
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
        if (l === St)
          return !0;
        var c = n.get(l), u = c !== void 0 && c.v !== Oe || Reflect.has(a, l);
        if (c !== void 0 || me !== null && (!u || Jt(a, l)?.writable)) {
          c === void 0 && (c = s(() => {
            var d = u ? Nt(a[l]) : Oe, g = /* @__PURE__ */ ue(d);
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
            var p = n.get(g + "");
            p !== void 0 ? G(p, Oe) : g in a && (p = s(() => /* @__PURE__ */ ue(Oe)), n.set(g + "", p));
          }
        if (f === void 0)
          (!d || Jt(a, l)?.writable) && (f = s(() => /* @__PURE__ */ ue(void 0)), G(f, Nt(c)), n.set(l, f));
        else {
          d = f.v !== Oe;
          var b = s(() => Nt(c));
          G(f, b);
        }
        var x = Reflect.getOwnPropertyDescriptor(a, l);
        if (x?.set && x.set.call(u, c), !d) {
          if (r && typeof l == "string") {
            var C = (
              /** @type {Source<number>} */
              n.get("length")
            ), M = Number(l);
            Number.isInteger(M) && M >= C.v && G(C, M + 1);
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
        Zc();
      }
    }
  );
}
function os(e) {
  try {
    if (e !== null && typeof e == "object" && St in e)
      return e[St];
  } catch {
  }
  return e;
}
function hu(e, t) {
  return Object.is(os(e), os(t));
}
var je, Sa, Ca, Ma;
function gu() {
  if (je === void 0) {
    je = window, Sa = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ca = Jt(t, "firstChild").get, Ma = Jt(t, "nextSibling").get, ts(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), ts(n) && (n.__t = void 0);
  }
}
function Bt(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Ge(e) {
  return (
    /** @type {TemplateNode | null} */
    Ca.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function wr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ma.call(e)
  );
}
function te(e, t) {
  return /* @__PURE__ */ Ge(e);
}
function oe(e, t = !1) {
  {
    var n = /* @__PURE__ */ Ge(e);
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
function vu(e) {
  e.textContent = "";
}
function Ia() {
  return !1;
}
function pu(e, t) {
  if (t) {
    const n = document.body;
    e.autofocus = !0, Ct(() => {
      document.activeElement === n && e.focus();
    });
  }
}
function _i(e) {
  var t = fe, n = me;
  st(null), It(null);
  try {
    return e();
  } finally {
    st(t), It(n);
  }
}
function Oa(e) {
  me === null && (fe === null && jc(), Fc()), rn && Vc();
}
function mu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lt(e, t, n) {
  var r = me;
  r !== null && (r.f & Ue) !== 0 && (e |= Ue);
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
      cr(o), o.f |= ui;
    } catch (a) {
      throw Te(o), a;
    }
  else t !== null && gt(o);
  var i = o;
  if (n && i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
  (i.f & En) === 0 && (i = i.first, (e & Yt) !== 0 && (e & nn) !== 0 && i !== null && (i.f |= nn)), i !== null && (i.parent = r, r !== null && mu(i, r), fe !== null && (fe.f & De) !== 0 && (e & on) === 0)) {
    var s = (
      /** @type {Derived} */
      fe
    );
    (s.effects ??= []).push(i);
  }
  return o;
}
function wi() {
  return fe !== null && !vt;
}
function bi(e) {
  const t = lt(mr, null, !1);
  return Se(t, Ae), t.teardown = e, t;
}
function Qe(e) {
  Oa();
  var t = (
    /** @type {Effect} */
    me.f
  ), n = !fe && (t & _t) !== 0 && (t & ui) === 0;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      Ee
    );
    (r.e ??= []).push(e);
  } else
    return Pa(e);
}
function Pa(e) {
  return lt(Wr | aa, e, !1);
}
function Aa(e) {
  return Oa(), lt(mr | aa, e, !0);
}
function Ta(e) {
  jt.ensure();
  const t = lt(on | En, e, !0);
  return () => {
    Te(t);
  };
}
function yu(e) {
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
function _u(e) {
  return lt(di | En, e, !0);
}
function xi(e, t = 0) {
  return lt(mr | t, e, !0);
}
function ie(e, t = [], n = [], r = []) {
  ba(r, t, n, (o) => {
    lt(mr, () => e(...o.map(h)), !0);
  });
}
function xr(e, t = 0) {
  var n = lt(Yt | t, e, !0);
  return n;
}
function Da(e, t = 0) {
  var n = lt(li | t, e, !0);
  return n;
}
function Ye(e) {
  return lt(_t | En, e, !0);
}
function za(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = rn, r = fe;
    is(!0), st(null);
    try {
      t.call(null);
    } finally {
      is(n), st(r);
    }
  }
}
function Ra(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const o = n.ac;
    o !== null && _i(() => {
      o.abort(An);
    });
    var r = n.next;
    (n.f & on) !== 0 ? n.parent = null : Te(n, t), n = r;
  }
}
function wu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & _t) === 0 && Te(t), t = n;
  }
}
function Te(e, t = !0) {
  var n = !1;
  (t || (e.f & sa) !== 0) && e.nodes !== null && e.nodes.end !== null && (La(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), Ra(e, t && !n), Xr(e, 0), Se(e, Ft);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const i of r)
      i.stop();
  za(e);
  var o = e.parent;
  o !== null && o.first !== null && Ha(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = null;
}
function La(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ wr(e);
    e.remove(), e = n;
  }
}
function Ha(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function fn(e, t, n = !0) {
  var r = [];
  Va(e, r, !0);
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
function Va(e, t, n) {
  if ((e.f & Ue) === 0) {
    e.f ^= Ue;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r)
        (a.is_global || n) && t.push(a);
    for (var o = e.first; o !== null; ) {
      var i = o.next, s = (o.f & nn) !== 0 || // If this is a branch effect without a block effect parent,
      // it means the parent block effect was pruned. In that case,
      // transparency information was transferred to the branch effect.
      (o.f & _t) !== 0 && (e.f & Yt) !== 0;
      Va(o, t, s ? n : !1), o = i;
    }
  }
}
function Ei(e) {
  Fa(e, !0);
}
function Fa(e, t) {
  if ((e.f & Ue) !== 0) {
    e.f ^= Ue, (e.f & Ae) === 0 && (Se(e, ze), gt(e));
    for (var n = e.first; n !== null; ) {
      var r = n.next, o = (n.f & nn) !== 0 || (n.f & _t) !== 0;
      Fa(n, o ? t : !1), n = r;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const s of i)
        (s.is_global || t) && s.in();
  }
}
function ja(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var o = n === r ? null : /* @__PURE__ */ wr(n);
      t.append(n), n = o;
    }
}
let Fr = !1, rn = !1;
function is(e) {
  rn = e;
}
let fe = null, vt = !1;
function st(e) {
  fe = e;
}
let me = null;
function It(e) {
  me = e;
}
let ot = null;
function Ba(e) {
  fe !== null && (ot === null ? ot = [e] : ot.push(e));
}
let Ke = null, Xe = 0, tt = null;
function bu(e) {
  tt = e;
}
let Ka = 1, un = 0, hn = un;
function ss(e) {
  hn = e;
}
function Ya() {
  return ++Ka;
}
function Er(e) {
  var t = e.f;
  if ((t & ze) !== 0)
    return !0;
  if (t & De && (e.f &= ~vn), (t & mt) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), r = n.length, o = 0; o < r; o++) {
      var i = n[o];
      if (Er(
        /** @type {Derived} */
        i
      ) && Ea(
        /** @type {Derived} */
        i
      ), i.wv > e.wv)
        return !0;
    }
    (t & rt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    dt === null && Se(e, Ae);
  }
  return !1;
}
function Za(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(ot !== null && Hn.call(ot, e)))
    for (var o = 0; o < r.length; o++) {
      var i = r[o];
      (i.f & De) !== 0 ? Za(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (n ? Se(i, ze) : (i.f & Ae) !== 0 && Se(i, mt), gt(
        /** @type {Effect} */
        i
      ));
    }
}
function Wa(e) {
  var t = Ke, n = Xe, r = tt, o = fe, i = ot, s = Ee, a = vt, l = hn, c = e.f;
  Ke = /** @type {null | Value[]} */
  null, Xe = 0, tt = null, fe = (c & (_t | on)) === 0 ? e : null, ot = null, Vn(e.ctx), vt = !1, hn = ++un, e.ac !== null && (_i(() => {
    e.ac.abort(An);
  }), e.ac = null);
  try {
    e.f |= Vo;
    var u = (
      /** @type {Function} */
      e.fn
    ), f = u(), d = e.deps, g = Ne?.is_fork;
    if (Ke !== null) {
      var p;
      if (g || Xr(e, Xe), d !== null && Xe > 0)
        for (d.length = Xe + Ke.length, p = 0; p < Ke.length; p++)
          d[Xe + p] = Ke[p];
      else
        e.deps = d = Ke;
      if (wi() && (e.f & rt) !== 0)
        for (p = Xe; p < d.length; p++)
          (d[p].reactions ??= []).push(e);
    } else !g && d !== null && Xe < d.length && (Xr(e, Xe), d.length = Xe);
    if (yr() && tt !== null && !vt && d !== null && (e.f & (De | mt | ze)) === 0)
      for (p = 0; p < /** @type {Source[]} */
      tt.length; p++)
        Za(
          tt[p],
          /** @type {Effect} */
          e
        );
    if (o !== null && o !== e) {
      if (un++, o.deps !== null)
        for (let b = 0; b < n; b += 1)
          o.deps[b].rv = un;
      if (t !== null)
        for (const b of t)
          b.rv = un;
      tt !== null && (r === null ? r = tt : r.push(.../** @type {Source[]} */
      tt));
    }
    return (e.f & $t) !== 0 && (e.f ^= $t), f;
  } catch (b) {
    return ga(b);
  } finally {
    e.f ^= Vo, Ke = t, Xe = n, tt = r, fe = o, ot = i, Vn(s), vt = a, hn = l;
  }
}
function xu(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ac.call(n, e);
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
    (i.f & rt) !== 0 && (i.f ^= rt, i.f &= ~vn), vi(i), xa(i), Xr(i, 0);
  }
}
function Xr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var r = t; r < n.length; r++)
      xu(e, n[r]);
}
function cr(e) {
  var t = e.f;
  if ((t & Ft) === 0) {
    Se(e, Ae);
    var n = me, r = Fr;
    me = e, Fr = !0;
    try {
      (t & (Yt | li)) !== 0 ? wu(e) : Ra(e), za(e);
      var o = Wa(e);
      e.teardown = typeof o == "function" ? o : null, e.wv = Ka;
      var i;
      Lo && Uc && (e.f & ze) !== 0 && e.deps;
    } finally {
      Fr = r, me = n;
    }
  }
}
function h(e) {
  var t = e.f, n = (t & De) !== 0;
  if (fe !== null && !vt) {
    var r = me !== null && (me.f & Ft) !== 0;
    if (!r && (ot === null || !Hn.call(ot, e))) {
      var o = fe.deps;
      if ((fe.f & Vo) !== 0)
        e.rv < un && (e.rv = un, Ke === null && o !== null && o[Xe] === e ? Xe++ : Ke === null ? Ke = [e] : Ke.push(e));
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
      return ((s.f & Ae) === 0 && s.reactions !== null || Ga(s)) && (a = yi(s)), en.set(s, a), a;
    }
    var l = (s.f & rt) === 0 && !vt && fe !== null && (Fr || (fe.f & rt) !== 0), c = s.deps === null;
    Er(s) && (l && (s.f |= rt), Ea(s)), l && !c && Xa(s);
  }
  if (dt?.has(e))
    return dt.get(e);
  if ((e.f & $t) !== 0)
    throw e.v;
  return e.v;
}
function Xa(e) {
  if (e.deps !== null) {
    e.f |= rt;
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & De) !== 0 && (t.f & rt) === 0 && Xa(
        /** @type {Derived} */
        t
      );
  }
}
function Ga(e) {
  if (e.v === Oe) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (en.has(t) || (t.f & De) !== 0 && Ga(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Ze(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
function Eu(e, t) {
  var n = {};
  for (var r in e)
    t.includes(r) || (n[r] = e[r]);
  for (var o of Object.getOwnPropertySymbols(e))
    Object.propertyIsEnumerable.call(e, o) && !t.includes(o) && (n[o] = e[o]);
  return n;
}
function qa(e) {
  if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
    if (St in e)
      Ko(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        const n = e[t];
        typeof n == "object" && n && St in n && Ko(n);
      }
  }
}
function Ko(e, t = /* @__PURE__ */ new Set()) {
  if (typeof e == "object" && e !== null && // We don't want to traverse DOM elements
  !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime();
    for (let r in e)
      try {
        Ko(e[r], t);
      } catch {
      }
    const n = fo(e);
    if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
      const r = ra(n);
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
const Ua = /* @__PURE__ */ new Set(), Yo = /* @__PURE__ */ new Set();
function ki(e, t, n, r = {}) {
  function o(i) {
    if (r.capture || rr.call(t, i), !i.cancelBubble)
      return _i(() => n?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Ct(() => {
    t.addEventListener(e, o, r);
  }) : t.addEventListener(e, o, r), o;
}
function Zo(e, t, n, r = {}) {
  var o = ki(t, e, n, r);
  return () => {
    e.removeEventListener(t, o, r);
  };
}
function Gr(e, t, n, r, o) {
  var i = { capture: r, passive: o }, s = ki(e, t, n, i);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && bi(() => {
    t.removeEventListener(e, s, i);
  });
}
function ho(e) {
  for (var t = 0; t < e.length; t++)
    Ua.add(e[t]);
  for (var n of Yo)
    n(e);
}
let as = null;
function rr(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, o = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  );
  as = e;
  var s = 0, a = as === e && e.__root;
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
    Tc(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || n;
      }
    });
    var u = fe, f = me;
    st(null), It(null);
    try {
      for (var d, g = []; i !== null; ) {
        var p = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var b = i["__" + r];
          b != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i) && b.call(i, e);
        } catch (x) {
          d ? g.push(x) : d = x;
        }
        if (e.cancelBubble || p === t || p === null)
          break;
        i = p;
      }
      if (d) {
        for (let x of g)
          queueMicrotask(() => {
            throw x;
          });
        throw d;
      }
    } finally {
      e.__root = t, delete e.currentTarget, st(u), It(f);
    }
  }
}
function Ni(e) {
  var t = document.createElement("template");
  return t.innerHTML = e.replaceAll("<!>", "<!---->"), t.content;
}
function mn(e, t) {
  var n = (
    /** @type {Effect} */
    me
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  var n = (t & na) !== 0, r = (t & Ic) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    o === void 0 && (o = Ni(i ? e : "<!>" + e), n || (o = /** @type {TemplateNode} */
    /* @__PURE__ */ Ge(o)));
    var s = (
      /** @type {TemplateNode} */
      r || Sa ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (n) {
      var a = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ge(s)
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
function ku(e, t, n = "svg") {
  var r = !e.startsWith("<!>"), o = (t & na) !== 0, i = `<${n}>${r ? e : "<!>" + e}</${n}>`, s;
  return () => {
    if (!s) {
      var a = (
        /** @type {DocumentFragment} */
        Ni(i)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ Ge(a)
      );
      if (o)
        for (s = document.createDocumentFragment(); /* @__PURE__ */ Ge(l); )
          s.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ge(l)
          );
      else
        s = /** @type {Element} */
        /* @__PURE__ */ Ge(l);
    }
    var c = (
      /** @type {TemplateNode} */
      s.cloneNode(!0)
    );
    if (o) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ge(c)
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
  return /* @__PURE__ */ ku(e, t, "svg");
}
function Nu(e = "") {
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
function Su(e) {
  return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
const Cu = [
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
function Mu(e) {
  return Cu.includes(e);
}
const Iu = {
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
function Ou(e) {
  return e = e.toLowerCase(), Iu[e] ?? e;
}
const Pu = ["touchstart", "touchmove"];
function Au(e) {
  return Pu.includes(e);
}
function ce(e, t) {
  var n = t == null ? "" : typeof t == "object" ? t + "" : t;
  n !== (e.__t ??= e.nodeValue) && (e.__t = n, e.nodeValue = n + "");
}
function Tu(e, t) {
  return Du(e, t);
}
const In = /* @__PURE__ */ new Map();
function Du(e, { target: t, anchor: n, props: r = {}, events: o, context: i, intro: s = !0 }) {
  gu();
  var a = /* @__PURE__ */ new Set(), l = (f) => {
    for (var d = 0; d < f.length; d++) {
      var g = f[d];
      if (!a.has(g)) {
        a.add(g);
        var p = Au(g);
        t.addEventListener(g, rr, { passive: p });
        var b = In.get(g);
        b === void 0 ? (document.addEventListener(g, rr, { passive: p }), In.set(g, 1)) : In.set(g, b + 1);
      }
    }
  };
  l(uo(Ua)), Yo.add(l);
  var c = void 0, u = yu(() => {
    var f = n ?? t.appendChild(Bt());
    return su(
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
      Yo.delete(l), f !== n && f.parentNode?.removeChild(f);
    };
  });
  return Wo.set(c, u), c;
}
let Wo = /* @__PURE__ */ new WeakMap();
function zu(e, t) {
  const n = Wo.get(e);
  return n ? (Wo.delete(e), n(t)) : Promise.resolve();
}
class Si {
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
        Ei(r), this.#o.delete(n);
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
            ja(s, c), c.append(Bt()), this.#t.set(i, { effect: s, fragment: c });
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
    ), o = Ia();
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
  var r = new Si(e);
  xr(() => {
    const o = t() ?? null;
    r.ensure(o, o && ((i) => o(i, ...n)));
  }, nn);
}
function Ru(e) {
  Ee === null && fi(), qn && Ee.l !== null ? Lu(Ee).m.push(e) : Qe(() => {
    const t = Ze(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Ci(e) {
  Ee === null && fi(), Ru(() => () => Ze(e));
}
function Lu(e) {
  var t = (
    /** @type {ComponentContextLegacy} */
    e.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
function se(e, t, n = !1) {
  var r = new Si(e), o = n ? nn : 0;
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
function Hu(e, t) {
  return t;
}
function Vu(e, t, n) {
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
            Xo(uo(i.done)), d.delete(i), d.size === 0 && (e.outrogroups = null);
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
      vu(u), u.append(c), e.items.clear();
    }
    Xo(t, !l);
  } else
    i = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(i);
}
function Xo(e, t = !0) {
  for (var n = 0; n < e.length; n++)
    Te(e[n], t);
}
var ls;
function go(e, t, n, r, o, i = null) {
  var s = e, a = /* @__PURE__ */ new Map(), l = (t & ta) !== 0;
  if (l) {
    var c = (
      /** @type {Element} */
      e
    );
    s = c.appendChild(Bt());
  }
  var u = null, f = /* @__PURE__ */ mi(() => {
    var C = n();
    return co(C) ? C : C == null ? [] : uo(C);
  }), d, g = !0;
  function p() {
    x.fallback = u, Fu(x, d, s, t, r), u !== null && (d.length === 0 ? (u.f & Lt) === 0 ? Ei(u) : (u.f ^= Lt, or(u, null, s)) : fn(u, () => {
      u = null;
    }));
  }
  var b = xr(() => {
    d = /** @type {V[]} */
    h(f);
    for (var C = d.length, M = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Ne
    ), m = Ia(), D = 0; D < C; D += 1) {
      var L = d[D], j = r(L, D), V = g ? null : a.get(j);
      V ? (V.v && jn(V.v, L), V.i && jn(V.i, D), m && I.unskip_effect(V.e)) : (V = ju(
        a,
        g ? s : ls ??= Bt(),
        L,
        j,
        D,
        o,
        t,
        n
      ), g || (V.e.f |= Lt), a.set(j, V)), M.add(j);
    }
    if (C === 0 && i && !u && (g ? u = Ye(() => i(s)) : (u = Ye(() => i(ls ??= Bt())), u.f |= Lt)), C > M.size && Hc(), !g)
      if (m) {
        for (const [W, H] of a)
          M.has(W) || I.skip_effect(H.e);
        I.oncommit(p), I.ondiscard(() => {
        });
      } else
        p();
    h(f);
  }), x = { effect: b, items: a, outrogroups: null, fallback: u };
  g = !1;
}
function er(e) {
  for (; e !== null && (e.f & _t) === 0; )
    e = e.next;
  return e;
}
function Fu(e, t, n, r, o) {
  var i = (r & xc) !== 0, s = t.length, a = e.items, l = er(e.effect.first), c, u = null, f, d = [], g = [], p, b, x, C;
  if (i)
    for (C = 0; C < s; C += 1)
      p = t[C], b = o(p, C), x = /** @type {EachItem} */
      a.get(b).e, (x.f & Lt) === 0 && (x.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(x));
  for (C = 0; C < s; C += 1) {
    if (p = t[C], b = o(p, C), x = /** @type {EachItem} */
    a.get(b).e, e.outrogroups !== null)
      for (const H of e.outrogroups)
        H.pending.delete(x), H.done.delete(x);
    if ((x.f & Lt) !== 0)
      if (x.f ^= Lt, x === l)
        or(x, null, n);
      else {
        var M = u ? u.next : l;
        x === e.effect.last && (e.effect.last = x.prev), x.prev && (x.prev.next = x.next), x.next && (x.next.prev = x.prev), qt(e, u, x), qt(e, x, M), or(x, M, n), u = x, d = [], g = [], l = er(u.next);
        continue;
      }
    if ((x.f & Ue) !== 0 && (Ei(x), i && (x.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(x))), x !== l) {
      if (c !== void 0 && c.has(x)) {
        if (d.length < g.length) {
          var I = g[0], m;
          u = I.prev;
          var D = d[0], L = d[d.length - 1];
          for (m = 0; m < d.length; m += 1)
            or(d[m], I, n);
          for (m = 0; m < g.length; m += 1)
            c.delete(g[m]);
          qt(e, D.prev, L.next), qt(e, u, D), qt(e, L, I), l = I, u = L, C -= 1, d = [], g = [];
        } else
          c.delete(x), or(x, l, n), qt(e, x.prev, x.next), qt(e, x, u === null ? e.effect.first : u.next), qt(e, u, x), u = x;
        continue;
      }
      for (d = [], g = []; l !== null && l !== x; )
        (c ??= /* @__PURE__ */ new Set()).add(l), g.push(l), l = er(l.next);
      if (l === null)
        continue;
    }
    (x.f & Lt) === 0 && d.push(x), u = x, l = er(x.next);
  }
  if (e.outrogroups !== null) {
    for (const H of e.outrogroups)
      H.pending.size === 0 && (Xo(uo(H.done)), e.outrogroups?.delete(H));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var j = [];
    if (c !== void 0)
      for (x of c)
        (x.f & Ue) === 0 && j.push(x);
    for (; l !== null; )
      (l.f & Ue) === 0 && l !== e.fallback && j.push(l), l = er(l.next);
    var V = j.length;
    if (V > 0) {
      var W = (r & ta) !== 0 && s === 0 ? n : null;
      if (i) {
        for (C = 0; C < V; C += 1)
          j[C].nodes?.a?.measure();
        for (C = 0; C < V; C += 1)
          j[C].nodes?.a?.fix();
      }
      Vu(e, j, W);
    }
  }
  i && Ct(() => {
    if (f !== void 0)
      for (x of f)
        x.nodes?.a?.apply();
  });
}
function ju(e, t, n, r, o, i, s, a) {
  var l = (s & wc) !== 0 ? (s & Ec) === 0 ? /* @__PURE__ */ du(n, !1, !1) : pn(n) : null, c = (s & bc) !== 0 ? pn(o) : null;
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
function Bu(e, t, n = !1, r = !1, o = !1) {
  var i = e, s = "";
  ie(() => {
    var a = (
      /** @type {Effect} */
      me
    );
    if (s !== (s = t() ?? "") && (a.nodes !== null && (La(
      a.nodes.start,
      /** @type {TemplateNode} */
      a.nodes.end
    ), a.nodes = null), s !== "")) {
      var l = s + "";
      n ? l = `<svg>${l}</svg>` : r && (l = `<math>${l}</math>`);
      var c = Ni(l);
      if ((n || r) && (c = /** @type {Element} */
      /* @__PURE__ */ Ge(c)), mn(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ge(c),
        /** @type {TemplateNode} */
        c.lastChild
      ), n || r)
        for (; /* @__PURE__ */ Ge(c); )
          i.before(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ge(c)
          );
      else
        i.before(c);
    }
  });
}
function Mi(e, t, n) {
  var r = new Si(e);
  xr(() => {
    var o = t() ?? null;
    r.ensure(o, o && ((i) => n(i, o)));
  }, nn);
}
function Be(e, t, n) {
  br(() => {
    var r = Ze(() => t(e, n?.()) || {});
    if (n && r?.update) {
      var o = !1, i = (
        /** @type {any} */
        {}
      );
      xi(() => {
        var s = n();
        qa(s), o && ua(i, s) && (i = s, r.update(s));
      }), o = !0;
    }
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Ku(e, t) {
  var n = void 0, r;
  Da(() => {
    n !== (n = t()) && (r && (Te(r), r = null), n && (r = Ye(() => {
      br(() => (
        /** @type {(node: Element) => void} */
        n(e)
      ));
    })));
  });
}
function Qa(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = Qa(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function Yu() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = Qa(e)) && (r && (r += " "), r += t);
  return r;
}
function kn(e) {
  return typeof e == "object" ? Yu(e) : e ?? "";
}
const cs = [...` 	
\r\f \v\uFEFF`];
function Zu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var o in n)
      if (n[o])
        r = r ? r + " " + o : o;
      else if (r.length)
        for (var i = o.length, s = 0; (s = r.indexOf(o, s)) >= 0; ) {
          var a = s + i;
          (s === 0 || cs.includes(r[s - 1])) && (a === r.length || cs.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
        }
  }
  return r === "" ? null : r;
}
function us(e, t = !1) {
  var n = t ? " !important;" : ";", r = "";
  for (var o in e) {
    var i = e[o];
    i != null && i !== "" && (r += " " + o + ": " + i + n);
  }
  return r;
}
function No(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Wu(e, t) {
  if (t) {
    var n = "", r, o;
    if (Array.isArray(t) ? (r = t[0], o = t[1]) : r = t, e) {
      e = String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
      var i = !1, s = 0, a = !1, l = [];
      r && l.push(...Object.keys(r).map(No)), o && l.push(...Object.keys(o).map(No));
      var c = 0, u = -1;
      const b = e.length;
      for (var f = 0; f < b; f++) {
        var d = e[f];
        if (a ? d === "/" && e[f - 1] === "*" && (a = !1) : i ? i === d && (i = !1) : d === "/" && e[f + 1] === "*" ? a = !0 : d === '"' || d === "'" ? i = d : d === "(" ? s++ : d === ")" && s--, !a && i === !1 && s === 0) {
          if (d === ":" && u === -1)
            u = f;
          else if (d === ";" || f === b - 1) {
            if (u !== -1) {
              var g = No(e.substring(c, u).trim());
              if (!l.includes(g)) {
                d !== ";" && f++;
                var p = e.substring(c, f).trim();
                n += " " + p + ";";
              }
            }
            c = f + 1, u = -1;
          }
        }
      }
    }
    return r && (n += us(r)), o && (n += us(o, !0)), n = n.trim(), n === "" ? null : n;
  }
  return e == null ? null : String(e);
}
function qe(e, t, n, r, o, i) {
  var s = e.__className;
  if (s !== n || s === void 0) {
    var a = Zu(n, r, i);
    a == null ? e.removeAttribute("class") : t ? e.className = a : e.setAttribute("class", a), e.__className = n;
  } else if (i && o !== i)
    for (var l in i) {
      var c = !!i[l];
      (o == null || c !== !!o[l]) && e.classList.toggle(l, c);
    }
  return i;
}
function So(e, t = {}, n, r) {
  for (var o in n) {
    var i = n[o];
    t[o] !== i && (n[o] == null ? e.style.removeProperty(o) : e.style.setProperty(o, i, r));
  }
}
function at(e, t, n, r) {
  var o = e.__style;
  if (o !== t) {
    var i = Wu(t, r);
    i == null ? e.removeAttribute("style") : e.style.cssText = i, e.__style = t;
  } else r && (Array.isArray(r) ? (So(e, n?.[0], r[0]), So(e, n?.[1], r[1], "important")) : So(e, n, r));
  return r;
}
function Go(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!co(t))
      return Gc();
    for (var r of e.options)
      r.selected = t.includes(ds(r));
    return;
  }
  for (r of e.options) {
    var o = ds(r);
    if (hu(o, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Xu(e) {
  var t = new MutationObserver(() => {
    Go(e, e.__value);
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
  }), bi(() => {
    t.disconnect();
  });
}
function ds(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ut = /* @__PURE__ */ Symbol("class"), Rt = /* @__PURE__ */ Symbol("style"), Ja = /* @__PURE__ */ Symbol("is custom element"), $a = /* @__PURE__ */ Symbol("is html");
function Gu(e, t) {
  t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function de(e, t, n, r) {
  var o = el(e);
  o[t] !== (o[t] = n) && (t === "loading" && (e[Rc] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && tl(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function qu(e, t, n, r, o = !1, i = !1) {
  var s = el(e), a = s[Ja], l = !s[$a], c = t || {}, u = e.tagName === "OPTION";
  for (var f in t)
    f in n || (n[f] = null);
  n.class ? n.class = kn(n.class) : (r || n[Ut]) && (n.class = null), n[Rt] && (n.style ??= null);
  var d = tl(e);
  for (const I in n) {
    let m = n[I];
    if (u && I === "value" && m == null) {
      e.value = e.__value = "", c[I] = m;
      continue;
    }
    if (I === "class") {
      var g = e.namespaceURI === "http://www.w3.org/1999/xhtml";
      qe(e, g, m, r, t?.[Ut], n[Ut]), c[I] = m, c[Ut] = n[Ut];
      continue;
    }
    if (I === "style") {
      at(e, m, t?.[Rt], n[Rt]), c[I] = m, c[Rt] = n[Rt];
      continue;
    }
    var p = c[I];
    if (!(m === p && !(m === void 0 && e.hasAttribute(I)))) {
      c[I] = m;
      var b = I[0] + I[1];
      if (b !== "$$")
        if (b === "on") {
          const D = {}, L = "$$" + I;
          let j = I.slice(2);
          var x = Mu(j);
          if (Su(j) && (j = j.slice(0, -7), D.capture = !0), !x && p) {
            if (m != null) continue;
            e.removeEventListener(j, c[L], D), c[L] = null;
          }
          if (m != null)
            if (x)
              e[`__${j}`] = m, ho([j]);
            else {
              let V = function(W) {
                c[I].call(this, W);
              };
              c[L] = ki(j, e, V, D);
            }
          else x && (e[`__${j}`] = void 0);
        } else if (I === "style")
          de(e, I, m);
        else if (I === "autofocus")
          pu(
            /** @type {HTMLElement} */
            e,
            !!m
          );
        else if (!a && (I === "__value" || I === "value" && m != null))
          e.value = e.__value = m;
        else if (I === "selected" && u)
          Gu(
            /** @type {HTMLOptionElement} */
            e,
            m
          );
        else {
          var C = I;
          l || (C = Ou(C));
          var M = C === "defaultValue" || C === "defaultChecked";
          if (m == null && !a && !M)
            if (s[I] = null, C === "value" || C === "checked") {
              let D = (
                /** @type {HTMLInputElement} */
                e
              );
              const L = t === void 0;
              if (C === "value") {
                let j = D.defaultValue;
                D.removeAttribute(C), D.defaultValue = j, D.value = D.__value = L ? j : null;
              } else {
                let j = D.defaultChecked;
                D.removeAttribute(C), D.defaultChecked = j, D.checked = L ? j : !1;
              }
            } else
              e.removeAttribute(I);
          else M || d.includes(C) && (a || typeof m != "string") ? (e[C] = m, C in s && (s[C] = Oe)) : typeof m != "function" && de(e, C, m);
        }
    }
  }
  return c;
}
function sn(e, t, n = [], r = [], o = [], i, s = !1, a = !1) {
  ba(o, n, r, (l) => {
    var c = void 0, u = {}, f = e.nodeName === "SELECT", d = !1;
    if (Da(() => {
      var p = t(...l.map(h)), b = qu(
        e,
        c,
        p,
        i,
        s,
        a
      );
      d && f && "value" in p && Go(
        /** @type {HTMLSelectElement} */
        e,
        p.value
      );
      for (let C of Object.getOwnPropertySymbols(u))
        p[C] || Te(u[C]);
      for (let C of Object.getOwnPropertySymbols(p)) {
        var x = p[C];
        C.description === Pc && (!c || x !== c[C]) && (u[C] && Te(u[C]), u[C] = Ye(() => Ku(e, () => x))), b[C] = x;
      }
      c = b;
    }), f) {
      var g = (
        /** @type {HTMLSelectElement} */
        e
      );
      br(() => {
        Go(
          g,
          /** @type {Record<string | symbol, any>} */
          c.value,
          !0
        ), Xu(g);
      });
    }
    d = !0;
  });
}
function el(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [Ja]: e.nodeName.includes("-"),
      [$a]: e.namespaceURI === Oc
    }
  );
}
var fs = /* @__PURE__ */ new Map();
function tl(e) {
  var t = e.getAttribute("is") || e.nodeName, n = fs.get(t);
  if (n) return n;
  fs.set(t, n = []);
  for (var r, o = e, i = Element.prototype; i !== o; ) {
    r = ra(o);
    for (var s in r)
      r[s].set && n.push(s);
    o = fo(o);
  }
  return n;
}
class Ii {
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
          Ii.entries.set(n.target, n);
          for (var r of this.#e.get(n.target) || [])
            r(n);
        }
      }
    ));
  }
}
var Uu = /* @__PURE__ */ new Ii({
  box: "border-box"
});
function hs(e, t, n) {
  var r = Uu.observe(e, () => n(e[t]));
  br(() => (Ze(() => n(e[t])), r));
}
function gs(e, t) {
  return e === t || e?.[St] === t;
}
function Un(e = {}, t, n, r) {
  return br(() => {
    var o, i;
    return xi(() => {
      o = i, i = [], Ze(() => {
        e !== n(...i) && (t(e, ...i), o && gs(n(...o), e) && t(null, ...o));
      });
    }), () => {
      Ct(() => {
        i && gs(n(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Qu(e = !1) {
  const t = (
    /** @type {ComponentContextLegacy} */
    Ee
  ), n = t.l.u;
  if (!n) return;
  let r = () => qa(t.s);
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
  n.b.length && Aa(() => {
    vs(t, r), Ho(n.b);
  }), Qe(() => {
    const o = Ze(() => n.m.map(zc));
    return () => {
      for (const i of o)
        typeof i == "function" && i();
    };
  }), n.a.length && Qe(() => {
    vs(t, r), Ho(n.a);
  });
}
function vs(e, t) {
  if (e.l.s)
    for (const n of e.l.s) h(n);
  t();
}
let Pr = !1;
function Ju(e) {
  var t = Pr;
  try {
    return Pr = !1, [e(), Pr];
  } finally {
    Pr = t;
  }
}
const $u = {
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
    $u
  );
}
const ed = {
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
    if (t === St || t === la) return !1;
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
  return new Proxy({ props: e }, ed);
}
function $(e, t, n, r) {
  var o = !qn || (n & Nc) !== 0, i = (n & Cc) !== 0, s = (n & Mc) !== 0, a = (
    /** @type {V} */
    r
  ), l = !0, c = () => (l && (l = !1, a = s ? Ze(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), a), u;
  if (i) {
    var f = St in e || la in e;
    u = Jt(e, t)?.set ?? (f && t in e ? (I) => e[t] = I : void 0);
  }
  var d, g = !1;
  i ? [d, g] = Ju(() => (
    /** @type {V} */
    e[t]
  )) : d = /** @type {V} */
  e[t], d === void 0 && r !== void 0 && (d = c(), u && (o && Kc(), u(d)));
  var p;
  if (o ? p = () => {
    var I = (
      /** @type {V} */
      e[t]
    );
    return I === void 0 ? c() : (l = !0, I);
  } : p = () => {
    var I = (
      /** @type {V} */
      e[t]
    );
    return I !== void 0 && (a = /** @type {V} */
    void 0), I === void 0 ? a : I;
  }, o && (n & Sc) === 0)
    return p;
  if (u) {
    var b = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(I, m) {
        return arguments.length > 0 ? ((!o || !m || b || g) && u(m ? p() : I), I) : p();
      })
    );
  }
  var x = !1, C = ((n & kc) !== 0 ? _r : mi)(() => (x = !1, p()));
  i && h(C);
  var M = (
    /** @type {Effect} */
    me
  );
  return (
    /** @type {() => V} */
    (function(I, m) {
      if (arguments.length > 0) {
        const D = m ? h(C) : o && i ? Nt(I) : I;
        return G(C, D), x = !0, a !== void 0 && (a = D), I;
      }
      return rn && x || (M.f & Ft) !== 0 ? C.v : h(C);
    })
  );
}
var td = { value: () => {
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
function nd(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var r = "", o = n.indexOf(".");
    if (o >= 0 && (r = n.slice(o + 1), n = n.slice(0, o)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: r };
  });
}
jr.prototype = vo.prototype = {
  constructor: jr,
  on: function(e, t) {
    var n = this._, r = nd(e + "", n), o, i = -1, s = r.length;
    if (arguments.length < 2) {
      for (; ++i < s; ) if ((o = (e = r[i]).type) && (o = rd(n[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++i < s; )
      if (o = (e = r[i]).type) n[o] = ps(n[o], e.name, t);
      else if (t == null) for (o in n) n[o] = ps(n[o], e.name, null);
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
function rd(e, t) {
  for (var n = 0, r = e.length, o; n < r; ++n)
    if ((o = e[n]).name === t)
      return o.value;
}
function ps(e, t, n) {
  for (var r = 0, o = e.length; r < o; ++r)
    if (e[r].name === t) {
      e[r] = td, e = e.slice(0, r).concat(e.slice(r + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var qo = "http://www.w3.org/1999/xhtml";
const ms = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: qo,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function po(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ms.hasOwnProperty(t) ? { space: ms[t], local: e } : e;
}
function od(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === qo && t.documentElement.namespaceURI === qo ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function id(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function nl(e) {
  var t = po(e);
  return (t.local ? id : od)(t);
}
function sd() {
}
function Oi(e) {
  return e == null ? sd : function() {
    return this.querySelector(e);
  };
}
function ad(e) {
  typeof e != "function" && (e = Oi(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = new Array(s), l, c, u = 0; u < s; ++u)
      (l = i[u]) && (c = e.call(l, l.__data__, u, i)) && ("__data__" in l && (c.__data__ = l.__data__), a[u] = c);
  return new Je(r, this._parents);
}
function ld(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function cd() {
  return [];
}
function rl(e) {
  return e == null ? cd : function() {
    return this.querySelectorAll(e);
  };
}
function ud(e) {
  return function() {
    return ld(e.apply(this, arguments));
  };
}
function dd(e) {
  typeof e == "function" ? e = ud(e) : e = rl(e);
  for (var t = this._groups, n = t.length, r = [], o = [], i = 0; i < n; ++i)
    for (var s = t[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && (r.push(e.call(l, l.__data__, c, s)), o.push(l));
  return new Je(r, o);
}
function ol(e) {
  return function() {
    return this.matches(e);
  };
}
function il(e) {
  return function(t) {
    return t.matches(e);
  };
}
var fd = Array.prototype.find;
function hd(e) {
  return function() {
    return fd.call(this.children, e);
  };
}
function gd() {
  return this.firstElementChild;
}
function vd(e) {
  return this.select(e == null ? gd : hd(typeof e == "function" ? e : il(e)));
}
var pd = Array.prototype.filter;
function md() {
  return Array.from(this.children);
}
function yd(e) {
  return function() {
    return pd.call(this.children, e);
  };
}
function _d(e) {
  return this.selectAll(e == null ? md : yd(typeof e == "function" ? e : il(e)));
}
function wd(e) {
  typeof e != "function" && (e = ol(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new Je(r, this._parents);
}
function sl(e) {
  return new Array(e.length);
}
function bd() {
  return new Je(this._enter || this._groups.map(sl), this._parents);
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
function xd(e) {
  return function() {
    return e;
  };
}
function Ed(e, t, n, r, o, i) {
  for (var s = 0, a, l = t.length, c = i.length; s < c; ++s)
    (a = t[s]) ? (a.__data__ = i[s], r[s] = a) : n[s] = new qr(e, i[s]);
  for (; s < l; ++s)
    (a = t[s]) && (o[s] = a);
}
function kd(e, t, n, r, o, i, s) {
  var a, l, c = /* @__PURE__ */ new Map(), u = t.length, f = i.length, d = new Array(u), g;
  for (a = 0; a < u; ++a)
    (l = t[a]) && (d[a] = g = s.call(l, l.__data__, a, t) + "", c.has(g) ? o[a] = l : c.set(g, l));
  for (a = 0; a < f; ++a)
    g = s.call(e, i[a], a, i) + "", (l = c.get(g)) ? (r[a] = l, l.__data__ = i[a], c.delete(g)) : n[a] = new qr(e, i[a]);
  for (a = 0; a < u; ++a)
    (l = t[a]) && c.get(d[a]) === l && (o[a] = l);
}
function Nd(e) {
  return e.__data__;
}
function Sd(e, t) {
  if (!arguments.length) return Array.from(this, Nd);
  var n = t ? kd : Ed, r = this._parents, o = this._groups;
  typeof e != "function" && (e = xd(e));
  for (var i = o.length, s = new Array(i), a = new Array(i), l = new Array(i), c = 0; c < i; ++c) {
    var u = r[c], f = o[c], d = f.length, g = Cd(e.call(u, u && u.__data__, c, r)), p = g.length, b = a[c] = new Array(p), x = s[c] = new Array(p), C = l[c] = new Array(d);
    n(u, f, b, x, C, g, t);
    for (var M = 0, I = 0, m, D; M < p; ++M)
      if (m = b[M]) {
        for (M >= I && (I = M + 1); !(D = x[I]) && ++I < p; ) ;
        m._next = D || null;
      }
  }
  return s = new Je(s, r), s._enter = a, s._exit = l, s;
}
function Cd(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Md() {
  return new Je(this._exit || this._groups.map(sl), this._parents);
}
function Id(e, t, n) {
  var r = this.enter(), o = this, i = this.exit();
  return typeof e == "function" ? (r = e(r), r && (r = r.selection())) : r = r.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), n == null ? i.remove() : n(i), r && o ? r.merge(o).order() : o;
}
function Od(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, o = n.length, i = r.length, s = Math.min(o, i), a = new Array(o), l = 0; l < s; ++l)
    for (var c = n[l], u = r[l], f = c.length, d = a[l] = new Array(f), g, p = 0; p < f; ++p)
      (g = c[p] || u[p]) && (d[p] = g);
  for (; l < o; ++l)
    a[l] = n[l];
  return new Je(a, this._parents);
}
function Pd() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], o = r.length - 1, i = r[o], s; --o >= 0; )
      (s = r[o]) && (i && s.compareDocumentPosition(i) ^ 4 && i.parentNode.insertBefore(s, i), i = s);
  return this;
}
function Ad(e) {
  e || (e = Td);
  function t(f, d) {
    return f && d ? e(f.__data__, d.__data__) : !f - !d;
  }
  for (var n = this._groups, r = n.length, o = new Array(r), i = 0; i < r; ++i) {
    for (var s = n[i], a = s.length, l = o[i] = new Array(a), c, u = 0; u < a; ++u)
      (c = s[u]) && (l[u] = c);
    l.sort(t);
  }
  return new Je(o, this._parents).order();
}
function Td(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Dd() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function zd() {
  return Array.from(this);
}
function Rd() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length; o < i; ++o) {
      var s = r[o];
      if (s) return s;
    }
  return null;
}
function Ld() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Hd() {
  return !this.node();
}
function Vd(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var o = t[n], i = 0, s = o.length, a; i < s; ++i)
      (a = o[i]) && e.call(a, a.__data__, i, o);
  return this;
}
function Fd(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function jd(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Bd(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Kd(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Yd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Zd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Wd(e, t) {
  var n = po(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each((t == null ? n.local ? jd : Fd : typeof t == "function" ? n.local ? Zd : Yd : n.local ? Kd : Bd)(n, t));
}
function al(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Xd(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Gd(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function qd(e, t, n) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function Ud(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Xd : typeof t == "function" ? qd : Gd)(e, t, n ?? "")) : Bn(this.node(), e);
}
function Bn(e, t) {
  return e.style.getPropertyValue(t) || al(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Qd(e) {
  return function() {
    delete this[e];
  };
}
function Jd(e, t) {
  return function() {
    this[e] = t;
  };
}
function $d(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function ef(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Qd : typeof t == "function" ? $d : Jd)(e, t)) : this.node()[e];
}
function ll(e) {
  return e.trim().split(/^|\s+/);
}
function Pi(e) {
  return e.classList || new cl(e);
}
function cl(e) {
  this._node = e, this._names = ll(e.getAttribute("class") || "");
}
cl.prototype = {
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
function ul(e, t) {
  for (var n = Pi(e), r = -1, o = t.length; ++r < o; ) n.add(t[r]);
}
function dl(e, t) {
  for (var n = Pi(e), r = -1, o = t.length; ++r < o; ) n.remove(t[r]);
}
function tf(e) {
  return function() {
    ul(this, e);
  };
}
function nf(e) {
  return function() {
    dl(this, e);
  };
}
function rf(e, t) {
  return function() {
    (t.apply(this, arguments) ? ul : dl)(this, e);
  };
}
function of(e, t) {
  var n = ll(e + "");
  if (arguments.length < 2) {
    for (var r = Pi(this.node()), o = -1, i = n.length; ++o < i; ) if (!r.contains(n[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? rf : t ? tf : nf)(n, t));
}
function sf() {
  this.textContent = "";
}
function af(e) {
  return function() {
    this.textContent = e;
  };
}
function lf(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function cf(e) {
  return arguments.length ? this.each(e == null ? sf : (typeof e == "function" ? lf : af)(e)) : this.node().textContent;
}
function uf() {
  this.innerHTML = "";
}
function df(e) {
  return function() {
    this.innerHTML = e;
  };
}
function ff(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function hf(e) {
  return arguments.length ? this.each(e == null ? uf : (typeof e == "function" ? ff : df)(e)) : this.node().innerHTML;
}
function gf() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function vf() {
  return this.each(gf);
}
function pf() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function mf() {
  return this.each(pf);
}
function yf(e) {
  var t = typeof e == "function" ? e : nl(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function _f() {
  return null;
}
function wf(e, t) {
  var n = typeof e == "function" ? e : nl(e), r = t == null ? _f : typeof t == "function" ? t : Oi(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function bf() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function xf() {
  return this.each(bf);
}
function Ef() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function kf() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Nf(e) {
  return this.select(e ? kf : Ef);
}
function Sf(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Cf(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Mf(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", r = t.indexOf(".");
    return r >= 0 && (n = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: n };
  });
}
function If(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, o = t.length, i; n < o; ++n)
        i = t[n], (!e.type || i.type === e.type) && i.name === e.name ? this.removeEventListener(i.type, i.listener, i.options) : t[++r] = i;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function Of(e, t, n) {
  return function() {
    var r = this.__on, o, i = Cf(t);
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
function Pf(e, t, n) {
  var r = Mf(e + ""), o, i = r.length, s;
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
  for (a = t ? Of : If, o = 0; o < i; ++o) this.each(a(r[o], t, n));
  return this;
}
function fl(e, t, n) {
  var r = al(e), o = r.CustomEvent;
  typeof o == "function" ? o = new o(t, n) : (o = r.document.createEvent("Event"), n ? (o.initEvent(t, n.bubbles, n.cancelable), o.detail = n.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function Af(e, t) {
  return function() {
    return fl(this, e, t);
  };
}
function Tf(e, t) {
  return function() {
    return fl(this, e, t.apply(this, arguments));
  };
}
function Df(e, t) {
  return this.each((typeof t == "function" ? Tf : Af)(e, t));
}
function* zf() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], o = 0, i = r.length, s; o < i; ++o)
      (s = r[o]) && (yield s);
}
var hl = [null];
function Je(e, t) {
  this._groups = e, this._parents = t;
}
function kr() {
  return new Je([[document.documentElement]], hl);
}
function Rf() {
  return this;
}
Je.prototype = kr.prototype = {
  constructor: Je,
  select: ad,
  selectAll: dd,
  selectChild: vd,
  selectChildren: _d,
  filter: wd,
  data: Sd,
  enter: bd,
  exit: Md,
  join: Id,
  merge: Od,
  selection: Rf,
  order: Pd,
  sort: Ad,
  call: Dd,
  nodes: zd,
  node: Rd,
  size: Ld,
  empty: Hd,
  each: Vd,
  attr: Wd,
  style: Ud,
  property: ef,
  classed: of,
  text: cf,
  html: hf,
  raise: vf,
  lower: mf,
  append: yf,
  insert: wf,
  remove: xf,
  clone: Nf,
  datum: Sf,
  on: Pf,
  dispatch: Df,
  [Symbol.iterator]: zf
};
function ft(e) {
  return typeof e == "string" ? new Je([[document.querySelector(e)]], [document.documentElement]) : new Je([[e]], hl);
}
function Lf(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Et(e, t) {
  if (e = Lf(e), t === void 0 && (t = e.currentTarget), t) {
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
const Hf = { passive: !1 }, ur = { capture: !0, passive: !1 };
function Co(e) {
  e.stopImmediatePropagation();
}
function zn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function gl(e) {
  var t = e.document.documentElement, n = ft(e).on("dragstart.drag", zn, ur);
  "onselectstart" in t ? n.on("selectstart.drag", zn, ur) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function vl(e, t) {
  var n = e.document.documentElement, r = ft(e).on("dragstart.drag", null);
  t && (r.on("click.drag", zn, ur), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Ar = (e) => () => e;
function Uo(e, {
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
Uo.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function Vf(e) {
  return !e.ctrlKey && !e.button;
}
function Ff() {
  return this.parentNode;
}
function jf(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Bf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Kf() {
  var e = Vf, t = Ff, n = jf, r = Bf, o = {}, i = vo("start", "drag", "end"), s = 0, a, l, c, u, f = 0;
  function d(m) {
    m.on("mousedown.drag", g).filter(r).on("touchstart.drag", x).on("touchmove.drag", C, Hf).on("touchend.drag touchcancel.drag", M).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function g(m, D) {
    if (!(u || !e.call(this, m, D))) {
      var L = I(this, t.call(this, m, D), m, D, "mouse");
      L && (ft(m.view).on("mousemove.drag", p, ur).on("mouseup.drag", b, ur), gl(m.view), Co(m), c = !1, a = m.clientX, l = m.clientY, L("start", m));
    }
  }
  function p(m) {
    if (zn(m), !c) {
      var D = m.clientX - a, L = m.clientY - l;
      c = D * D + L * L > f;
    }
    o.mouse("drag", m);
  }
  function b(m) {
    ft(m.view).on("mousemove.drag mouseup.drag", null), vl(m.view, c), zn(m), o.mouse("end", m);
  }
  function x(m, D) {
    if (e.call(this, m, D)) {
      var L = m.changedTouches, j = t.call(this, m, D), V = L.length, W, H;
      for (W = 0; W < V; ++W)
        (H = I(this, j, m, D, L[W].identifier, L[W])) && (Co(m), H("start", m, L[W]));
    }
  }
  function C(m) {
    var D = m.changedTouches, L = D.length, j, V;
    for (j = 0; j < L; ++j)
      (V = o[D[j].identifier]) && (zn(m), V("drag", m, D[j]));
  }
  function M(m) {
    var D = m.changedTouches, L = D.length, j, V;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), j = 0; j < L; ++j)
      (V = o[D[j].identifier]) && (Co(m), V("end", m, D[j]));
  }
  function I(m, D, L, j, V, W) {
    var H = i.copy(), N = Et(W || L, D), E, k, v;
    if ((v = n.call(m, new Uo("beforestart", {
      sourceEvent: L,
      target: d,
      identifier: V,
      active: s,
      x: N[0],
      y: N[1],
      dx: 0,
      dy: 0,
      dispatch: H
    }), j)) != null)
      return E = v.x - N[0] || 0, k = v.y - N[1] || 0, function w(y, O, R) {
        var T = N, F;
        switch (y) {
          case "start":
            o[V] = w, F = s++;
            break;
          case "end":
            delete o[V], --s;
          // falls through
          case "drag":
            N = Et(R || O, D), F = s;
            break;
        }
        H.call(
          y,
          m,
          new Uo(y, {
            sourceEvent: O,
            subject: v,
            target: d,
            identifier: V,
            active: F,
            x: N[0] + E,
            y: N[1] + k,
            dx: N[0] - T[0],
            dy: N[1] - T[1],
            dispatch: H
          }),
          j
        );
      };
  }
  return d.filter = function(m) {
    return arguments.length ? (e = typeof m == "function" ? m : Ar(!!m), d) : e;
  }, d.container = function(m) {
    return arguments.length ? (t = typeof m == "function" ? m : Ar(m), d) : t;
  }, d.subject = function(m) {
    return arguments.length ? (n = typeof m == "function" ? m : Ar(m), d) : n;
  }, d.touchable = function(m) {
    return arguments.length ? (r = typeof m == "function" ? m : Ar(!!m), d) : r;
  }, d.on = function() {
    var m = i.on.apply(i, arguments);
    return m === i ? d : m;
  }, d.clickDistance = function(m) {
    return arguments.length ? (f = (m = +m) * m, d) : Math.sqrt(f);
  }, d;
}
function Ai(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function pl(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function Nr() {
}
var dr = 0.7, Ur = 1 / dr, Rn = "\\s*([+-]?\\d+)\\s*", fr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Mt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Yf = /^#([0-9a-f]{3,8})$/, Zf = new RegExp(`^rgb\\(${Rn},${Rn},${Rn}\\)$`), Wf = new RegExp(`^rgb\\(${Mt},${Mt},${Mt}\\)$`), Xf = new RegExp(`^rgba\\(${Rn},${Rn},${Rn},${fr}\\)$`), Gf = new RegExp(`^rgba\\(${Mt},${Mt},${Mt},${fr}\\)$`), qf = new RegExp(`^hsl\\(${fr},${Mt},${Mt}\\)$`), Uf = new RegExp(`^hsla\\(${fr},${Mt},${Mt},${fr}\\)$`), ys = {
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
Ai(Nr, yn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: _s,
  // Deprecated! Use color.formatHex.
  formatHex: _s,
  formatHex8: Qf,
  formatHsl: Jf,
  formatRgb: ws,
  toString: ws
});
function _s() {
  return this.rgb().formatHex();
}
function Qf() {
  return this.rgb().formatHex8();
}
function Jf() {
  return ml(this).formatHsl();
}
function ws() {
  return this.rgb().formatRgb();
}
function yn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Yf.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? bs(t) : n === 3 ? new We(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Tr(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Tr(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Zf.exec(e)) ? new We(t[1], t[2], t[3], 1) : (t = Wf.exec(e)) ? new We(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Xf.exec(e)) ? Tr(t[1], t[2], t[3], t[4]) : (t = Gf.exec(e)) ? Tr(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = qf.exec(e)) ? ks(t[1], t[2] / 100, t[3] / 100, 1) : (t = Uf.exec(e)) ? ks(t[1], t[2] / 100, t[3] / 100, t[4]) : ys.hasOwnProperty(e) ? bs(ys[e]) : e === "transparent" ? new We(NaN, NaN, NaN, 0) : null;
}
function bs(e) {
  return new We(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Tr(e, t, n, r) {
  return r <= 0 && (e = t = n = NaN), new We(e, t, n, r);
}
function $f(e) {
  return e instanceof Nr || (e = yn(e)), e ? (e = e.rgb(), new We(e.r, e.g, e.b, e.opacity)) : new We();
}
function Qo(e, t, n, r) {
  return arguments.length === 1 ? $f(e) : new We(e, t, n, r ?? 1);
}
function We(e, t, n, r) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Ai(We, Qo, pl(Nr, {
  brighter(e) {
    return e = e == null ? Ur : Math.pow(Ur, e), new We(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? dr : Math.pow(dr, e), new We(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new We(gn(this.r), gn(this.g), gn(this.b), Qr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: xs,
  // Deprecated! Use color.formatHex.
  formatHex: xs,
  formatHex8: eh,
  formatRgb: Es,
  toString: Es
}));
function xs() {
  return `#${dn(this.r)}${dn(this.g)}${dn(this.b)}`;
}
function eh() {
  return `#${dn(this.r)}${dn(this.g)}${dn(this.b)}${dn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Es() {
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
function ks(e, t, n, r) {
  return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new ht(e, t, n, r);
}
function ml(e) {
  if (e instanceof ht) return new ht(e.h, e.s, e.l, e.opacity);
  if (e instanceof Nr || (e = yn(e)), !e) return new ht();
  if (e instanceof ht) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, r = e.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), s = NaN, a = i - o, l = (i + o) / 2;
  return a ? (t === i ? s = (n - r) / a + (n < r) * 6 : n === i ? s = (r - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? i + o : 2 - i - o, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new ht(s, a, l, e.opacity);
}
function th(e, t, n, r) {
  return arguments.length === 1 ? ml(e) : new ht(e, t, n, r ?? 1);
}
function ht(e, t, n, r) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Ai(ht, th, pl(Nr, {
  brighter(e) {
    return e = e == null ? Ur : Math.pow(Ur, e), new ht(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? dr : Math.pow(dr, e), new ht(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new We(
      Mo(e >= 240 ? e - 240 : e + 120, o, r),
      Mo(e, o, r),
      Mo(e < 120 ? e + 240 : e - 120, o, r),
      this.opacity
    );
  },
  clamp() {
    return new ht(Ns(this.h), Dr(this.s), Dr(this.l), Qr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Qr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ns(this.h)}, ${Dr(this.s) * 100}%, ${Dr(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ns(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Dr(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Mo(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Ti = (e) => () => e;
function nh(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function rh(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(r) {
    return Math.pow(e + r * t, n);
  };
}
function oh(e) {
  return (e = +e) == 1 ? yl : function(t, n) {
    return n - t ? rh(t, n, e) : Ti(isNaN(t) ? n : t);
  };
}
function yl(e, t) {
  var n = t - e;
  return n ? nh(e, n) : Ti(isNaN(e) ? t : e);
}
const Jr = (function e(t) {
  var n = oh(t);
  function r(o, i) {
    var s = n((o = Qo(o)).r, (i = Qo(i)).r), a = n(o.g, i.g), l = n(o.b, i.b), c = yl(o.opacity, i.opacity);
    return function(u) {
      return o.r = s(u), o.g = a(u), o.b = l(u), o.opacity = c(u), o + "";
    };
  }
  return r.gamma = e, r;
})(1);
function ih(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), o;
  return function(i) {
    for (o = 0; o < n; ++o) r[o] = e[o] * (1 - i) + t[o] * i;
    return r;
  };
}
function sh(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function ah(e, t) {
  var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, o = new Array(r), i = new Array(n), s;
  for (s = 0; s < r; ++s) o[s] = lr(e[s], t[s]);
  for (; s < n; ++s) i[s] = t[s];
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = o[s](a);
    return i;
  };
}
function lh(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(r) {
    return n.setTime(e * (1 - r) + t * r), n;
  };
}
function kt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function ch(e, t) {
  var n = {}, r = {}, o;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (o in t)
    o in e ? n[o] = lr(e[o], t[o]) : r[o] = t[o];
  return function(i) {
    for (o in n) r[o] = n[o](i);
    return r;
  };
}
var Jo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Io = new RegExp(Jo.source, "g");
function uh(e) {
  return function() {
    return e;
  };
}
function dh(e) {
  return function(t) {
    return e(t) + "";
  };
}
function _l(e, t) {
  var n = Jo.lastIndex = Io.lastIndex = 0, r, o, i, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (r = Jo.exec(e)) && (o = Io.exec(t)); )
    (i = o.index) > n && (i = t.slice(n, i), a[s] ? a[s] += i : a[++s] = i), (r = r[0]) === (o = o[0]) ? a[s] ? a[s] += o : a[++s] = o : (a[++s] = null, l.push({ i: s, x: kt(r, o) })), n = Io.lastIndex;
  return n < t.length && (i = t.slice(n), a[s] ? a[s] += i : a[++s] = i), a.length < 2 ? l[0] ? dh(l[0].x) : uh(t) : (t = l.length, function(c) {
    for (var u = 0, f; u < t; ++u) a[(f = l[u]).i] = f.x(c);
    return a.join("");
  });
}
function lr(e, t) {
  var n = typeof t, r;
  return t == null || n === "boolean" ? Ti(t) : (n === "number" ? kt : n === "string" ? (r = yn(t)) ? (t = r, Jr) : _l : t instanceof yn ? Jr : t instanceof Date ? lh : sh(t) ? ih : Array.isArray(t) ? ah : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? ch : kt)(e, t);
}
var Ss = 180 / Math.PI, $o = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function wl(e, t, n, r, o, i) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * r) && (n -= e * l, r -= t * l), (a = Math.sqrt(n * n + r * r)) && (n /= a, r /= a, l /= a), e * r < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: o,
    translateY: i,
    rotate: Math.atan2(t, e) * Ss,
    skewX: Math.atan(l) * Ss,
    scaleX: s,
    scaleY: a
  };
}
var zr;
function fh(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? $o : wl(t.a, t.b, t.c, t.d, t.e, t.f);
}
function hh(e) {
  return e == null || (zr || (zr = document.createElementNS("http://www.w3.org/2000/svg", "g")), zr.setAttribute("transform", e), !(e = zr.transform.baseVal.consolidate())) ? $o : (e = e.matrix, wl(e.a, e.b, e.c, e.d, e.e, e.f));
}
function bl(e, t, n, r) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function i(c, u, f, d, g, p) {
    if (c !== f || u !== d) {
      var b = g.push("translate(", null, t, null, n);
      p.push({ i: b - 4, x: kt(c, f) }, { i: b - 2, x: kt(u, d) });
    } else (f || d) && g.push("translate(" + f + t + d + n);
  }
  function s(c, u, f, d) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), d.push({ i: f.push(o(f) + "rotate(", null, r) - 2, x: kt(c, u) })) : u && f.push(o(f) + "rotate(" + u + r);
  }
  function a(c, u, f, d) {
    c !== u ? d.push({ i: f.push(o(f) + "skewX(", null, r) - 2, x: kt(c, u) }) : u && f.push(o(f) + "skewX(" + u + r);
  }
  function l(c, u, f, d, g, p) {
    if (c !== f || u !== d) {
      var b = g.push(o(g) + "scale(", null, ",", null, ")");
      p.push({ i: b - 4, x: kt(c, f) }, { i: b - 2, x: kt(u, d) });
    } else (f !== 1 || d !== 1) && g.push(o(g) + "scale(" + f + "," + d + ")");
  }
  return function(c, u) {
    var f = [], d = [];
    return c = e(c), u = e(u), i(c.translateX, c.translateY, u.translateX, u.translateY, f, d), s(c.rotate, u.rotate, f, d), a(c.skewX, u.skewX, f, d), l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, f, d), c = u = null, function(g) {
      for (var p = -1, b = d.length, x; ++p < b; ) f[(x = d[p]).i] = x.x(g);
      return f.join("");
    };
  };
}
var gh = bl(fh, "px, ", "px)", "deg)"), vh = bl(hh, ", ", ")", ")"), ph = 1e-12;
function Cs(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function mh(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function yh(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Br = (function e(t, n, r) {
  function o(i, s) {
    var a = i[0], l = i[1], c = i[2], u = s[0], f = s[1], d = s[2], g = u - a, p = f - l, b = g * g + p * p, x, C;
    if (b < ph)
      C = Math.log(d / c) / t, x = function(j) {
        return [
          a + j * g,
          l + j * p,
          c * Math.exp(t * j * C)
        ];
      };
    else {
      var M = Math.sqrt(b), I = (d * d - c * c + r * b) / (2 * c * n * M), m = (d * d - c * c - r * b) / (2 * d * n * M), D = Math.log(Math.sqrt(I * I + 1) - I), L = Math.log(Math.sqrt(m * m + 1) - m);
      C = (L - D) / t, x = function(j) {
        var V = j * C, W = Cs(D), H = c / (n * M) * (W * yh(t * V + D) - mh(D));
        return [
          a + H * g,
          l + H * p,
          c * W / Cs(t * V + D)
        ];
      };
    }
    return x.duration = C * 1e3 * t / Math.SQRT2, x;
  }
  return o.rho = function(i) {
    var s = Math.max(1e-3, +i), a = s * s, l = a * a;
    return e(s, a, l);
  }, o;
})(Math.SQRT2, 2, 4);
var Kn = 0, ir = 0, tr = 0, xl = 1e3, $r, sr, eo = 0, _n = 0, mo = 0, hr = typeof performance == "object" && performance.now ? performance : Date, El = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Di() {
  return _n || (El(_h), _n = hr.now() + mo);
}
function _h() {
  _n = 0;
}
function to() {
  this._call = this._time = this._next = null;
}
to.prototype = kl.prototype = {
  constructor: to,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Di() : +n) + (t == null ? 0 : +t), !this._next && sr !== this && (sr ? sr._next = this : $r = this, sr = this), this._call = e, this._time = n, ei();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ei());
  }
};
function kl(e, t, n) {
  var r = new to();
  return r.restart(e, t, n), r;
}
function wh() {
  Di(), ++Kn;
  for (var e = $r, t; e; )
    (t = _n - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Kn;
}
function Ms() {
  _n = (eo = hr.now()) + mo, Kn = ir = 0;
  try {
    wh();
  } finally {
    Kn = 0, xh(), _n = 0;
  }
}
function bh() {
  var e = hr.now(), t = e - eo;
  t > xl && (mo -= t, eo = e);
}
function xh() {
  for (var e, t = $r, n, r = 1 / 0; t; )
    t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $r = n);
  sr = e, ei(r);
}
function ei(e) {
  if (!Kn) {
    ir && (ir = clearTimeout(ir));
    var t = e - _n;
    t > 24 ? (e < 1 / 0 && (ir = setTimeout(Ms, e - hr.now() - mo)), tr && (tr = clearInterval(tr))) : (tr || (eo = hr.now(), tr = setInterval(bh, xl)), Kn = 1, El(Ms));
  }
}
function Is(e, t, n) {
  var r = new to();
  return t = t == null ? 0 : +t, r.restart((o) => {
    r.stop(), e(o + t);
  }, t, n), r;
}
var Eh = vo("start", "end", "cancel", "interrupt"), kh = [], Nl = 0, Os = 1, ti = 2, Kr = 3, Ps = 4, ni = 5, Yr = 6;
function yo(e, t, n, r, o, i) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Nh(e, n, {
    name: t,
    index: r,
    // For context during callback.
    group: o,
    // For context during callback.
    on: Eh,
    tween: kh,
    time: i.time,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    timer: null,
    state: Nl
  });
}
function zi(e, t) {
  var n = wt(e, t);
  if (n.state > Nl) throw new Error("too late; already scheduled");
  return n;
}
function Pt(e, t) {
  var n = wt(e, t);
  if (n.state > Kr) throw new Error("too late; already running");
  return n;
}
function wt(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Nh(e, t, n) {
  var r = e.__transition, o;
  r[t] = n, n.timer = kl(i, 0, n.time);
  function i(c) {
    n.state = Os, n.timer.restart(s, n.delay, n.time), n.delay <= c && s(c - n.delay);
  }
  function s(c) {
    var u, f, d, g;
    if (n.state !== Os) return l();
    for (u in r)
      if (g = r[u], g.name === n.name) {
        if (g.state === Kr) return Is(s);
        g.state === Ps ? (g.state = Yr, g.timer.stop(), g.on.call("interrupt", e, e.__data__, g.index, g.group), delete r[u]) : +u < t && (g.state = Yr, g.timer.stop(), g.on.call("cancel", e, e.__data__, g.index, g.group), delete r[u]);
      }
    if (Is(function() {
      n.state === Kr && (n.state = Ps, n.timer.restart(a, n.delay, n.time), a(c));
    }), n.state = ti, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ti) {
      for (n.state = Kr, o = new Array(d = n.tween.length), u = 0, f = -1; u < d; ++u)
        (g = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (o[++f] = g);
      o.length = f + 1;
    }
  }
  function a(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(l), n.state = ni, 1), f = -1, d = o.length; ++f < d; )
      o[f].call(e, u);
    n.state === ni && (n.on.call("end", e, e.__data__, n.index, n.group), l());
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
      o = r.state > ti && r.state < ni, r.state = Yr, r.timer.stop(), r.on.call(o ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[s];
    }
    i && delete e.__transition;
  }
}
function Sh(e) {
  return this.each(function() {
    Zr(this, e);
  });
}
function Ch(e, t) {
  var n, r;
  return function() {
    var o = Pt(this, e), i = o.tween;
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
function Mh(e, t, n) {
  var r, o;
  if (typeof n != "function") throw new Error();
  return function() {
    var i = Pt(this, e), s = i.tween;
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
function Ih(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var r = wt(this.node(), n).tween, o = 0, i = r.length, s; o < i; ++o)
      if ((s = r[o]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Ch : Mh)(n, e, t));
}
function Ri(e, t, n) {
  var r = e._id;
  return e.each(function() {
    var o = Pt(this, r);
    (o.value || (o.value = {}))[t] = n.apply(this, arguments);
  }), function(o) {
    return wt(o, r).value[t];
  };
}
function Sl(e, t) {
  var n;
  return (typeof t == "number" ? kt : t instanceof yn ? Jr : (n = yn(t)) ? (t = n, Jr) : _l)(e, t);
}
function Oh(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Ph(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Ah(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Th(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function Dh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function zh(e, t, n) {
  var r, o, i;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a)));
  };
}
function Rh(e, t) {
  var n = po(e), r = n === "transform" ? vh : Sl;
  return this.attrTween(e, typeof t == "function" ? (n.local ? zh : Dh)(n, r, Ri(this, "attr." + e, t)) : t == null ? (n.local ? Ph : Oh)(n) : (n.local ? Th : Ah)(n, r, t));
}
function Lh(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Hh(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Vh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && Hh(e, i)), n;
  }
  return o._value = t, o;
}
function Fh(e, t) {
  var n, r;
  function o() {
    var i = t.apply(this, arguments);
    return i !== r && (n = (r = i) && Lh(e, i)), n;
  }
  return o._value = t, o;
}
function jh(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var r = po(e);
  return this.tween(n, (r.local ? Vh : Fh)(r, t));
}
function Bh(e, t) {
  return function() {
    zi(this, e).delay = +t.apply(this, arguments);
  };
}
function Kh(e, t) {
  return t = +t, function() {
    zi(this, e).delay = t;
  };
}
function Yh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Bh : Kh)(t, e)) : wt(this.node(), t).delay;
}
function Zh(e, t) {
  return function() {
    Pt(this, e).duration = +t.apply(this, arguments);
  };
}
function Wh(e, t) {
  return t = +t, function() {
    Pt(this, e).duration = t;
  };
}
function Xh(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Zh : Wh)(t, e)) : wt(this.node(), t).duration;
}
function Gh(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Pt(this, e).ease = t;
  };
}
function qh(e) {
  var t = this._id;
  return arguments.length ? this.each(Gh(t, e)) : wt(this.node(), t).ease;
}
function Uh(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    Pt(this, e).ease = n;
  };
}
function Qh(e) {
  if (typeof e != "function") throw new Error();
  return this.each(Uh(this._id, e));
}
function Jh(e) {
  typeof e != "function" && (e = ol(e));
  for (var t = this._groups, n = t.length, r = new Array(n), o = 0; o < n; ++o)
    for (var i = t[o], s = i.length, a = r[o] = [], l, c = 0; c < s; ++c)
      (l = i[c]) && e.call(l, l.__data__, c, i) && a.push(l);
  return new Kt(r, this._parents, this._name, this._id);
}
function $h(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, r = t.length, o = n.length, i = Math.min(r, o), s = new Array(r), a = 0; a < i; ++a)
    for (var l = t[a], c = n[a], u = l.length, f = s[a] = new Array(u), d, g = 0; g < u; ++g)
      (d = l[g] || c[g]) && (f[g] = d);
  for (; a < r; ++a)
    s[a] = t[a];
  return new Kt(s, this._parents, this._name, this._id);
}
function eg(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function tg(e, t, n) {
  var r, o, i = eg(t) ? zi : Pt;
  return function() {
    var s = i(this, e), a = s.on;
    a !== r && (o = (r = a).copy()).on(t, n), s.on = o;
  };
}
function ng(e, t) {
  var n = this._id;
  return arguments.length < 2 ? wt(this.node(), n).on.on(e) : this.each(tg(n, e, t));
}
function rg(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function og() {
  return this.on("end.remove", rg(this._id));
}
function ig(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Oi(e));
  for (var r = this._groups, o = r.length, i = new Array(o), s = 0; s < o; ++s)
    for (var a = r[s], l = a.length, c = i[s] = new Array(l), u, f, d = 0; d < l; ++d)
      (u = a[d]) && (f = e.call(u, u.__data__, d, a)) && ("__data__" in u && (f.__data__ = u.__data__), c[d] = f, yo(c[d], t, n, d, c, wt(u, n)));
  return new Kt(i, this._parents, t, n);
}
function sg(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = rl(e));
  for (var r = this._groups, o = r.length, i = [], s = [], a = 0; a < o; ++a)
    for (var l = r[a], c = l.length, u, f = 0; f < c; ++f)
      if (u = l[f]) {
        for (var d = e.call(u, u.__data__, f, l), g, p = wt(u, n), b = 0, x = d.length; b < x; ++b)
          (g = d[b]) && yo(g, t, n, b, d, p);
        i.push(d), s.push(u);
      }
  return new Kt(i, s, t, n);
}
var ag = kr.prototype.constructor;
function lg() {
  return new ag(this._groups, this._parents);
}
function cg(e, t) {
  var n, r, o;
  return function() {
    var i = Bn(this, e), s = (this.style.removeProperty(e), Bn(this, e));
    return i === s ? null : i === n && s === r ? o : o = t(n = i, r = s);
  };
}
function Cl(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function ug(e, t, n) {
  var r, o = n + "", i;
  return function() {
    var s = Bn(this, e);
    return s === o ? null : s === r ? i : i = t(r = s, n);
  };
}
function dg(e, t, n) {
  var r, o, i;
  return function() {
    var s = Bn(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Bn(this, e))), s === l ? null : s === r && l === o ? i : (o = l, i = t(r = s, a));
  };
}
function fg(e, t) {
  var n, r, o, i = "style." + t, s = "end." + i, a;
  return function() {
    var l = Pt(this, e), c = l.on, u = l.value[i] == null ? a || (a = Cl(t)) : void 0;
    (c !== n || o !== u) && (r = (n = c).copy()).on(s, o = u), l.on = r;
  };
}
function hg(e, t, n) {
  var r = (e += "") == "transform" ? gh : Sl;
  return t == null ? this.styleTween(e, cg(e, r)).on("end.style." + e, Cl(e)) : typeof t == "function" ? this.styleTween(e, dg(e, r, Ri(this, "style." + e, t))).each(fg(this._id, e)) : this.styleTween(e, ug(e, r, t), n).on("end.style." + e, null);
}
function gg(e, t, n) {
  return function(r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function vg(e, t, n) {
  var r, o;
  function i() {
    var s = t.apply(this, arguments);
    return s !== o && (r = (o = s) && gg(e, s, n)), r;
  }
  return i._value = t, i;
}
function pg(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, vg(e, t, n ?? ""));
}
function mg(e) {
  return function() {
    this.textContent = e;
  };
}
function yg(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function _g(e) {
  return this.tween("text", typeof e == "function" ? yg(Ri(this, "text", e)) : mg(e == null ? "" : e + ""));
}
function wg(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function bg(e) {
  var t, n;
  function r() {
    var o = e.apply(this, arguments);
    return o !== n && (t = (n = o) && wg(o)), t;
  }
  return r._value = e, r;
}
function xg(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, bg(e));
}
function Eg() {
  for (var e = this._name, t = this._id, n = Ml(), r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      if (l = s[c]) {
        var u = wt(l, t);
        yo(l, e, n, c, s, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Kt(r, this._parents, e, n);
}
function kg() {
  var e, t, n = this, r = n._id, o = n.size();
  return new Promise(function(i, s) {
    var a = { value: s }, l = { value: function() {
      --o === 0 && i();
    } };
    n.each(function() {
      var c = Pt(this, r), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), c.on = t;
    }), o === 0 && i();
  });
}
var Ng = 0;
function Kt(e, t, n, r) {
  this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Ml() {
  return ++Ng;
}
var Dt = kr.prototype;
Kt.prototype = {
  constructor: Kt,
  select: ig,
  selectAll: sg,
  selectChild: Dt.selectChild,
  selectChildren: Dt.selectChildren,
  filter: Jh,
  merge: $h,
  selection: lg,
  transition: Eg,
  call: Dt.call,
  nodes: Dt.nodes,
  node: Dt.node,
  size: Dt.size,
  empty: Dt.empty,
  each: Dt.each,
  on: ng,
  attr: Rh,
  attrTween: jh,
  style: hg,
  styleTween: pg,
  text: _g,
  textTween: xg,
  remove: og,
  tween: Ih,
  delay: Yh,
  duration: Xh,
  ease: qh,
  easeVarying: Qh,
  end: kg,
  [Symbol.iterator]: Dt[Symbol.iterator]
};
function Sg(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Cg = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Sg
};
function Mg(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Ig(e) {
  var t, n;
  e instanceof Kt ? (t = e._id, e = e._name) : (t = Ml(), (n = Cg).time = Di(), e = e == null ? null : e + "");
  for (var r = this._groups, o = r.length, i = 0; i < o; ++i)
    for (var s = r[i], a = s.length, l, c = 0; c < a; ++c)
      (l = s[c]) && yo(l, e, t, c, s, n || Mg(l, t));
  return new Kt(r, this._parents, e, t);
}
kr.prototype.interrupt = Sh;
kr.prototype.transition = Ig;
const Rr = (e) => () => e;
function Og(e, {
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
Il.prototype = Ht.prototype;
function Il(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return _o;
  return e.__zoom;
}
function Oo(e) {
  e.stopImmediatePropagation();
}
function nr(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Pg(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Ag() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function As() {
  return this.__zoom || _o;
}
function Tg(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Dg() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function zg(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0], o = e.invertX(t[1][0]) - n[1][0], i = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    o > r ? (r + o) / 2 : Math.min(0, r) || Math.max(0, o),
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s)
  );
}
function Rg() {
  var e = Pg, t = Ag, n = zg, r = Tg, o = Dg, i = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Br, c = vo("start", "zoom", "end"), u, f, d, g = 500, p = 150, b = 0, x = 10;
  function C(v) {
    v.property("__zoom", As).on("wheel.zoom", V, { passive: !1 }).on("mousedown.zoom", W).on("dblclick.zoom", H).filter(o).on("touchstart.zoom", N).on("touchmove.zoom", E).on("touchend.zoom touchcancel.zoom", k).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(v, w, y, O) {
    var R = v.selection ? v.selection() : v;
    R.property("__zoom", As), v !== R ? D(v, w, y, O) : R.interrupt().each(function() {
      L(this, arguments).event(O).start().zoom(null, typeof w == "function" ? w.apply(this, arguments) : w).end();
    });
  }, C.scaleBy = function(v, w, y, O) {
    C.scaleTo(v, function() {
      var R = this.__zoom.k, T = typeof w == "function" ? w.apply(this, arguments) : w;
      return R * T;
    }, y, O);
  }, C.scaleTo = function(v, w, y, O) {
    C.transform(v, function() {
      var R = t.apply(this, arguments), T = this.__zoom, F = y == null ? m(R) : typeof y == "function" ? y.apply(this, arguments) : y, K = T.invert(F), Y = typeof w == "function" ? w.apply(this, arguments) : w;
      return n(I(M(T, Y), F, K), R, s);
    }, y, O);
  }, C.translateBy = function(v, w, y, O) {
    C.transform(v, function() {
      return n(this.__zoom.translate(
        typeof w == "function" ? w.apply(this, arguments) : w,
        typeof y == "function" ? y.apply(this, arguments) : y
      ), t.apply(this, arguments), s);
    }, null, O);
  }, C.translateTo = function(v, w, y, O, R) {
    C.transform(v, function() {
      var T = t.apply(this, arguments), F = this.__zoom, K = O == null ? m(T) : typeof O == "function" ? O.apply(this, arguments) : O;
      return n(_o.translate(K[0], K[1]).scale(F.k).translate(
        typeof w == "function" ? -w.apply(this, arguments) : -w,
        typeof y == "function" ? -y.apply(this, arguments) : -y
      ), T, s);
    }, O, R);
  };
  function M(v, w) {
    return w = Math.max(i[0], Math.min(i[1], w)), w === v.k ? v : new Ht(w, v.x, v.y);
  }
  function I(v, w, y) {
    var O = w[0] - y[0] * v.k, R = w[1] - y[1] * v.k;
    return O === v.x && R === v.y ? v : new Ht(v.k, O, R);
  }
  function m(v) {
    return [(+v[0][0] + +v[1][0]) / 2, (+v[0][1] + +v[1][1]) / 2];
  }
  function D(v, w, y, O) {
    v.on("start.zoom", function() {
      L(this, arguments).event(O).start();
    }).on("interrupt.zoom end.zoom", function() {
      L(this, arguments).event(O).end();
    }).tween("zoom", function() {
      var R = this, T = arguments, F = L(R, T).event(O), K = t.apply(R, T), Y = y == null ? m(K) : typeof y == "function" ? y.apply(R, T) : y, Z = Math.max(K[1][0] - K[0][0], K[1][1] - K[0][1]), S = R.__zoom, _ = typeof w == "function" ? w.apply(R, T) : w, P = l(S.invert(Y).concat(Z / S.k), _.invert(Y).concat(Z / _.k));
      return function(A) {
        if (A === 1) A = _;
        else {
          var B = P(A), X = Z / B[2];
          A = new Ht(X, Y[0] - B[0] * X, Y[1] - B[1] * X);
        }
        F.zoom(null, A);
      };
    });
  }
  function L(v, w, y) {
    return !y && v.__zooming || new j(v, w);
  }
  function j(v, w) {
    this.that = v, this.args = w, this.active = 0, this.sourceEvent = null, this.extent = t.apply(v, w), this.taps = 0;
  }
  j.prototype = {
    event: function(v) {
      return v && (this.sourceEvent = v), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(v, w) {
      return this.mouse && v !== "mouse" && (this.mouse[1] = w.invert(this.mouse[0])), this.touch0 && v !== "touch" && (this.touch0[1] = w.invert(this.touch0[0])), this.touch1 && v !== "touch" && (this.touch1[1] = w.invert(this.touch1[0])), this.that.__zoom = w, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(v) {
      var w = ft(this.that).datum();
      c.call(
        v,
        this.that,
        new Og(v, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: c
        }),
        w
      );
    }
  };
  function V(v, ...w) {
    if (!e.apply(this, arguments)) return;
    var y = L(this, w).event(v), O = this.__zoom, R = Math.max(i[0], Math.min(i[1], O.k * Math.pow(2, r.apply(this, arguments)))), T = Et(v);
    if (y.wheel)
      (y.mouse[0][0] !== T[0] || y.mouse[0][1] !== T[1]) && (y.mouse[1] = O.invert(y.mouse[0] = T)), clearTimeout(y.wheel);
    else {
      if (O.k === R) return;
      y.mouse = [T, O.invert(T)], Zr(this), y.start();
    }
    nr(v), y.wheel = setTimeout(F, p), y.zoom("mouse", n(I(M(O, R), y.mouse[0], y.mouse[1]), y.extent, s));
    function F() {
      y.wheel = null, y.end();
    }
  }
  function W(v, ...w) {
    if (d || !e.apply(this, arguments)) return;
    var y = v.currentTarget, O = L(this, w, !0).event(v), R = ft(v.view).on("mousemove.zoom", Y, !0).on("mouseup.zoom", Z, !0), T = Et(v, y), F = v.clientX, K = v.clientY;
    gl(v.view), Oo(v), O.mouse = [T, this.__zoom.invert(T)], Zr(this), O.start();
    function Y(S) {
      if (nr(S), !O.moved) {
        var _ = S.clientX - F, P = S.clientY - K;
        O.moved = _ * _ + P * P > b;
      }
      O.event(S).zoom("mouse", n(I(O.that.__zoom, O.mouse[0] = Et(S, y), O.mouse[1]), O.extent, s));
    }
    function Z(S) {
      R.on("mousemove.zoom mouseup.zoom", null), vl(S.view, O.moved), nr(S), O.event(S).end();
    }
  }
  function H(v, ...w) {
    if (e.apply(this, arguments)) {
      var y = this.__zoom, O = Et(v.changedTouches ? v.changedTouches[0] : v, this), R = y.invert(O), T = y.k * (v.shiftKey ? 0.5 : 2), F = n(I(M(y, T), O, R), t.apply(this, w), s);
      nr(v), a > 0 ? ft(this).transition().duration(a).call(D, F, O, v) : ft(this).call(C.transform, F, O, v);
    }
  }
  function N(v, ...w) {
    if (e.apply(this, arguments)) {
      var y = v.touches, O = y.length, R = L(this, w, v.changedTouches.length === O).event(v), T, F, K, Y;
      for (Oo(v), F = 0; F < O; ++F)
        K = y[F], Y = Et(K, this), Y = [Y, this.__zoom.invert(Y), K.identifier], R.touch0 ? !R.touch1 && R.touch0[2] !== Y[2] && (R.touch1 = Y, R.taps = 0) : (R.touch0 = Y, T = !0, R.taps = 1 + !!u);
      u && (u = clearTimeout(u)), T && (R.taps < 2 && (f = Y[0], u = setTimeout(function() {
        u = null;
      }, g)), Zr(this), R.start());
    }
  }
  function E(v, ...w) {
    if (this.__zooming) {
      var y = L(this, w).event(v), O = v.changedTouches, R = O.length, T, F, K, Y;
      for (nr(v), T = 0; T < R; ++T)
        F = O[T], K = Et(F, this), y.touch0 && y.touch0[2] === F.identifier ? y.touch0[0] = K : y.touch1 && y.touch1[2] === F.identifier && (y.touch1[0] = K);
      if (F = y.that.__zoom, y.touch1) {
        var Z = y.touch0[0], S = y.touch0[1], _ = y.touch1[0], P = y.touch1[1], A = (A = _[0] - Z[0]) * A + (A = _[1] - Z[1]) * A, B = (B = P[0] - S[0]) * B + (B = P[1] - S[1]) * B;
        F = M(F, Math.sqrt(A / B)), K = [(Z[0] + _[0]) / 2, (Z[1] + _[1]) / 2], Y = [(S[0] + P[0]) / 2, (S[1] + P[1]) / 2];
      } else if (y.touch0) K = y.touch0[0], Y = y.touch0[1];
      else return;
      y.zoom("touch", n(I(F, K, Y), y.extent, s));
    }
  }
  function k(v, ...w) {
    if (this.__zooming) {
      var y = L(this, w).event(v), O = v.changedTouches, R = O.length, T, F;
      for (Oo(v), d && clearTimeout(d), d = setTimeout(function() {
        d = null;
      }, g), T = 0; T < R; ++T)
        F = O[T], y.touch0 && y.touch0[2] === F.identifier ? delete y.touch0 : y.touch1 && y.touch1[2] === F.identifier && delete y.touch1;
      if (y.touch1 && !y.touch0 && (y.touch0 = y.touch1, delete y.touch1), y.touch0) y.touch0[1] = this.__zoom.invert(y.touch0[0]);
      else if (y.end(), y.taps === 2 && (F = Et(F, this), Math.hypot(f[0] - F[0], f[1] - F[1]) < x)) {
        var K = ft(this).on("dblclick.zoom");
        K && K.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(v) {
    return arguments.length ? (r = typeof v == "function" ? v : Rr(+v), C) : r;
  }, C.filter = function(v) {
    return arguments.length ? (e = typeof v == "function" ? v : Rr(!!v), C) : e;
  }, C.touchable = function(v) {
    return arguments.length ? (o = typeof v == "function" ? v : Rr(!!v), C) : o;
  }, C.extent = function(v) {
    return arguments.length ? (t = typeof v == "function" ? v : Rr([[+v[0][0], +v[0][1]], [+v[1][0], +v[1][1]]]), C) : t;
  }, C.scaleExtent = function(v) {
    return arguments.length ? (i[0] = +v[0], i[1] = +v[1], C) : [i[0], i[1]];
  }, C.translateExtent = function(v) {
    return arguments.length ? (s[0][0] = +v[0][0], s[1][0] = +v[1][0], s[0][1] = +v[0][1], s[1][1] = +v[1][1], C) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, C.constrain = function(v) {
    return arguments.length ? (n = v, C) : n;
  }, C.duration = function(v) {
    return arguments.length ? (a = +v, C) : a;
  }, C.interpolate = function(v) {
    return arguments.length ? (l = v, C) : l;
  }, C.on = function() {
    var v = c.on.apply(c, arguments);
    return v === c ? C : v;
  }, C.clickDistance = function(v) {
    return arguments.length ? (b = (v = +v) * v, C) : Math.sqrt(b);
  }, C.tapDistance = function(v) {
    return arguments.length ? (x = +v, C) : x;
  }, C;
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
}, ri = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Ol = ["Enter", " ", "Escape"], Lg = {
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
const oi = {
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
const Ts = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
};
function Hg(e, t) {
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
function Ds(e, t, n) {
  if (!n)
    return;
  const r = [];
  e.forEach((o, i) => {
    t?.has(i) || r.push(o);
  }), r.length && n(r);
}
function Vg(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
const Pl = (e) => "id" in e && "source" in e && "target" in e, Fg = (e) => "id" in e && "position" in e && !("source" in e) && !("target" in e), Li = (e) => "id" in e && "internals" in e && !("source" in e) && !("target" in e), Sr = (e, t = [0, 0]) => {
  const { width: n, height: r } = Sn(e), o = e.origin ?? t, i = n * o[0], s = r * o[1];
  return {
    x: e.position.x - i,
    y: e.position.y - s
  };
}, jg = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  const n = e.reduce((r, o) => {
    const i = typeof o == "string";
    let s = !t.nodeLookup && !i ? o : void 0;
    t.nodeLookup && (s = i ? t.nodeLookup.get(o) : Li(o) ? o : t.nodeLookup.get(o.id));
    const a = s ? oo(s, t.nodeOrigin) : { x: 0, y: 0, x2: 0, y2: 0 };
    return bo(r, a);
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return xo(n);
}, wo = (e, t = {}) => {
  let n = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, r = !1;
  return e.forEach((o) => {
    (t.filter === void 0 || t.filter(o)) && (n = bo(n, oo(o)), r = !0);
  }), r ? xo(n) : { x: 0, y: 0, width: 0, height: 0 };
}, Hi = (e, t, [n, r, o] = [0, 0, 1], i = !1, s = !1) => {
  const a = {
    ...Mr(t, [n, r, o]),
    width: t.width / o,
    height: t.height / o
  }, l = [];
  for (const c of e.values()) {
    const { measured: u, selectable: f = !0, hidden: d = !1 } = c;
    if (s && !f || d)
      continue;
    const g = u.width ?? c.width ?? c.initialWidth ?? null, p = u.height ?? c.height ?? c.initialHeight ?? null, b = vr(a, Wn(c)), x = (g ?? 0) * (p ?? 0), C = i && b > 0;
    (!c.internals.handleBounds || C || b >= x || c.dragging) && l.push(c);
  }
  return l;
}, Bg = (e, t) => {
  const n = /* @__PURE__ */ new Set();
  return e.forEach((r) => {
    n.add(r.id);
  }), t.filter((r) => n.has(r.source) || n.has(r.target));
};
function Kg(e, t) {
  const n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((o) => o.id)) : null;
  return e.forEach((o) => {
    o.measured.width && o.measured.height && (t?.includeHiddenNodes || !o.hidden) && (!r || r.has(o.id)) && n.set(o.id, o);
  }), n;
}
async function Yg({ nodes: e, width: t, height: n, panZoom: r, minZoom: o, maxZoom: i }, s) {
  if (e.size === 0)
    return Promise.resolve(!0);
  const a = Kg(e, s), l = wo(a), c = Vi(l, t, n, s?.minZoom ?? o, s?.maxZoom ?? i, s?.padding ?? 0.1);
  return await r.setViewport(c, {
    duration: s?.duration,
    ease: s?.ease,
    interpolate: s?.interpolate
  }), Promise.resolve(!0);
}
function Al({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: o, onError: i }) {
  const s = n.get(e), a = s.parentId ? n.get(s.parentId) : void 0, { x: l, y: c } = a ? a.internals.positionAbsolute : { x: 0, y: 0 }, u = s.origin ?? r;
  let f = s.extent || o;
  if (s.extent === "parent" && !s.expandParent)
    if (!a)
      i?.("005", gr.error005());
    else {
      const g = a.measured.width, p = a.measured.height;
      g && p && (f = [
        [l, c],
        [l + g, c + p]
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
async function Zg({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: o }) {
  const i = new Set(e.map((d) => d.id)), s = [];
  for (const d of n) {
    if (d.deletable === !1)
      continue;
    const g = i.has(d.id), p = !g && d.parentId && s.find((b) => b.id === d.parentId);
    (g || p) && s.push(d);
  }
  const a = new Set(t.map((d) => d.id)), l = r.filter((d) => d.deletable !== !1), u = Bg(s, l);
  for (const d of l)
    a.has(d.id) && !u.find((p) => p.id === d.id) && u.push(d);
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
function Tl(e, t, n) {
  const { width: r, height: o } = Sn(n), { x: i, y: s } = n.internals.positionAbsolute;
  return wn(e, [
    [i, s],
    [i + r, s + o]
  ], t);
}
const zs = (e, t, n) => e < t ? Zn(Math.abs(e - t), 1, t) / t : e > n ? -Zn(Math.abs(e - n), 1, t) / t : 0, Dl = (e, t, n = 15, r = 40) => {
  const o = zs(e.x, r, t.width - r) * n, i = zs(e.y, r, t.height - r) * n;
  return [o, i];
}, bo = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), ii = ({ x: e, y: t, width: n, height: r }) => ({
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
  const { x: n, y: r } = Li(e) ? e.internals.positionAbsolute : Sr(e, t);
  return {
    x: n,
    y: r,
    width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
    height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
  };
}, oo = (e, t = [0, 0]) => {
  const { x: n, y: r } = Li(e) ? e.internals.positionAbsolute : Sr(e, t);
  return {
    x: n,
    y: r,
    x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
    y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
  };
}, Wg = (e, t) => xo(bo(ii(e), ii(t))), vr = (e, t) => {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * r);
}, Rs = (e) => Vt(e.width) && Vt(e.height) && Vt(e.x) && Vt(e.y), Vt = (e) => !isNaN(e) && isFinite(e), Xg = (e, t) => {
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
function Gg(e, t, n) {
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
function qg(e, t, n, r, o, i) {
  const { x: s, y: a } = io(e, [t, n, r]), { x: l, y: c } = io({ x: e.x + e.width, y: e.y + e.height }, [t, n, r]), u = o - l, f = i - c;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(u),
    bottom: Math.floor(f)
  };
}
const Vi = (e, t, n, r, o, i) => {
  const s = Gg(i, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, c = Math.min(a, l), u = Zn(c, r, o), f = e.x + e.width / 2, d = e.y + e.height / 2, g = t / 2 - f * u, p = n / 2 - d * u, b = qg(e, g, p, u, t, n), x = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: g - x.left + x.right,
    y: p - x.top + x.bottom,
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
function Ug(e) {
  return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function Qg(e, t = { width: 0, height: 0 }, n, r, o) {
  const i = { ...e }, s = r.get(n);
  if (s) {
    const a = s.origin || o;
    i.x += s.internals.positionAbsolute.x - (t.width ?? 0) * a[0], i.y += s.internals.positionAbsolute.y - (t.height ?? 0) * a[1];
  }
  return i;
}
function Jg(e) {
  return { ...Lg, ...e || {} };
}
function Po(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: o }) {
  const { x: i, y: s } = pt(e), a = Mr({ x: i - (o?.left ?? 0), y: s - (o?.top ?? 0) }, r), { x: l, y: c } = n ? Cr(a, t) : a;
  return {
    xSnapped: l,
    ySnapped: c,
    ...a
  };
}
const zl = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Rl = (e) => e?.getRootNode?.() || window?.document, $g = ["INPUT", "SELECT", "TEXTAREA"];
function Ll(e) {
  const t = e.composedPath?.()?.[0] || e.target;
  return t?.nodeType !== 1 ? !1 : $g.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Hl = (e) => "clientX" in e, pt = (e, t) => {
  const n = Hl(e), r = n ? e.clientX : e.touches?.[0].clientX, o = n ? e.clientY : e.touches?.[0].clientY;
  return {
    x: r - (t?.left ?? 0),
    y: o - (t?.top ?? 0)
  };
}, Ls = (e, t, n, r, o) => {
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
      ...zl(s)
    };
  });
};
function ev({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: o, sourceControlY: i, targetControlX: s, targetControlY: a }) {
  const l = e * 0.125 + o * 0.375 + s * 0.375 + n * 0.125, c = t * 0.125 + i * 0.375 + a * 0.375 + r * 0.125, u = Math.abs(l - e), f = Math.abs(c - t);
  return [l, c, u, f];
}
function Lr(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Hs({ pos: e, x1: t, y1: n, x2: r, y2: o, c: i }) {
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
function Vl({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, curvature: s = 0.25 }) {
  const [a, l] = Hs({
    pos: n,
    x1: e,
    y1: t,
    x2: r,
    y2: o,
    c: s
  }), [c, u] = Hs({
    pos: i,
    x1: r,
    y1: o,
    x2: e,
    y2: t,
    c: s
  }), [f, d, g, p] = ev({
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
    p
  ];
}
function Fl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const o = Math.abs(n - e) / 2, i = n < e ? n + o : n - o, s = Math.abs(r - t) / 2, a = r < t ? r + s : r - s;
  return [i, a, o, s];
}
function tv({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: o = !1, zIndexMode: i = "basic" }) {
  if (i === "manual")
    return r;
  const s = o && n ? r + 1e3 : r, a = Math.max(e.parentId || o && e.selected ? e.internals.z : 0, t.parentId || o && t.selected ? t.internals.z : 0);
  return s + a;
}
function nv({ sourceNode: e, targetNode: t, width: n, height: r, transform: o }) {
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
const rv = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, ov = (e, t) => t.some((n) => n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)), iv = (e, t, n = {}) => {
  if (!e.source || !e.target)
    return t;
  const r = n.getEdgeId || rv;
  let o;
  return Pl(e) ? o = { ...e } : o = {
    ...e,
    id: r(e)
  }, ov(o, t) ? t : (o.sourceHandle === null && delete o.sourceHandle, o.targetHandle === null && delete o.targetHandle, t.concat(o));
};
function jl({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
  const [o, i, s, a] = Fl({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r
  });
  return [`M ${e},${t}L ${n},${r}`, o, i, s, a];
}
const Vs = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
}, sv = ({ source: e, sourcePosition: t = ae.Bottom, target: n }) => t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Fs = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
function av({ source: e, sourcePosition: t = ae.Bottom, target: n, targetPosition: r = ae.Top, center: o, offset: i, stepPosition: s }) {
  const a = Vs[t], l = Vs[r], c = { x: e.x + a.x * i, y: e.y + a.y * i }, u = { x: n.x + l.x * i, y: n.y + l.y * i }, f = sv({
    source: c,
    sourcePosition: t,
    target: u
  }), d = f.x !== 0 ? "x" : "y", g = f[d];
  let p = [], b, x;
  const C = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [, , I, m] = Fl({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (a[d] * l[d] === -1) {
    d === "x" ? (b = o.x ?? c.x + (u.x - c.x) * s, x = o.y ?? (c.y + u.y) / 2) : (b = o.x ?? (c.x + u.x) / 2, x = o.y ?? c.y + (u.y - c.y) * s);
    const L = [
      { x: b, y: c.y },
      { x: b, y: u.y }
    ], j = [
      { x: c.x, y: x },
      { x: u.x, y: x }
    ];
    a[d] === g ? p = d === "x" ? L : j : p = d === "x" ? j : L;
  } else {
    const L = [{ x: c.x, y: u.y }], j = [{ x: u.x, y: c.y }];
    if (d === "x" ? p = a.x === g ? j : L : p = a.y === g ? L : j, t === r) {
      const E = Math.abs(e[d] - n[d]);
      if (E <= i) {
        const k = Math.min(i - 1, i - E);
        a[d] === g ? C[d] = (c[d] > e[d] ? -1 : 1) * k : M[d] = (u[d] > n[d] ? -1 : 1) * k;
      }
    }
    if (t !== r) {
      const E = d === "x" ? "y" : "x", k = a[d] === l[E], v = c[E] > u[E], w = c[E] < u[E];
      (a[d] === 1 && (!k && v || k && w) || a[d] !== 1 && (!k && w || k && v)) && (p = d === "x" ? L : j);
    }
    const V = { x: c.x + C.x, y: c.y + C.y }, W = { x: u.x + M.x, y: u.y + M.y }, H = Math.max(Math.abs(V.x - p[0].x), Math.abs(W.x - p[0].x)), N = Math.max(Math.abs(V.y - p[0].y), Math.abs(W.y - p[0].y));
    H >= N ? (b = (V.x + W.x) / 2, x = p[0].y) : (b = p[0].x, x = (V.y + W.y) / 2);
  }
  return [[
    e,
    { x: c.x + C.x, y: c.y + C.y },
    ...p,
    { x: u.x + M.x, y: u.y + M.y },
    n
  ], b, x, I, m];
}
function lv(e, t, n, r) {
  const o = Math.min(Fs(e, t) / 2, Fs(t, n) / 2, r), { x: i, y: s } = t;
  if (e.x === i && i === n.x || e.y === s && s === n.y)
    return `L${i} ${s}`;
  if (e.y === s) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${i + o * c},${s}Q ${i},${s} ${i},${s + o * u}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${i},${s + o * l}Q ${i},${s} ${i + o * a},${s}`;
}
function Fi({ sourceX: e, sourceY: t, sourcePosition: n = ae.Bottom, targetX: r, targetY: o, targetPosition: i = ae.Top, borderRadius: s = 5, centerX: a, centerY: l, offset: c = 20, stepPosition: u = 0.5 }) {
  const [f, d, g, p, b] = av({
    source: { x: e, y: t },
    sourcePosition: n,
    target: { x: r, y: o },
    targetPosition: i,
    center: { x: a, y: l },
    offset: c,
    stepPosition: u
  });
  return [f.reduce((C, M, I) => {
    let m = "";
    return I > 0 && I < f.length - 1 ? m = lv(f[I - 1], M, f[I + 1], s) : m = `${I === 0 ? "M" : "L"}${M.x} ${M.y}`, C += m, C;
  }, ""), d, g, p, b];
}
function js(e) {
  return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function cv(e) {
  const { sourceNode: t, targetNode: n } = e;
  if (!js(t) || !js(n))
    return null;
  const r = t.internals.handleBounds || Bs(t.handles), o = n.internals.handleBounds || Bs(n.handles), i = Ks(r?.source ?? [], e.sourceHandle), s = Ks(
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
function Bs(e) {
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
function Ks(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function si(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((r) => `${r}=${e[r]}`).join("&")}` : "";
}
function uv(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: o }) {
  const i = /* @__PURE__ */ new Set();
  return e.reduce((s, a) => ([a.markerStart || r, a.markerEnd || o].forEach((l) => {
    if (l && typeof l == "object") {
      const c = si(l, t);
      i.has(c) || (s.push({ id: c, color: l.color || n, ...l }), i.add(c));
    }
  }), s), []).sort((s, a) => s.id.localeCompare(a.id));
}
const Bl = 1e3, dv = 10, ji = {
  nodeOrigin: [0, 0],
  nodeExtent: ri,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, fv = {
  ...ji,
  checkEquality: !0
};
function Bi(e, t) {
  const n = { ...e };
  for (const r in t)
    t[r] !== void 0 && (n[r] = t[r]);
  return n;
}
function hv(e, t, n) {
  const r = Bi(ji, n);
  for (const o of e.values())
    if (o.parentId)
      Yi(o, e, t, r);
    else {
      const i = Sr(o, r.nodeOrigin), s = Xn(o.extent) ? o.extent : r.nodeExtent, a = wn(i, s, Sn(o));
      o.internals.positionAbsolute = a;
    }
}
function gv(e, t) {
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
function Ki(e) {
  return e === "manual";
}
function vv(e, t, n, r = {}) {
  const o = Bi(fv, r), i = { i: 0 }, s = new Map(t), a = o?.elevateNodesOnSelect && !Ki(o.zIndexMode) ? Bl : 0;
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
          handleBounds: gv(c, u),
          z: Kl(c, a, o.zIndexMode),
          userNode: c
        }
      }, t.set(c.id, u);
    }
    (u.measured === void 0 || u.measured.width === void 0 || u.measured.height === void 0) && !u.hidden && (l = !1), c.parentId && Yi(u, t, n, r, i);
  }
  return l;
}
function pv(e, t) {
  if (!e.parentId)
    return;
  const n = t.get(e.parentId);
  n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Yi(e, t, n, r, o) {
  const { elevateNodesOnSelect: i, nodeOrigin: s, nodeExtent: a, zIndexMode: l } = Bi(ji, r), c = e.parentId, u = t.get(c);
  if (!u) {
    console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  pv(e, n), o && !u.parentId && u.internals.rootParentIndex === void 0 && l === "auto" && (u.internals.rootParentIndex = ++o.i, u.internals.z = u.internals.z + o.i * dv), o && u.internals.rootParentIndex !== void 0 && (o.i = u.internals.rootParentIndex);
  const f = i && !Ki(l) ? Bl : 0, { x: d, y: g, z: p } = mv(e, u, s, a, f, l), { positionAbsolute: b } = e.internals, x = d !== b.x || g !== b.y;
  (x || p !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: x ? { x: d, y: g } : b,
      z: p
    }
  });
}
function Kl(e, t, n) {
  const r = Vt(e.zIndex) ? e.zIndex : 0;
  return Ki(n) ? r : r + (e.selected ? t : 0);
}
function mv(e, t, n, r, o, i) {
  const { x: s, y: a } = t.internals.positionAbsolute, l = Sn(e), c = Sr(e, n), u = Xn(e.extent) ? wn(c, e.extent, l) : c;
  let f = wn({ x: s + u.x, y: a + u.y }, r, l);
  e.extent === "parent" && (f = Tl(f, l, t));
  const d = Kl(e, o, i), g = t.internals.z ?? 0;
  return {
    x: f.x,
    y: f.y,
    z: g >= d ? g + 1 : d
  };
}
function yv(e, t, n, r = [0, 0]) {
  const o = [], i = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = t.get(s.parentId);
    if (!a)
      continue;
    const l = i.get(s.parentId)?.expandedRect ?? Wn(a), c = Wg(l, s.rect);
    i.set(s.parentId, { expandedRect: c, parent: a });
  }
  return i.size > 0 && i.forEach(({ expandedRect: s, parent: a }, l) => {
    const c = a.internals.positionAbsolute, u = Sn(a), f = a.origin ?? r, d = s.x < c.x ? Math.round(Math.abs(c.x - s.x)) : 0, g = s.y < c.y ? Math.round(Math.abs(c.y - s.y)) : 0, p = Math.max(u.width, Math.round(s.width)), b = Math.max(u.height, Math.round(s.height)), x = (p - u.width) * f[0], C = (b - u.height) * f[1];
    (d > 0 || g > 0 || x || C) && (o.push({
      id: l,
      type: "position",
      position: {
        x: a.position.x - d + x,
        y: a.position.y - g + C
      }
    }), n.get(l)?.forEach((M) => {
      e.some((I) => I.id === M.id) || o.push({
        id: M.id,
        type: "position",
        position: {
          x: M.position.x + d,
          y: M.position.y + g
        }
      });
    })), (u.width < s.width || u.height < s.height || d || g) && o.push({
      id: l,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: p + (d ? f[0] * d - x : 0),
        height: b + (g ? f[1] * g - C : 0)
      }
    });
  }), o;
}
function _v(e, t, n, r, o, i, s) {
  const a = r?.querySelector(".xyflow__viewport");
  let l = !1;
  if (!a)
    return { changes: [], updatedInternals: l };
  const c = [], u = window.getComputedStyle(a), { m22: f } = new window.DOMMatrixReadOnly(u.transform), d = [];
  for (const g of e.values()) {
    const p = t.get(g.id);
    if (!p)
      continue;
    if (p.hidden) {
      t.set(p.id, {
        ...p,
        internals: {
          ...p.internals,
          handleBounds: void 0
        }
      }), l = !0;
      continue;
    }
    const b = zl(g.nodeElement), x = p.measured.width !== b.width || p.measured.height !== b.height;
    if (!!(b.width && b.height && (x || !p.internals.handleBounds || g.force))) {
      const M = g.nodeElement.getBoundingClientRect(), I = Xn(p.extent) ? p.extent : i;
      let { positionAbsolute: m } = p.internals;
      p.parentId && p.extent === "parent" ? m = Tl(m, b, t.get(p.parentId)) : I && (m = wn(m, I, b));
      const D = {
        ...p,
        measured: b,
        internals: {
          ...p.internals,
          positionAbsolute: m,
          handleBounds: {
            source: Ls("source", g.nodeElement, M, f, p.id),
            target: Ls("target", g.nodeElement, M, f, p.id)
          }
        }
      };
      t.set(p.id, D), p.parentId && Yi(D, t, n, { nodeOrigin: o, zIndexMode: s }), l = !0, x && (c.push({
        id: p.id,
        type: "dimensions",
        dimensions: b
      }), p.expandParent && p.parentId && d.push({
        id: p.id,
        parentId: p.parentId,
        rect: Wn(D, o)
      }));
    }
  }
  if (d.length > 0) {
    const g = yv(d, t, n, o);
    c.push(...g);
  }
  return { changes: c, updatedInternals: l };
}
async function wv({ delta: e, panZoom: t, transform: n, translateExtent: r, width: o, height: i }) {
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
function Ys(e, t, n, r, o, i) {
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
function bv(e, t, n) {
  e.clear(), t.clear();
  for (const r of n) {
    const { source: o, target: i, sourceHandle: s = null, targetHandle: a = null } = r, l = { edgeId: r.id, source: o, target: i, sourceHandle: s, targetHandle: a }, c = `${o}-${s}--${i}-${a}`, u = `${i}-${a}--${o}-${s}`;
    Ys("source", l, u, e, o, s), Ys("target", l, c, e, i, a), t.set(r.id, r);
  }
}
function Yl(e, t) {
  if (!e.parentId)
    return !1;
  const n = t.get(e.parentId);
  return n ? n.selected ? !0 : Yl(n, t) : !1;
}
function Zs(e, t, n) {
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
function xv(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [i, s] of e)
    if ((s.selected || s.id === r) && (!s.parentId || !Yl(s, e)) && (s.draggable || t && typeof s.draggable > "u")) {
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
function Ao({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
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
function Ev({ dragItems: e, snapGrid: t, x: n, y: r }) {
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
function kv({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: o }) {
  let i = { x: null, y: null }, s = 0, a = /* @__PURE__ */ new Map(), l = !1, c = { x: 0, y: 0 }, u = null, f = !1, d = null, g = !1, p = !1, b = null;
  function x({ noDragClassName: M, handleSelector: I, domNode: m, isSelectable: D, nodeId: L, nodeClickDistance: j = 0 }) {
    d = ft(m);
    function V({ x: E, y: k }) {
      const { nodeLookup: v, nodeExtent: w, snapGrid: y, snapToGrid: O, nodeOrigin: R, onNodeDrag: T, onSelectionDrag: F, onError: K, updateNodePositions: Y } = t();
      i = { x: E, y: k };
      let Z = !1;
      const S = a.size > 1, _ = S && w ? ii(wo(a)) : null, P = S && O ? Ev({
        dragItems: a,
        snapGrid: y,
        x: E,
        y: k
      }) : null;
      for (const [A, B] of a) {
        if (!v.has(A))
          continue;
        let X = { x: E - B.distance.x, y: k - B.distance.y };
        O && (X = P ? {
          x: Math.round(X.x + P.x),
          y: Math.round(X.y + P.y)
        } : Cr(X, y));
        let U = null;
        if (S && w && !B.extent && _) {
          const { positionAbsolute: ye } = B.internals, be = ye.x - _.x + w[0][0], ke = ye.x + B.measured.width - _.x2 + w[1][0], He = ye.y - _.y + w[0][1], ct = ye.y + B.measured.height - _.y2 + w[1][1];
          U = [
            [be, He],
            [ke, ct]
          ];
        }
        const { position: Q, positionAbsolute: le } = Al({
          nodeId: A,
          nextPosition: X,
          nodeLookup: v,
          nodeExtent: U || w,
          nodeOrigin: R,
          onError: K
        });
        Z = Z || B.position.x !== Q.x || B.position.y !== Q.y, B.position = Q, B.internals.positionAbsolute = le;
      }
      if (p = p || Z, !!Z && (Y(a, !0), b && (r || T || !L && F))) {
        const [A, B] = Ao({
          nodeId: L,
          dragItems: a,
          nodeLookup: v
        });
        r?.(b, a, A, B), T?.(b, A, B), L || F?.(b, B);
      }
    }
    async function W() {
      if (!u)
        return;
      const { transform: E, panBy: k, autoPanSpeed: v, autoPanOnNodeDrag: w } = t();
      if (!w) {
        l = !1, cancelAnimationFrame(s);
        return;
      }
      const [y, O] = Dl(c, u, v);
      (y !== 0 || O !== 0) && (i.x = (i.x ?? 0) - y / E[2], i.y = (i.y ?? 0) - O / E[2], await k({ x: y, y: O }) && V(i)), s = requestAnimationFrame(W);
    }
    function H(E) {
      const { nodeLookup: k, multiSelectionActive: v, nodesDraggable: w, transform: y, snapGrid: O, snapToGrid: R, selectNodesOnDrag: T, onNodeDragStart: F, onSelectionDragStart: K, unselectNodesAndEdges: Y } = t();
      f = !0, (!T || !D) && !v && L && (k.get(L)?.selected || Y()), D && T && L && e?.(L);
      const Z = Po(E.sourceEvent, { transform: y, snapGrid: O, snapToGrid: R, containerBounds: u });
      if (i = Z, a = xv(k, w, Z, L), a.size > 0 && (n || F || !L && K)) {
        const [S, _] = Ao({
          nodeId: L,
          dragItems: a,
          nodeLookup: k
        });
        n?.(E.sourceEvent, a, S, _), F?.(E.sourceEvent, S, _), L || K?.(E.sourceEvent, _);
      }
    }
    const N = Kf().clickDistance(j).on("start", (E) => {
      const { domNode: k, nodeDragThreshold: v, transform: w, snapGrid: y, snapToGrid: O } = t();
      u = k?.getBoundingClientRect() || null, g = !1, p = !1, b = E.sourceEvent, v === 0 && H(E), i = Po(E.sourceEvent, { transform: w, snapGrid: y, snapToGrid: O, containerBounds: u }), c = pt(E.sourceEvent, u);
    }).on("drag", (E) => {
      const { autoPanOnNodeDrag: k, transform: v, snapGrid: w, snapToGrid: y, nodeDragThreshold: O, nodeLookup: R } = t(), T = Po(E.sourceEvent, { transform: v, snapGrid: w, snapToGrid: y, containerBounds: u });
      if (b = E.sourceEvent, (E.sourceEvent.type === "touchmove" && E.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      L && !R.has(L)) && (g = !0), !g) {
        if (!l && k && f && (l = !0, W()), !f) {
          const F = pt(E.sourceEvent, u), K = F.x - c.x, Y = F.y - c.y;
          Math.sqrt(K * K + Y * Y) > O && H(E);
        }
        (i.x !== T.xSnapped || i.y !== T.ySnapped) && a && f && (c = pt(E.sourceEvent, u), V(T));
      }
    }).on("end", (E) => {
      if (!(!f || g) && (l = !1, f = !1, cancelAnimationFrame(s), a.size > 0)) {
        const { nodeLookup: k, updateNodePositions: v, onNodeDragStop: w, onSelectionDragStop: y } = t();
        if (p && (v(a, !1), p = !1), o || w || !L && y) {
          const [O, R] = Ao({
            nodeId: L,
            dragItems: a,
            nodeLookup: k,
            dragging: !1
          });
          o?.(E.sourceEvent, a, O, R), w?.(E.sourceEvent, O, R), L || y?.(E.sourceEvent, R);
        }
      }
    }).filter((E) => {
      const k = E.target;
      return !E.button && (!M || !Zs(k, `.${M}`, m)) && (!I || Zs(k, I, m));
    });
    d.call(N);
  }
  function C() {
    d?.on(".drag", null);
  }
  return {
    update: x,
    destroy: C
  };
}
function Nv(e, t, n) {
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
const Sv = 250;
function Cv(e, t, n, r) {
  let o = [], i = 1 / 0;
  const s = Nv(e, n, t + Sv);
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
function Zl(e, t, n, r, o, i = !1) {
  const s = r.get(e);
  if (!s)
    return null;
  const a = o === "strict" ? s.internals.handleBounds?.[t] : [...s.internals.handleBounds?.source ?? [], ...s.internals.handleBounds?.target ?? []], l = (n ? a?.find((c) => c.id === n) : a?.[0]) ?? null;
  return l && i ? { ...l, ...bn(s, l, l.position, !0) } : l;
}
function Wl(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Mv(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
const Xl = () => !0;
function Iv(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: o, edgeUpdaterType: i, isTarget: s, domNode: a, nodeLookup: l, lib: c, autoPanOnConnect: u, flowId: f, panBy: d, cancelConnection: g, onConnectStart: p, onConnect: b, onConnectEnd: x, isValidConnection: C = Xl, onReconnectEnd: M, updateConnection: I, getTransform: m, getFromHandle: D, autoPanSpeed: L, dragThreshold: j = 1, handleDomNode: V }) {
  const W = Rl(e.target);
  let H = 0, N;
  const { x: E, y: k } = pt(e), v = Wl(i, V), w = a?.getBoundingClientRect();
  let y = !1;
  if (!w || !v)
    return;
  const O = Zl(o, v, r, l, t);
  if (!O)
    return;
  let R = pt(e, w), T = !1, F = null, K = !1, Y = null;
  function Z() {
    if (!u || !w)
      return;
    const [Q, le] = Dl(R, w, L);
    d({ x: Q, y: le }), H = requestAnimationFrame(Z);
  }
  const S = {
    ...O,
    nodeId: o,
    type: v,
    position: O.position
  }, _ = l.get(o);
  let A = {
    inProgress: !0,
    isValid: null,
    from: bn(_, S, ae.Left, !0),
    fromHandle: S,
    fromPosition: S.position,
    fromNode: _,
    to: R,
    toHandle: null,
    toPosition: Ts[S.position],
    toNode: null,
    pointer: R
  };
  function B() {
    y = !0, I(A), p?.(e, { nodeId: o, handleId: r, handleType: v });
  }
  j === 0 && B();
  function X(Q) {
    if (!y) {
      const { x: ct, y: _e } = pt(Q), Me = ct - E, ut = _e - k;
      if (!(Me * Me + ut * ut > j * j))
        return;
      B();
    }
    if (!D() || !S) {
      U(Q);
      return;
    }
    const le = m();
    R = pt(Q, w), N = Cv(Mr(R, le, !1, [1, 1]), n, l, S), T || (Z(), T = !0);
    const ye = Gl(Q, {
      handle: N,
      connectionMode: t,
      fromNodeId: o,
      fromHandleId: r,
      fromType: s ? "target" : "source",
      isValidConnection: C,
      doc: W,
      lib: c,
      flowId: f,
      nodeLookup: l
    });
    Y = ye.handleDomNode, F = ye.connection, K = Mv(!!N, ye.isValid);
    const be = l.get(o), ke = be ? bn(be, S, ae.Left, !0) : A.from, He = {
      ...A,
      from: ke,
      isValid: K,
      to: ye.toHandle && K ? io({ x: ye.toHandle.x, y: ye.toHandle.y }, le) : R,
      toHandle: ye.toHandle,
      toPosition: K && ye.toHandle ? ye.toHandle.position : Ts[S.position],
      toNode: ye.toHandle ? l.get(ye.toHandle.nodeId) : null,
      pointer: R
    };
    I(He), A = He;
  }
  function U(Q) {
    if (!("touches" in Q && Q.touches.length > 0)) {
      if (y) {
        (N || Y) && F && K && b?.(F);
        const { inProgress: le, ...ye } = A, be = {
          ...ye,
          toPosition: A.toHandle ? A.toPosition : null
        };
        x?.(Q, be), i && M?.(Q, be);
      }
      g(), cancelAnimationFrame(H), T = !1, K = !1, F = null, Y = null, W.removeEventListener("mousemove", X), W.removeEventListener("mouseup", U), W.removeEventListener("touchmove", X), W.removeEventListener("touchend", U);
    }
  }
  W.addEventListener("mousemove", X), W.addEventListener("mouseup", U), W.addEventListener("touchmove", X), W.addEventListener("touchend", U);
}
function Gl(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: o, fromType: i, doc: s, lib: a, flowId: l, isValidConnection: c = Xl, nodeLookup: u }) {
  const f = i === "target", d = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: g, y: p } = pt(e), b = s.elementFromPoint(g, p), x = b?.classList.contains(`${a}-flow__handle`) ? b : d, C = {
    handleDomNode: x,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (x) {
    const M = Wl(void 0, x), I = x.getAttribute("data-nodeid"), m = x.getAttribute("data-handleid"), D = x.classList.contains("connectable"), L = x.classList.contains("connectableend");
    if (!I || !M)
      return C;
    const j = {
      source: f ? I : r,
      sourceHandle: f ? m : o,
      target: f ? r : I,
      targetHandle: f ? o : m
    };
    C.connection = j;
    const W = D && L && (n === Yn.Strict ? f && M === "source" || !f && M === "target" : I !== r || m !== o);
    C.isValid = W && c(j), C.toHandle = Zl(I, M, m, u, n, !0);
  }
  return C;
}
const Ws = {
  onPointerDown: Iv,
  isValid: Gl
}, Eo = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), To = ({ x: e, y: t, zoom: n }) => _o.translate(e, t).scale(n), Dn = (e, t) => e.target.closest(`.${t}`), ql = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), Ov = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, Do = (e, t = 0, n = Ov, r = () => {
}) => {
  const o = typeof t == "number" && t > 0;
  return o || r(), o ? e.transition().duration(t).ease(n).on("end", r) : e;
}, Ul = (e) => {
  const t = e.ctrlKey && so() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function Pv({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: o, panOnScrollSpeed: i, zoomOnPinch: s, onPanZoomStart: a, onPanZoom: l, onPanZoomEnd: c }) {
  return (u) => {
    if (Dn(u, t))
      return u.ctrlKey && u.preventDefault(), !1;
    u.preventDefault(), u.stopImmediatePropagation();
    const f = n.property("__zoom").k || 1;
    if (u.ctrlKey && s) {
      const x = Et(u), C = Ul(u), M = f * Math.pow(2, C);
      r.scaleTo(n, M, x, u);
      return;
    }
    const d = u.deltaMode === 1 ? 20 : 1;
    let g = o === Ln.Vertical ? 0 : u.deltaX * d, p = o === Ln.Horizontal ? 0 : u.deltaY * d;
    !so() && u.shiftKey && o !== Ln.Vertical && (g = u.deltaY * d, p = 0), r.translateBy(
      n,
      -(g / f) * i,
      -(p / f) * i,
      // @ts-ignore
      { internal: !0 }
    );
    const b = Eo(n.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? (l?.(u, b), e.panScrollTimeout = setTimeout(() => {
      c?.(u, b), e.isPanScrolling = !1;
    }, 150)) : (e.isPanScrolling = !0, a?.(u, b));
  };
}
function Av({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
  return function(r, o) {
    const i = r.type === "wheel", s = !t && i && !r.ctrlKey, a = Dn(r, e);
    if (r.ctrlKey && i && a && r.preventDefault(), s || a)
      return null;
    r.preventDefault(), n.call(this, r, o);
  };
}
function Tv({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
  return (r) => {
    if (r.sourceEvent?.internal)
      return;
    const o = Eo(r.transform);
    e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = o, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, o);
  };
}
function Dv({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: o }) {
  return (i) => {
    e.usedRightMouseButton = !!(n && ql(t, e.mouseButton ?? 0)), i.sourceEvent?.sync || r([i.transform.x, i.transform.y, i.transform.k]), o && !i.sourceEvent?.internal && o?.(i.sourceEvent, Eo(i.transform));
  };
}
function zv({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: o, onPaneContextMenu: i }) {
  return (s) => {
    if (!s.sourceEvent?.internal && (e.isZoomingOrPanning = !1, i && ql(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && s.sourceEvent && i(s.sourceEvent), e.usedRightMouseButton = !1, r(!1), o)) {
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
function Rv({ zoomActivationKeyPressed: e, zoomOnScroll: t, zoomOnPinch: n, panOnDrag: r, panOnScroll: o, zoomOnDoubleClick: i, userSelectionActive: s, noWheelClassName: a, noPanClassName: l, lib: c, connectionInProgress: u }) {
  return (f) => {
    const d = e || t, g = n && f.ctrlKey, p = f.type === "wheel";
    if (f.button === 1 && f.type === "mousedown" && (Dn(f, `${c}-flow__node`) || Dn(f, `${c}-flow__edge`)))
      return !0;
    if (!r && !d && !o && !i && !n || s || u && !p || Dn(f, a) && p || Dn(f, l) && (!p || o && p && !e) || !n && f.ctrlKey && p)
      return !1;
    if (!n && f.type === "touchstart" && f.touches?.length > 1)
      return f.preventDefault(), !1;
    if (!d && !o && !g && p || !r && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(r) && !r.includes(f.button) && f.type === "mousedown")
      return !1;
    const b = Array.isArray(r) && r.includes(f.button) || !f.button || f.button <= 1;
    return (!f.ctrlKey || p) && b;
  };
}
function Lv({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: o, onPanZoom: i, onPanZoomStart: s, onPanZoomEnd: a, onDraggingChange: l }) {
  const c = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, u = e.getBoundingClientRect(), f = Rg().scaleExtent([t, n]).translateExtent(r), d = ft(e).call(f);
  M({
    x: o.x,
    y: o.y,
    zoom: Zn(o.zoom, t, n)
  }, [
    [0, 0],
    [u.width, u.height]
  ], r);
  const g = d.on("wheel.zoom"), p = d.on("dblclick.zoom");
  f.wheelDelta(Ul);
  function b(N, E) {
    return d ? new Promise((k) => {
      f?.interpolate(E?.interpolate === "linear" ? lr : Br).transform(Do(d, E?.duration, E?.ease, () => k(!0)), N);
    }) : Promise.resolve(!1);
  }
  function x({ noWheelClassName: N, noPanClassName: E, onPaneContextMenu: k, userSelectionActive: v, panOnScroll: w, panOnDrag: y, panOnScrollMode: O, panOnScrollSpeed: R, preventScrolling: T, zoomOnPinch: F, zoomOnScroll: K, zoomOnDoubleClick: Y, zoomActivationKeyPressed: Z, lib: S, onTransformChange: _, connectionInProgress: P, paneClickDistance: A, selectionOnDrag: B }) {
    v && !c.isZoomingOrPanning && C();
    const X = w && !Z && !v;
    f.clickDistance(B ? 1 / 0 : !Vt(A) || A < 0 ? 0 : A);
    const U = X ? Pv({
      zoomPanValues: c,
      noWheelClassName: N,
      d3Selection: d,
      d3Zoom: f,
      panOnScrollMode: O,
      panOnScrollSpeed: R,
      zoomOnPinch: F,
      onPanZoomStart: s,
      onPanZoom: i,
      onPanZoomEnd: a
    }) : Av({
      noWheelClassName: N,
      preventScrolling: T,
      d3ZoomHandler: g
    });
    if (d.on("wheel.zoom", U, { passive: !1 }), !v) {
      const le = Tv({
        zoomPanValues: c,
        onDraggingChange: l,
        onPanZoomStart: s
      });
      f.on("start", le);
      const ye = Dv({
        zoomPanValues: c,
        panOnDrag: y,
        onPaneContextMenu: !!k,
        onPanZoom: i,
        onTransformChange: _
      });
      f.on("zoom", ye);
      const be = zv({
        zoomPanValues: c,
        panOnDrag: y,
        panOnScroll: w,
        onPaneContextMenu: k,
        onPanZoomEnd: a,
        onDraggingChange: l
      });
      f.on("end", be);
    }
    const Q = Rv({
      zoomActivationKeyPressed: Z,
      panOnDrag: y,
      zoomOnScroll: K,
      panOnScroll: w,
      zoomOnDoubleClick: Y,
      zoomOnPinch: F,
      userSelectionActive: v,
      noPanClassName: E,
      noWheelClassName: N,
      lib: S,
      connectionInProgress: P
    });
    f.filter(Q), Y ? d.on("dblclick.zoom", p) : d.on("dblclick.zoom", null);
  }
  function C() {
    f.on("zoom", null);
  }
  async function M(N, E, k) {
    const v = To(N), w = f?.constrain()(v, E, k);
    return w && await b(w), new Promise((y) => y(w));
  }
  async function I(N, E) {
    const k = To(N);
    return await b(k, E), new Promise((v) => v(k));
  }
  function m(N) {
    if (d) {
      const E = To(N), k = d.property("__zoom");
      (k.k !== N.zoom || k.x !== N.x || k.y !== N.y) && f?.transform(d, E, null, { sync: !0 });
    }
  }
  function D() {
    const N = d ? Il(d.node()) : { x: 0, y: 0, k: 1 };
    return { x: N.x, y: N.y, zoom: N.k };
  }
  function L(N, E) {
    return d ? new Promise((k) => {
      f?.interpolate(E?.interpolate === "linear" ? lr : Br).scaleTo(Do(d, E?.duration, E?.ease, () => k(!0)), N);
    }) : Promise.resolve(!1);
  }
  function j(N, E) {
    return d ? new Promise((k) => {
      f?.interpolate(E?.interpolate === "linear" ? lr : Br).scaleBy(Do(d, E?.duration, E?.ease, () => k(!0)), N);
    }) : Promise.resolve(!1);
  }
  function V(N) {
    f?.scaleExtent(N);
  }
  function W(N) {
    f?.translateExtent(N);
  }
  function H(N) {
    const E = !Vt(N) || N < 0 ? 0 : N;
    f?.clickDistance(E);
  }
  return {
    update: x,
    destroy: C,
    setViewport: I,
    setViewportConstrained: M,
    getViewport: D,
    scaleTo: L,
    scaleBy: j,
    setScaleExtent: V,
    setTranslateExtent: W,
    syncViewport: m,
    setClickDistance: H
  };
}
var Xs;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(Xs || (Xs = {}));
function Zi() {
  const e = {};
  return [
    (t) => {
      if (t && !$c(e))
        throw new Error(t);
      return hi(e);
    },
    (t) => ha(e, t)
  ];
}
const [Hv, Vv] = Zi(), [Fv, jv] = Zi(), [Bv, Kv] = Zi();
var Yv = /* @__PURE__ */ ne("<div><!></div>");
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
  const l = Hv("Handle must be used within a Custom Node component"), c = Fv("Handle must be used within a Custom Node component");
  let u = /* @__PURE__ */ z(() => r() === "target"), f = /* @__PURE__ */ z(() => t.isConnectable !== void 0 ? t.isConnectable : c.value), d = Cn(), g = /* @__PURE__ */ z(() => d.ariaLabelConfig), p = null;
  Aa(() => {
    if (t.onconnect || t.ondisconnect) {
      d.edges;
      let E = d.connectionLookup.get(`${l}-${r()}${n() ? `-${n()}` : ""}`);
      if (p && !Hg(E, p)) {
        const k = E ?? /* @__PURE__ */ new Map();
        Ds(p, k, t.ondisconnect), Ds(k, p, t.onconnect);
      }
      p = new Map(E);
    }
  });
  let b = /* @__PURE__ */ z(() => {
    if (!d.connection.inProgress)
      return [!1, !1, !1, !1, null];
    const { fromHandle: E, toHandle: k, isValid: v } = d.connection, w = E && E.nodeId === l && E.type === r() && E.id === n(), y = k && k.nodeId === l && k.type === r() && k.id === n(), O = d.connectionMode === Yn.Strict ? E?.type !== r() : l !== E?.nodeId || n() !== E?.id;
    return [
      !0,
      w,
      y,
      O,
      y && v
    ];
  }), x = /* @__PURE__ */ z(() => pr(h(b), 5)), C = /* @__PURE__ */ z(() => h(x)[0]), M = /* @__PURE__ */ z(() => h(x)[1]), I = /* @__PURE__ */ z(() => h(x)[2]), m = /* @__PURE__ */ z(() => h(x)[3]), D = /* @__PURE__ */ z(() => h(x)[4]);
  function L(E) {
    const k = d.onbeforeconnect ? d.onbeforeconnect(E) : E;
    k && (d.addEdge(k), d.onconnect?.(E));
  }
  function j(E) {
    const k = Hl(E);
    E.currentTarget && (k && E.button === 0 || !k) && Ws.onPointerDown(E, {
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
      onConnect: L,
      onConnectStart: (v, w) => {
        d.onconnectstart?.(v, {
          nodeId: w.nodeId,
          handleId: w.handleId,
          handleType: w.handleType
        });
      },
      onConnectEnd: (v, w) => {
        d.onconnectend?.(v, w);
      },
      getTransform: () => [d.viewport.x, d.viewport.y, d.viewport.zoom],
      getFromHandle: () => d.connection.fromHandle,
      dragThreshold: d.connectionDragThreshold,
      handleDomNode: E.currentTarget
    });
  }
  function V(E) {
    if (!l || !d.clickConnectStartHandle && !i())
      return;
    if (!d.clickConnectStartHandle) {
      d.onclickconnectstart?.(E, { nodeId: l, handleId: n(), handleType: r() }), d.clickConnectStartHandle = { nodeId: l, type: r(), id: n() };
      return;
    }
    const k = Rl(E.target), v = t.isValidConnection ?? d.isValidConnection, { connectionMode: w, clickConnectStartHandle: y, flowId: O, nodeLookup: R } = d, { connection: T, isValid: F } = Ws.isValid(E, {
      handle: { nodeId: l, id: n(), type: r() },
      connectionMode: w,
      fromNodeId: y.nodeId,
      fromHandleId: y.id ?? null,
      fromType: y.type,
      isValidConnection: v,
      flowId: O,
      doc: k,
      lib: "svelte",
      nodeLookup: R
    });
    F && T && L(T);
    const K = structuredClone(fa(d.connection));
    delete K.inProgress, K.toPosition = K.toHandle ? K.toHandle.position : null, d.onclickconnectend?.(E, K), d.clickConnectStartHandle = null;
  }
  var W = Yv(), H = () => {
  };
  sn(W, () => ({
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
    onmousedown: j,
    ontouchstart: j,
    onclick: d.clickConnect ? V : void 0,
    onkeypress: H,
    style: t.style,
    role: "button",
    "aria-label": h(g)["handle.ariaLabel"],
    tabindex: "-1",
    ...a,
    [Ut]: {
      valid: h(D),
      connectingto: h(I),
      connectingfrom: h(M),
      source: !h(u),
      target: h(u),
      connectablestart: i(),
      connectableend: s(),
      connectable: h(f),
      connectionindicator: h(f) && (!h(C) || h(m)) && (h(C) || d.clickConnectStartHandle ? s() : i())
    }
  }));
  var N = te(W);
  it(N, () => t.children ?? Gn), q(e, W), ge();
}
var Zv = /* @__PURE__ */ ne("<!> <!>", 1);
function Ql(e, t) {
  he(t, !0);
  let n = $(t, "targetPosition", 19, () => ae.Top), r = $(t, "sourcePosition", 19, () => ae.Bottom);
  var o = Zv(), i = oe(o);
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
var Wv = /* @__PURE__ */ ne(" <!>", 1);
function Xv(e, t) {
  he(t, !0);
  let n = $(t, "data", 19, () => ({ label: "Node" })), r = $(t, "sourcePosition", 19, () => ae.Bottom);
  var o = Wv(), i = oe(o), s = J(i);
  xn(s, {
    type: "source",
    get position() {
      return r();
    }
  }), ie(() => ce(i, `${n()?.label ?? ""} `)), q(e, o), ge();
}
var Gv = /* @__PURE__ */ ne(" <!>", 1);
function qv(e, t) {
  he(t, !0);
  let n = $(t, "data", 19, () => ({ label: "Node" })), r = $(t, "targetPosition", 19, () => ae.Top);
  var o = Gv(), i = oe(o), s = J(i);
  xn(s, {
    type: "target",
    get position() {
      return r();
    }
  }), ie(() => ce(i, `${n()?.label ?? ""} `)), q(e, o), ge();
}
function Uv(e, t) {
}
function zo(e, t, n) {
  if (!n || !t)
    return;
  const r = n === "root" ? t : t.querySelector(`.svelte-flow__${n}`);
  r && r.appendChild(e);
}
function Qv(e, t) {
  const n = /* @__PURE__ */ z(Cn), r = /* @__PURE__ */ z(() => h(n).domNode);
  let o;
  return h(r) ? zo(e, h(r), t) : o = Ta(() => {
    Qe(() => {
      zo(e, h(r), t), o?.();
    });
  }), {
    async update(i) {
      zo(e, h(r), i);
    },
    destroy() {
      e.parentNode && e.parentNode.removeChild(e), o?.();
    }
  };
}
function Jv() {
  let e = /* @__PURE__ */ ue(typeof window > "u");
  if (h(e)) {
    const t = Ta(() => {
      Qe(() => {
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
const Gs = (e) => Fg(e), $v = (e) => Pl(e);
function Ot(e) {
  return e === void 0 ? void 0 : `${e}px`;
}
const ao = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
var ep = /* @__PURE__ */ ne("<div><!></div>");
function tp(e, t) {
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
  const a = Cn(), l = Bv("EdgeLabel must be used within a Custom Edge component");
  let c = /* @__PURE__ */ z(() => a.visible.edges.get(l)?.zIndex);
  var u = ep(), f = () => {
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
        display: Jv().value ? "none" : void 0,
        cursor: o() ? "pointer" : void 0,
        transform: `translate(-50%, -50%) translate(${n() ?? ""}px,${r() ?? ""}px)`,
        "pointer-events": "all",
        width: Ot(t.width),
        height: Ot(t.height),
        "z-index": h(c)
      })
    ],
    void 0,
    void 0,
    "svelte-1wg91mu"
  );
  var d = te(u);
  it(d, () => t.children ?? Gn), Be(u, (g, p) => Qv?.(g, p), () => "edge-labels"), q(e, u), ge();
}
var np = /* @__PURE__ */ Re("<path></path>"), rp = /* @__PURE__ */ Re('<path fill="none"></path><!><!>', 1);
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
  var o = rp(), i = oe(o), s = J(i);
  {
    var a = (u) => {
      var f = np();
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
      tp(u, {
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
          var g = Nu();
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
    de(i, "id", t.id), de(i, "d", t.path), qe(i, 0, kn(["svelte-flow__edge-path", t.class])), de(i, "marker-start", t.markerStart), de(i, "marker-end", t.markerEnd), at(i, t.style);
  }), q(e, o);
}
function Jl(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ z(() => Vl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    curvature: t.pathOptions?.curvature
  })), r = /* @__PURE__ */ z(() => pr(h(n), 3)), o = /* @__PURE__ */ z(() => h(r)[0]), i = /* @__PURE__ */ z(() => h(r)[1]), s = /* @__PURE__ */ z(() => h(r)[2]);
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
function op(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ z(() => Fi({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition
  })), r = /* @__PURE__ */ z(() => pr(h(n), 3)), o = /* @__PURE__ */ z(() => h(r)[0]), i = /* @__PURE__ */ z(() => h(r)[1]), s = /* @__PURE__ */ z(() => h(r)[2]);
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
function ip(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ z(() => jl({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY
  })), r = /* @__PURE__ */ z(() => pr(h(n), 3)), o = /* @__PURE__ */ z(() => h(r)[0]), i = /* @__PURE__ */ z(() => h(r)[1]), s = /* @__PURE__ */ z(() => h(r)[2]);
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
  let n = /* @__PURE__ */ z(() => Fi({
    sourceX: t.sourceX,
    sourceY: t.sourceY,
    targetX: t.targetX,
    targetY: t.targetY,
    sourcePosition: t.sourcePosition,
    targetPosition: t.targetPosition,
    borderRadius: 0
  })), r = /* @__PURE__ */ z(() => pr(h(n), 3)), o = /* @__PURE__ */ z(() => h(r)[0]), i = /* @__PURE__ */ z(() => h(r)[1]), s = /* @__PURE__ */ z(() => h(r)[2]);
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
class ap {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, n) {
    this.#e = t, this.#n = wa(n);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const lp = /\(.+\)/, cp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class up extends ap {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, n) {
    let r = lp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((i) => cp.has(i.trim())) ? t : `(${t})`;
    const o = window.matchMedia(r);
    super(
      () => o.matches,
      (i) => Zo(o, "change", i)
    );
  }
}
function dp(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  return Hi(e, { x: 0, y: 0, width: n, height: r }, t, !0).forEach((i) => {
    o.set(i.id, i);
  }), o;
}
function qs(e) {
  const { edges: t, defaultEdgeOptions: n, nodeLookup: r, previousEdges: o, connectionMode: i, onerror: s, onlyRenderVisible: a, elevateEdgesOnSelect: l, zIndexMode: c } = e, u = /* @__PURE__ */ new Map();
  for (const f of t) {
    const d = r.get(f.source), g = r.get(f.target);
    if (!d || !g)
      continue;
    if (a) {
      const { visibleNodes: x, transform: C, width: M, height: I } = e;
      if (nv({
        sourceNode: d,
        targetNode: g,
        width: M,
        height: I,
        transform: C
      }))
        x.set(d.id, d), x.set(g.id, g);
      else
        continue;
    }
    const p = o.get(f.id);
    if (p && f === p.edge && d == p.sourceNode && g == p.targetNode) {
      u.set(f.id, p);
      continue;
    }
    const b = cv({
      id: f.id,
      sourceNode: d,
      targetNode: g,
      sourceHandle: f.sourceHandle || null,
      targetHandle: f.targetHandle || null,
      connectionMode: i,
      onError: s
    });
    b && u.set(f.id, {
      ...n,
      ...f,
      ...b,
      zIndex: tv({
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
const $l = {
  input: Xv,
  output: qv,
  default: Ql,
  group: Uv
}, ec = {
  straight: ip,
  smoothstep: op,
  default: Jl,
  step: sp
};
function fp(e, t, n, r, o, i) {
  if (t && !n && r && o) {
    const s = wo(i, {
      filter: (a) => !!((a.width || a.initialWidth) && (a.height || a.initialHeight))
    });
    return Vi(s, r, o, 0.5, 2, 0.1);
  } else
    return n ?? { x: 0, y: 0, zoom: 1 };
}
function hp(e) {
  class t {
    #e = /* @__PURE__ */ z(() => e.props.id ?? "1");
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
    #r = /* @__PURE__ */ z(() => {
      const r = vv(e.nodes, this.nodeLookup, this.parentLookup, {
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
    #s = /* @__PURE__ */ z(() => this.panZoom !== null);
    get viewportInitialized() {
      return h(this.#s);
    }
    set viewportInitialized(r) {
      G(this.#s, r);
    }
    #l = /* @__PURE__ */ z(() => (bv(this.connectionLookup, this.edgeLookup, e.edges), e.edges));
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
    #c = /* @__PURE__ */ z(() => {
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
    #u = /* @__PURE__ */ z(() => {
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
    #d = /* @__PURE__ */ z(() => {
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
      const p = {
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
        const { viewport: b, width: x, height: C } = this, M = [b.x, b.y, b.zoom];
        d = dp(s, M, x, C), g = qs({
          ...p,
          onlyRenderVisible: !0,
          visibleNodes: d,
          transform: M,
          width: x,
          height: C
        });
      } else
        d = this.nodeLookup, g = qs(p);
      return { nodes: d, edges: g };
    });
    get visible() {
      return h(this.#d);
    }
    set visible(r) {
      G(this.#d, r);
    }
    #g = /* @__PURE__ */ z(() => e.props.nodesDraggable ?? !0);
    get nodesDraggable() {
      return h(this.#g);
    }
    set nodesDraggable(r) {
      G(this.#g, r);
    }
    #h = /* @__PURE__ */ z(() => e.props.nodesConnectable ?? !0);
    get nodesConnectable() {
      return h(this.#h);
    }
    set nodesConnectable(r) {
      G(this.#h, r);
    }
    #v = /* @__PURE__ */ z(() => e.props.elementsSelectable ?? !0);
    get elementsSelectable() {
      return h(this.#v);
    }
    set elementsSelectable(r) {
      G(this.#v, r);
    }
    #p = /* @__PURE__ */ z(() => e.props.nodesFocusable ?? !0);
    get nodesFocusable() {
      return h(this.#p);
    }
    set nodesFocusable(r) {
      G(this.#p, r);
    }
    #f = /* @__PURE__ */ z(() => e.props.edgesFocusable ?? !0);
    get edgesFocusable() {
      return h(this.#f);
    }
    set edgesFocusable(r) {
      G(this.#f, r);
    }
    #b = /* @__PURE__ */ z(() => e.props.disableKeyboardA11y ?? !1);
    get disableKeyboardA11y() {
      return h(this.#b);
    }
    set disableKeyboardA11y(r) {
      G(this.#b, r);
    }
    #x = /* @__PURE__ */ z(() => e.props.minZoom ?? 0.5);
    get minZoom() {
      return h(this.#x);
    }
    set minZoom(r) {
      G(this.#x, r);
    }
    #E = /* @__PURE__ */ z(() => e.props.maxZoom ?? 2);
    get maxZoom() {
      return h(this.#E);
    }
    set maxZoom(r) {
      G(this.#E, r);
    }
    #_ = /* @__PURE__ */ z(() => e.props.nodeOrigin ?? [0, 0]);
    get nodeOrigin() {
      return h(this.#_);
    }
    set nodeOrigin(r) {
      G(this.#_, r);
    }
    #m = /* @__PURE__ */ z(() => e.props.nodeExtent ?? ri);
    get nodeExtent() {
      return h(this.#m);
    }
    set nodeExtent(r) {
      G(this.#m, r);
    }
    #y = /* @__PURE__ */ z(() => e.props.translateExtent ?? ri);
    get translateExtent() {
      return h(this.#y);
    }
    set translateExtent(r) {
      G(this.#y, r);
    }
    #w = /* @__PURE__ */ z(() => e.props.defaultEdgeOptions ?? {});
    get defaultEdgeOptions() {
      return h(this.#w);
    }
    set defaultEdgeOptions(r) {
      G(this.#w, r);
    }
    #k = /* @__PURE__ */ z(() => e.props.nodeDragThreshold ?? 1);
    get nodeDragThreshold() {
      return h(this.#k);
    }
    set nodeDragThreshold(r) {
      G(this.#k, r);
    }
    #N = /* @__PURE__ */ z(() => e.props.autoPanOnNodeDrag ?? !0);
    get autoPanOnNodeDrag() {
      return h(this.#N);
    }
    set autoPanOnNodeDrag(r) {
      G(this.#N, r);
    }
    #S = /* @__PURE__ */ z(() => e.props.autoPanOnConnect ?? !0);
    get autoPanOnConnect() {
      return h(this.#S);
    }
    set autoPanOnConnect(r) {
      G(this.#S, r);
    }
    #C = /* @__PURE__ */ z(() => e.props.autoPanOnNodeFocus ?? !0);
    get autoPanOnNodeFocus() {
      return h(this.#C);
    }
    set autoPanOnNodeFocus(r) {
      G(this.#C, r);
    }
    #M = /* @__PURE__ */ z(() => e.props.autoPanSpeed ?? 15);
    get autoPanSpeed() {
      return h(this.#M);
    }
    set autoPanSpeed(r) {
      G(this.#M, r);
    }
    #I = /* @__PURE__ */ z(() => e.props.connectionDragThreshold ?? 1);
    get connectionDragThreshold() {
      return h(this.#I);
    }
    set connectionDragThreshold(r) {
      G(this.#I, r);
    }
    fitViewQueued = e.props.fitView ?? !1;
    fitViewOptions = e.props.fitViewOptions;
    fitViewResolver = null;
    #O = /* @__PURE__ */ z(() => e.props.snapGrid ?? null);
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
    #F = /* @__PURE__ */ z(() => e.props.selectionMode ?? no.Partial);
    get selectionMode() {
      return h(this.#F);
    }
    set selectionMode(r) {
      G(this.#F, r);
    }
    #j = /* @__PURE__ */ z(() => ({ ...$l, ...e.props.nodeTypes }));
    get nodeTypes() {
      return h(this.#j);
    }
    set nodeTypes(r) {
      G(this.#j, r);
    }
    #B = /* @__PURE__ */ z(() => ({ ...ec, ...e.props.edgeTypes }));
    get edgeTypes() {
      return h(this.#B);
    }
    set edgeTypes(r) {
      G(this.#B, r);
    }
    #K = /* @__PURE__ */ z(() => e.props.noPanClass ?? "nopan");
    get noPanClass() {
      return h(this.#K);
    }
    set noPanClass(r) {
      G(this.#K, r);
    }
    #Y = /* @__PURE__ */ z(() => e.props.noDragClass ?? "nodrag");
    get noDragClass() {
      return h(this.#Y);
    }
    set noDragClass(r) {
      G(this.#Y, r);
    }
    #Z = /* @__PURE__ */ z(() => e.props.noWheelClass ?? "nowheel");
    get noWheelClass() {
      return h(this.#Z);
    }
    set noWheelClass(r) {
      G(this.#Z, r);
    }
    #W = /* @__PURE__ */ z(() => Jg(e.props.ariaLabelConfig));
    get ariaLabelConfig() {
      return h(this.#W);
    }
    set ariaLabelConfig(r) {
      G(this.#W, r);
    }
    #X = /* @__PURE__ */ ue(fp(this.nodesInitialized, e.props.fitView, e.props.initialViewport, this.width, this.height, this.nodeLookup));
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
      /* @__PURE__ */ ue(oi)
    );
    get _connection() {
      return h(this.#G);
    }
    set _connection(r) {
      G(this.#G, r);
    }
    #q = /* @__PURE__ */ z(() => this._connection.inProgress ? {
      ...this._connection,
      to: Mr(this._connection.to, [this.viewport.x, this.viewport.y, this.viewport.zoom])
    } : this._connection);
    get connection() {
      return h(this.#q);
    }
    set connection(r) {
      G(this.#q, r);
    }
    #U = /* @__PURE__ */ z(() => e.props.connectionMode ?? Yn.Strict);
    get connectionMode() {
      return h(this.#U);
    }
    set connectionMode(r) {
      G(this.#U, r);
    }
    #Q = /* @__PURE__ */ z(() => e.props.connectionRadius ?? 20);
    get connectionRadius() {
      return h(this.#Q);
    }
    set connectionRadius(r) {
      G(this.#Q, r);
    }
    #J = /* @__PURE__ */ z(() => e.props.isValidConnection ?? (() => !0));
    get isValidConnection() {
      return h(this.#J);
    }
    set isValidConnection(r) {
      G(this.#J, r);
    }
    #$ = /* @__PURE__ */ z(() => e.props.selectNodesOnDrag ?? !0);
    get selectNodesOnDrag() {
      return h(this.#$);
    }
    set selectNodesOnDrag(r) {
      G(this.#$, r);
    }
    #ee = /* @__PURE__ */ z(() => e.props.defaultMarkerColor === void 0 ? "#b1b1b7" : e.props.defaultMarkerColor);
    get defaultMarkerColor() {
      return h(this.#ee);
    }
    set defaultMarkerColor(r) {
      G(this.#ee, r);
    }
    #te = /* @__PURE__ */ z(() => uv(e.edges, {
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
    #ne = /* @__PURE__ */ z(() => e.props.onlyRenderVisibleElements ?? !1);
    get onlyRenderVisibleElements() {
      return h(this.#ne);
    }
    set onlyRenderVisibleElements(r) {
      G(this.#ne, r);
    }
    #re = /* @__PURE__ */ z(() => e.props.onflowerror ?? Xg);
    get onerror() {
      return h(this.#re);
    }
    set onerror(r) {
      G(this.#re, r);
    }
    #oe = /* @__PURE__ */ z(() => e.props.ondelete);
    get ondelete() {
      return h(this.#oe);
    }
    set ondelete(r) {
      G(this.#oe, r);
    }
    #ie = /* @__PURE__ */ z(() => e.props.onbeforedelete);
    get onbeforedelete() {
      return h(this.#ie);
    }
    set onbeforedelete(r) {
      G(this.#ie, r);
    }
    #se = /* @__PURE__ */ z(() => e.props.onbeforeconnect);
    get onbeforeconnect() {
      return h(this.#se);
    }
    set onbeforeconnect(r) {
      G(this.#se, r);
    }
    #ae = /* @__PURE__ */ z(() => e.props.onconnect);
    get onconnect() {
      return h(this.#ae);
    }
    set onconnect(r) {
      G(this.#ae, r);
    }
    #le = /* @__PURE__ */ z(() => e.props.onconnectstart);
    get onconnectstart() {
      return h(this.#le);
    }
    set onconnectstart(r) {
      G(this.#le, r);
    }
    #ce = /* @__PURE__ */ z(() => e.props.onconnectend);
    get onconnectend() {
      return h(this.#ce);
    }
    set onconnectend(r) {
      G(this.#ce, r);
    }
    #ue = /* @__PURE__ */ z(() => e.props.onbeforereconnect);
    get onbeforereconnect() {
      return h(this.#ue);
    }
    set onbeforereconnect(r) {
      G(this.#ue, r);
    }
    #de = /* @__PURE__ */ z(() => e.props.onreconnect);
    get onreconnect() {
      return h(this.#de);
    }
    set onreconnect(r) {
      G(this.#de, r);
    }
    #fe = /* @__PURE__ */ z(() => e.props.onreconnectstart);
    get onreconnectstart() {
      return h(this.#fe);
    }
    set onreconnectstart(r) {
      G(this.#fe, r);
    }
    #he = /* @__PURE__ */ z(() => e.props.onreconnectend);
    get onreconnectend() {
      return h(this.#he);
    }
    set onreconnectend(r) {
      G(this.#he, r);
    }
    #ge = /* @__PURE__ */ z(() => e.props.clickConnect ?? !0);
    get clickConnect() {
      return h(this.#ge);
    }
    set clickConnect(r) {
      G(this.#ge, r);
    }
    #ve = /* @__PURE__ */ z(() => e.props.onclickconnectstart);
    get onclickconnectstart() {
      return h(this.#ve);
    }
    set onclickconnectstart(r) {
      G(this.#ve, r);
    }
    #pe = /* @__PURE__ */ z(() => e.props.onclickconnectend);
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
    #ye = /* @__PURE__ */ z(() => e.props.onselectiondrag);
    get onselectiondrag() {
      return h(this.#ye);
    }
    set onselectiondrag(r) {
      G(this.#ye, r);
    }
    #_e = /* @__PURE__ */ z(() => e.props.onselectiondragstart);
    get onselectiondragstart() {
      return h(this.#_e);
    }
    set onselectiondragstart(r) {
      G(this.#_e, r);
    }
    #we = /* @__PURE__ */ z(() => e.props.onselectiondragstop);
    get onselectiondragstop() {
      return h(this.#we);
    }
    set onselectiondragstop(r) {
      G(this.#we, r);
    }
    resolveFitView = async () => {
      this.panZoom && (await Yg(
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
    _prefersDark = new up("(prefers-color-scheme: dark)", e.props.colorModeSSR === "dark");
    #be = /* @__PURE__ */ z(() => e.props.colorMode === "system" ? this._prefersDark.current ? "dark" : "light" : e.props.colorMode ?? "light");
    get colorMode() {
      return h(this.#be);
    }
    set colorMode(r) {
      G(this.#be, r);
    }
    constructor() {
    }
    resetStoreValues() {
      this.dragging = !1, this.selectionRect = null, this.selectionRectMode = null, this.selectionKeyPressed = !1, this.multiselectionKeyPressed = !1, this.deleteKeyPressed = !1, this.panActivationKeyPressed = !1, this.zoomActivationKeyPressed = !1, this._connection = oi, this.clickConnectStartHandle = null, this.viewport = e.props.initialViewport ?? { x: 0, y: 0, zoom: 1 }, this.ariaLiveMessage = "";
    }
  }
  return new t();
}
function Cn() {
  const e = hi(ai);
  if (!e)
    throw new Error("To call useStore outside of <SvelteFlow /> you need to wrap your component in a <SvelteFlowProvider />");
  return e.getStore();
}
const ai = /* @__PURE__ */ Symbol();
function gp(e) {
  const t = hp(e);
  function n(N) {
    t.nodeTypes = {
      ...$l,
      ...N
    };
  }
  function r(N) {
    t.edgeTypes = {
      ...ec,
      ...N
    };
  }
  function o(N) {
    t.edges = iv(N, t.edges);
  }
  const i = (N, E = !1) => {
    t.nodes = t.nodes.map((k) => {
      if (t.connection.inProgress && t.connection.fromNode.id === k.id) {
        const w = t.nodeLookup.get(k.id);
        w && (t.connection = {
          ...t.connection,
          from: bn(w, t.connection.fromHandle, ae.Left, !0)
        });
      }
      const v = N.get(k.id);
      return v ? { ...k, position: v.position, dragging: E } : k;
    });
  };
  function s(N) {
    const { changes: E, updatedInternals: k } = _v(N, t.nodeLookup, t.parentLookup, t.domNode, t.nodeOrigin, t.nodeExtent, t.zIndexMode);
    if (!k)
      return;
    hv(t.nodeLookup, t.parentLookup, {
      nodeOrigin: t.nodeOrigin,
      nodeExtent: t.nodeExtent,
      zIndexMode: t.zIndexMode
    }), t.fitViewQueued && t.resolveFitView();
    const v = /* @__PURE__ */ new Map();
    for (const w of E) {
      const y = t.nodeLookup.get(w.id)?.internals.userNode;
      if (!y)
        continue;
      const O = { ...y };
      switch (w.type) {
        case "dimensions": {
          const R = { ...O.measured, ...w.dimensions };
          w.setAttributes && (O.width = w.dimensions?.width ?? O.width, O.height = w.dimensions?.height ?? O.height), O.measured = R;
          break;
        }
        case "position":
          O.position = w.position ?? O.position;
          break;
      }
      v.set(w.id, O);
    }
    t.nodes = t.nodes.map((w) => v.get(w.id) ?? w);
  }
  function a(N) {
    const E = t.fitViewResolver ?? Promise.withResolvers();
    return t.fitViewQueued = !0, t.fitViewOptions = N, t.fitViewResolver = E, t.nodes = [...t.nodes], E.promise;
  }
  async function l(N, E, k) {
    const v = typeof k?.zoom < "u" ? k.zoom : t.maxZoom, w = t.panZoom;
    return w ? (await w.setViewport({
      x: t.width / 2 - N * v,
      y: t.height / 2 - E * v,
      zoom: v
    }, { duration: k?.duration, ease: k?.ease, interpolate: k?.interpolate }), Promise.resolve(!0)) : Promise.resolve(!1);
  }
  function c(N, E) {
    const k = t.panZoom;
    return k ? k.scaleBy(N, E) : Promise.resolve(!1);
  }
  function u(N) {
    return c(1.2, N);
  }
  function f(N) {
    return c(1 / 1.2, N);
  }
  function d(N) {
    const E = t.panZoom;
    E && (E.setScaleExtent([N, t.maxZoom]), t.minZoom = N);
  }
  function g(N) {
    const E = t.panZoom;
    E && (E.setScaleExtent([t.minZoom, N]), t.maxZoom = N);
  }
  function p(N) {
    const E = t.panZoom;
    E && (E.setTranslateExtent(N), t.translateExtent = N);
  }
  function b(N, E = null) {
    let k = !1;
    const v = N.map((w) => (E ? E.has(w.id) : !0) && w.selected ? (k = !0, { ...w, selected: !1 }) : w);
    return [k, v];
  }
  function x(N) {
    const E = N?.nodes ? new Set(N.nodes.map((R) => R.id)) : null, [k, v] = b(t.nodes, E);
    k && (t.nodes = v);
    const w = N?.edges ? new Set(N.edges.map((R) => R.id)) : null, [y, O] = b(t.edges, w);
    y && (t.edges = O);
  }
  function C(N) {
    const E = t.multiselectionKeyPressed;
    t.nodes = t.nodes.map((k) => {
      const v = N.includes(k.id), w = E && k.selected || v;
      return !!k.selected !== w ? { ...k, selected: w } : k;
    }), E || x({ nodes: [] });
  }
  function M(N) {
    const E = t.multiselectionKeyPressed;
    t.edges = t.edges.map((k) => {
      const v = N.includes(k.id), w = E && k.selected || v;
      return !!k.selected !== w ? { ...k, selected: w } : k;
    }), E || x({ edges: [] });
  }
  function I(N, E, k) {
    const v = t.nodeLookup.get(N);
    if (!v) {
      console.warn("012", gr.error012(N));
      return;
    }
    t.selectionRect = null, t.selectionRectMode = null, v.selected ? (E || v.selected && t.multiselectionKeyPressed) && (x({ nodes: [v], edges: [] }), requestAnimationFrame(() => k?.blur())) : C([N]);
  }
  function m(N) {
    const E = t.edgeLookup.get(N);
    if (!E) {
      console.warn("012", gr.error012(N));
      return;
    }
    (E.selectable || t.elementsSelectable && typeof E.selectable > "u") && (t.selectionRect = null, t.selectionRectMode = null, E.selected ? E.selected && t.multiselectionKeyPressed && x({ nodes: [], edges: [E] }) : M([N]));
  }
  function D(N, E) {
    const { nodeExtent: k, snapGrid: v, nodeOrigin: w, nodeLookup: y, nodesDraggable: O, onerror: R } = t, T = /* @__PURE__ */ new Map(), F = v?.[0] ?? 5, K = v?.[1] ?? 5, Y = N.x * F * E, Z = N.y * K * E;
    for (const S of y.values()) {
      if (!(S.selected && (S.draggable || O && typeof S.draggable > "u")))
        continue;
      let P = {
        x: S.internals.positionAbsolute.x + Y,
        y: S.internals.positionAbsolute.y + Z
      };
      v && (P = Cr(P, v));
      const { position: A, positionAbsolute: B } = Al({
        nodeId: S.id,
        nextPosition: P,
        nodeLookup: y,
        nodeExtent: k,
        nodeOrigin: w,
        onError: R
      });
      S.position = A, S.internals.positionAbsolute = B, T.set(S.id, S);
    }
    i(T);
  }
  function L(N) {
    return wv({
      delta: N,
      panZoom: t.panZoom,
      transform: [t.viewport.x, t.viewport.y, t.viewport.zoom],
      translateExtent: t.translateExtent,
      width: t.width,
      height: t.height
    });
  }
  const j = (N) => {
    t._connection = { ...N };
  };
  function V() {
    t._connection = oi;
  }
  function W() {
    t.resetStoreValues(), x();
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
    setTranslateExtent: p,
    unselectNodesAndEdges: x,
    addSelectedNodes: C,
    addSelectedEdges: M,
    handleNodeSelection: I,
    handleEdgeSelection: m,
    moveSelectedNodes: D,
    panBy: L,
    updateConnection: j,
    cancelConnection: V,
    reset: W
  });
}
function vp(e, t) {
  const { minZoom: n, maxZoom: r, initialViewport: o, onPanZoomStart: i, onPanZoom: s, onPanZoomEnd: a, translateExtent: l, setPanZoomInstance: c, onDraggingChange: u, onTransformChange: f } = t, d = Lv({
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
    update(p) {
      d.update(p);
    }
  };
}
var pp = /* @__PURE__ */ ne('<div class="svelte-flow__zoom svelte-flow__container"><!></div>');
function mp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = /* @__PURE__ */ z(() => n().panActivationKeyPressed || t.panOnDrag), o = /* @__PURE__ */ z(() => n().panActivationKeyPressed || t.panOnScroll);
  const { viewport: i } = n();
  let s = !1;
  Qe(() => {
    !s && n().viewportInitialized && (t.oninit?.(), s = !0);
  });
  var a = pp(), l = te(a);
  it(l, () => t.children), Be(a, (c, u) => vp?.(c, u), () => ({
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
function Us(e, t) {
  return (n) => {
    n.target === t && e?.(n);
  };
}
function Qs(e) {
  return (t) => {
    const n = e.has(t.id);
    return !!t.selected !== n ? { ...t, selected: n } : t;
  };
}
function Js(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
var yp = /* @__PURE__ */ ne("<div><!></div>");
function _p(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = $(t, "panOnDrag", 3, !0), o = $(t, "paneClickDistance", 3, 1), i, s = null, a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ z(() => n().panActivationKeyPressed || r()), u = /* @__PURE__ */ z(() => n().selectionKeyPressed || !!n().selectionRect || t.selectionOnDrag && h(c) !== !0), f = /* @__PURE__ */ z(() => n().elementsSelectable && (h(u) || n().selectionRectMode === "user")), d = !1;
  function g(V) {
    if (s = i?.getBoundingClientRect(), !s) return;
    const W = V.target === i, H = !W && !!V.target.closest(".nokey"), N = t.selectionOnDrag && W || n().selectionKeyPressed;
    if (H || !h(u) || !N || V.button !== 0 || !V.isPrimary)
      return;
    V.target?.setPointerCapture?.(V.pointerId), d = !1;
    const { x: E, y: k } = pt(V, s);
    n(n().selectionRect = { width: 0, height: 0, startX: E, startY: k, x: E, y: k }, !0), W || (V.stopPropagation(), V.preventDefault());
  }
  function p(V) {
    if (!h(u) || !s || !n().selectionRect)
      return;
    const W = pt(V, s), { startX: H = 0, startY: N = 0 } = n().selectionRect;
    if (!d) {
      const y = n().selectionKeyPressed ? 0 : o();
      if (Math.hypot(W.x - H, W.y - N) <= y)
        return;
      n().unselectNodesAndEdges(), t.onselectionstart?.(V);
    }
    d = !0;
    const E = {
      ...n().selectionRect,
      x: W.x < H ? W.x : H,
      y: W.y < N ? W.y : N,
      width: Math.abs(W.x - H),
      height: Math.abs(W.y - N)
    }, k = a, v = l;
    a = new Set(Hi(
      n().nodeLookup,
      E,
      [
        n().viewport.x,
        n().viewport.y,
        n().viewport.zoom
      ],
      n().selectionMode === no.Partial,
      !0
    ).map((y) => y.id));
    const w = n().defaultEdgeOptions.selectable ?? !0;
    l = /* @__PURE__ */ new Set();
    for (const y of a) {
      const O = n().connectionLookup.get(y);
      if (O)
        for (const { edgeId: R } of O.values()) {
          const T = n().edgeLookup.get(R);
          T && (T.selectable ?? w) && l.add(R);
        }
    }
    Js(k, a) || n(n().nodes = n().nodes.map(Qs(a)), !0), Js(v, l) || n(n().edges = n().edges.map(Qs(l)), !0), n(n().selectionRectMode = "user", !0), n(n().selectionRect = E, !0);
  }
  function b(V) {
    V.button === 0 && (V.target?.releasePointerCapture?.(V.pointerId), !d && V.target === i && M?.(V), n(n().selectionRect = null, !0), d && n(n().selectionRectMode = a.size > 0 ? "nodes" : null, !0), d && t.onselectionend?.(V));
  }
  const x = (V) => {
    if (Array.isArray(h(c)) && h(c).includes(2)) {
      V.preventDefault();
      return;
    }
    t.onpanecontextmenu?.({ event: V });
  }, C = (V) => {
    d && (V.stopPropagation(), d = !1);
  };
  function M(V) {
    if (d || n().connection.inProgress) {
      d = !1;
      return;
    }
    t.onpaneclick?.({ event: V }), n().unselectNodesAndEdges(), n(n().selectionRectMode = null, !0), n(n().selectionRect = null, !0);
  }
  var I = yp();
  let m;
  var D = /* @__PURE__ */ z(() => h(f) ? void 0 : Us(M, i));
  I.__click = function(...V) {
    h(D)?.apply(this, V);
  }, I.__pointermove = function(...V) {
    (h(f) ? p : void 0)?.apply(this, V);
  }, I.__pointerup = function(...V) {
    (h(f) ? b : void 0)?.apply(this, V);
  };
  var L = /* @__PURE__ */ z(() => Us(x, i));
  I.__contextmenu = function(...V) {
    h(L)?.apply(this, V);
  };
  var j = te(I);
  it(j, () => t.children), Un(I, (V) => i = V, () => i), ie((V) => m = qe(I, 1, "svelte-flow__pane svelte-flow__container", null, m, V), [
    () => ({
      draggable: r() === !0 || Array.isArray(r()) && r().includes(0),
      dragging: n().dragging,
      selection: h(u)
    })
  ]), Gr(
    "pointerdown",
    I,
    function(...V) {
      (h(f) ? g : void 0)?.apply(this, V);
    },
    !0
  ), Gr(
    "click",
    I,
    function(...V) {
      (h(f) ? C : void 0)?.apply(this, V);
    },
    !0
  ), q(e, I), ge();
}
ho(["click", "pointermove", "pointerup", "contextmenu"]);
var wp = /* @__PURE__ */ ne('<div class="svelte-flow__viewport xyflow__viewport svelte-flow__container"><!></div>');
function bp(e, t) {
  he(t, !0);
  var n = wp();
  let r;
  var o = te(n);
  it(o, () => t.children), ie(() => r = at(n, "", r, {
    transform: `translate(${t.store.viewport.x ?? ""}px, ${t.store.viewport.y ?? ""}px) scale(${t.store.viewport.zoom ?? ""})`
  })), q(e, n), ge();
}
function tc(e, t) {
  const { store: n, onDrag: r, onDragStart: o, onDragStop: i, onNodeMouseDown: s } = t, a = kv({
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
var xp = /* @__PURE__ */ ne('<div aria-live="assertive" aria-atomic="true" class="a11y-live-msg svelte-13pq11u"> </div>'), Ep = /* @__PURE__ */ ne('<div class="a11y-hidden svelte-13pq11u"> </div> <div class="a11y-hidden svelte-13pq11u"> </div> <!>', 1);
function kp(e, t) {
  he(t, !0);
  var n = Ep(), r = oe(n), o = te(r), i = J(r, 2), s = te(i), a = J(i, 2);
  {
    var l = (c) => {
      var u = xp(), f = te(u);
      ie(() => {
        de(u, "id", `${Np}-${t.store.flowId}`), ce(f, t.store.ariaLiveMessage);
      }), q(c, u);
    };
    se(a, (c) => {
      t.store.disableKeyboardA11y || c(l);
    });
  }
  ie(() => {
    de(r, "id", `${nc}-${t.store.flowId}`), ce(o, t.store.disableKeyboardA11y ? t.store.ariaLabelConfig["node.a11yDescription.default"] : t.store.ariaLabelConfig["node.a11yDescription.keyboardDisabled"]), de(i, "id", `${rc}-${t.store.flowId}`), ce(s, t.store.ariaLabelConfig["edge.a11yDescription.default"]);
  }), q(e, n), ge();
}
const nc = "svelte-flow__node-desc", rc = "svelte-flow__edge-desc", Np = "svelte-flow__aria-live";
var Sp = /* @__PURE__ */ ne("<div><!></div>");
function Cp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = /* @__PURE__ */ z(() => Ve(t.node.data, () => ({}), !0)), o = /* @__PURE__ */ z(() => Ve(t.node.selected, !1)), i = /* @__PURE__ */ z(() => t.node.draggable), s = /* @__PURE__ */ z(() => t.node.selectable), a = /* @__PURE__ */ z(() => Ve(t.node.deletable, !0)), l = /* @__PURE__ */ z(() => t.node.connectable), c = /* @__PURE__ */ z(() => t.node.focusable), u = /* @__PURE__ */ z(() => Ve(t.node.hidden, !1)), f = /* @__PURE__ */ z(() => Ve(t.node.dragging, !1)), d = /* @__PURE__ */ z(() => Ve(t.node.style, "")), g = /* @__PURE__ */ z(() => t.node.class), p = /* @__PURE__ */ z(() => Ve(t.node.type, "default")), b = /* @__PURE__ */ z(() => t.node.parentId), x = /* @__PURE__ */ z(() => t.node.sourcePosition), C = /* @__PURE__ */ z(() => t.node.targetPosition), M = /* @__PURE__ */ z(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).width), I = /* @__PURE__ */ z(() => Ve(t.node.measured, () => ({ width: 0, height: 0 }), !0).height), m = /* @__PURE__ */ z(() => t.node.initialWidth), D = /* @__PURE__ */ z(() => t.node.initialHeight), L = /* @__PURE__ */ z(() => t.node.width), j = /* @__PURE__ */ z(() => t.node.height), V = /* @__PURE__ */ z(() => t.node.dragHandle), W = /* @__PURE__ */ z(() => Ve(t.node.internals.z, 0)), H = /* @__PURE__ */ z(() => t.node.internals.positionAbsolute.x), N = /* @__PURE__ */ z(() => t.node.internals.positionAbsolute.y), E = /* @__PURE__ */ z(() => t.node.internals.userNode), { id: k } = t.node, v = /* @__PURE__ */ z(() => h(i) ?? n().nodesDraggable), w = /* @__PURE__ */ z(() => h(s) ?? n().elementsSelectable), y = /* @__PURE__ */ z(() => h(l) ?? n().nodesConnectable), O = /* @__PURE__ */ z(() => Ug(t.node)), R = /* @__PURE__ */ z(() => !!t.node.internals.handleBounds), T = /* @__PURE__ */ z(() => h(O) && h(R)), F = /* @__PURE__ */ z(() => h(c) ?? n().nodesFocusable);
  function K(_e) {
    return n().parentLookup.has(_e);
  }
  let Y = /* @__PURE__ */ z(() => K(k)), Z = /* @__PURE__ */ ue(null), S = null, _ = h(p), P = h(x), A = h(C), B = /* @__PURE__ */ z(() => n().nodeTypes[h(p)] ?? Ql), X = /* @__PURE__ */ z(() => n().ariaLabelConfig), U = {
    get value() {
      return h(y);
    }
  };
  Vv(k), jv(U);
  let Q = /* @__PURE__ */ z(() => {
    const _e = h(M) === void 0 ? h(L) ?? h(m) : h(L), Me = h(I) === void 0 ? h(j) ?? h(D) : h(j);
    if (!(_e === void 0 && Me === void 0 && h(d) === void 0))
      return `${h(d)};${_e ? `width:${Ot(_e)};` : ""}${Me ? `height:${Ot(Me)};` : ""}`;
  });
  Qe(() => {
    (h(p) !== _ || h(x) !== P || h(C) !== A) && h(Z) !== null && requestAnimationFrame(() => {
      h(Z) !== null && n().updateNodeInternals(/* @__PURE__ */ new Map([[k, { id: k, nodeElement: h(Z), force: !0 }]]));
    }), _ = h(p), P = h(x), A = h(C);
  }), Qe(() => {
    t.resizeObserver && (!h(T) || h(Z) !== S) && (S && t.resizeObserver.unobserve(S), h(Z) && t.resizeObserver.observe(h(Z)), S = h(Z));
  }), Ci(() => {
    S && t.resizeObserver?.unobserve(S);
  });
  function le(_e) {
    h(w) && (!n().selectNodesOnDrag || !h(v) || n().nodeDragThreshold > 0) && n().handleNodeSelection(k), t.onnodeclick?.({ node: h(E), event: _e });
  }
  function ye(_e) {
    if (!(Ll(_e) || n().disableKeyboardA11y))
      if (Ol.includes(_e.key) && h(w)) {
        const Me = _e.key === "Escape";
        n().handleNodeSelection(k, Me, h(Z));
      } else h(v) && t.node.selected && Object.prototype.hasOwnProperty.call(ao, _e.key) && (_e.preventDefault(), n(
        n().ariaLiveMessage = h(X)["node.a11yDescription.ariaLiveMessage"]({
          direction: _e.key.replace("Arrow", "").toLowerCase(),
          x: ~~t.node.internals.positionAbsolute.x,
          y: ~~t.node.internals.positionAbsolute.y
        }),
        !0
      ), n().moveSelectedNodes(ao[_e.key], _e.shiftKey ? 4 : 1));
  }
  const be = () => {
    if (n().disableKeyboardA11y || !n().autoPanOnNodeFocus || !h(Z)?.matches(":focus-visible"))
      return;
    const { width: _e, height: Me, viewport: ut } = n();
    Hi(/* @__PURE__ */ new Map([[k, t.node]]), { x: 0, y: 0, width: _e, height: Me }, [ut.x, ut.y, ut.zoom], !0).length > 0 || n().setCenter(t.node.position.x + (t.node.measured.width ?? 0) / 2, t.node.position.y + (t.node.measured.height ?? 0) / 2, { zoom: ut.zoom });
  };
  var ke = Pe(), He = oe(ke);
  {
    var ct = (_e) => {
      var Me = Sp();
      sn(Me, () => ({
        "data-id": k,
        class: [
          "svelte-flow__node",
          `svelte-flow__node-${h(p)}`,
          h(g)
        ],
        style: h(Q),
        onclick: le,
        onpointerenter: t.onnodepointerenter ? (xe) => t.onnodepointerenter({ node: h(E), event: xe }) : void 0,
        onpointerleave: t.onnodepointerleave ? (xe) => t.onnodepointerleave({ node: h(E), event: xe }) : void 0,
        onpointermove: t.onnodepointermove ? (xe) => t.onnodepointermove({ node: h(E), event: xe }) : void 0,
        oncontextmenu: t.onnodecontextmenu ? (xe) => t.onnodecontextmenu({ node: h(E), event: xe }) : void 0,
        onkeydown: h(F) ? ye : void 0,
        onfocus: h(F) ? be : void 0,
        tabIndex: h(F) ? 0 : void 0,
        role: t.node.ariaRole ?? (h(F) ? "group" : void 0),
        "aria-roledescription": "node",
        "aria-describedby": n().disableKeyboardA11y ? void 0 : `${nc}-${n().flowId}`,
        ...t.node.domAttributes,
        [Ut]: {
          dragging: h(f),
          selected: h(o),
          draggable: h(v),
          connectable: h(y),
          selectable: h(w),
          nopan: h(v),
          parent: h(Y)
        },
        [Rt]: {
          "z-index": h(W),
          transform: `translate(${h(H) ?? ""}px, ${h(N) ?? ""}px)`,
          visibility: h(O) ? "visible" : "hidden"
        }
      }));
      var ut = te(Me);
      Mi(ut, () => h(B), (xe, $e) => {
        $e(xe, {
          get data() {
            return h(r);
          },
          get id() {
            return k;
          },
          get selected() {
            return h(o);
          },
          get selectable() {
            return h(w);
          },
          get deletable() {
            return h(a);
          },
          get sourcePosition() {
            return h(x);
          },
          get targetPosition() {
            return h(C);
          },
          get zIndex() {
            return h(W);
          },
          get dragging() {
            return h(f);
          },
          get draggable() {
            return h(v);
          },
          get dragHandle() {
            return h(V);
          },
          get parentId() {
            return h(b);
          },
          get type() {
            return h(p);
          },
          get isConnectable() {
            return h(y);
          },
          get positionAbsoluteX() {
            return h(H);
          },
          get positionAbsoluteY() {
            return h(N);
          },
          get width() {
            return h(L);
          },
          get height() {
            return h(j);
          }
        });
      }), Be(Me, (xe, $e) => tc?.(xe, $e), () => ({
        nodeId: k,
        isSelectable: h(w),
        disabled: !h(v),
        handleSelector: h(V),
        noDragClass: n().noDragClass,
        nodeClickDistance: t.nodeClickDistance,
        onNodeMouseDown: n().handleNodeSelection,
        onDrag: (xe, $e, bt, At) => {
          t.onnodedrag?.({ event: xe, targetNode: bt, nodes: At });
        },
        onDragStart: (xe, $e, bt, At) => {
          t.onnodedragstart?.({ event: xe, targetNode: bt, nodes: At });
        },
        onDragStop: (xe, $e, bt, At) => {
          t.onnodedragstop?.({ event: xe, targetNode: bt, nodes: At });
        },
        store: n()
      })), Un(Me, (xe) => G(Z, xe), () => h(Z)), q(_e, Me);
    };
    se(He, (_e) => {
      h(u) || _e(ct);
    });
  }
  q(e, ke), ge();
}
var Mp = /* @__PURE__ */ ne('<div class="svelte-flow__nodes"></div>');
function Ip(e, t) {
  he(t, !0);
  let n = $(t, "store", 15);
  const r = typeof ResizeObserver > "u" ? null : new ResizeObserver((i) => {
    const s = /* @__PURE__ */ new Map();
    i.forEach((a) => {
      const l = a.target.getAttribute("data-id");
      s.set(l, { id: l, nodeElement: a.target, force: !0 });
    }), n().updateNodeInternals(s);
  });
  Ci(() => {
    r?.disconnect();
  });
  var o = Mp();
  go(o, 21, () => n().visible.nodes.values(), (i) => i.id, (i, s) => {
    Cp(i, {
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
var Op = /* @__PURE__ */ Re('<svg class="svelte-flow__edge-wrapper"><g><!></g></svg>');
function Pp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ z(() => t.edge.id), r = /* @__PURE__ */ z(() => t.edge.source), o = /* @__PURE__ */ z(() => t.edge.target), i = /* @__PURE__ */ z(() => t.edge.sourceX), s = /* @__PURE__ */ z(() => t.edge.sourceY), a = /* @__PURE__ */ z(() => t.edge.targetX), l = /* @__PURE__ */ z(() => t.edge.targetY), c = /* @__PURE__ */ z(() => t.edge.sourcePosition), u = /* @__PURE__ */ z(() => t.edge.targetPosition), f = /* @__PURE__ */ z(() => Ve(t.edge.animated, !1)), d = /* @__PURE__ */ z(() => Ve(t.edge.selected, !1)), g = /* @__PURE__ */ z(() => t.edge.label), p = /* @__PURE__ */ z(() => t.edge.labelStyle), b = /* @__PURE__ */ z(() => Ve(t.edge.data, () => ({}), !0)), x = /* @__PURE__ */ z(() => t.edge.style), C = /* @__PURE__ */ z(() => t.edge.interactionWidth), M = /* @__PURE__ */ z(() => Ve(t.edge.type, "default")), I = /* @__PURE__ */ z(() => t.edge.sourceHandle), m = /* @__PURE__ */ z(() => t.edge.targetHandle), D = /* @__PURE__ */ z(() => t.edge.markerStart), L = /* @__PURE__ */ z(() => t.edge.markerEnd), j = /* @__PURE__ */ z(() => t.edge.selectable), V = /* @__PURE__ */ z(() => t.edge.focusable), W = /* @__PURE__ */ z(() => Ve(t.edge.deletable, !0)), H = /* @__PURE__ */ z(() => t.edge.hidden), N = /* @__PURE__ */ z(() => t.edge.zIndex), E = /* @__PURE__ */ z(() => t.edge.class), k = /* @__PURE__ */ z(() => t.edge.ariaLabel);
  Kv(h(n));
  let v = null, w = /* @__PURE__ */ z(() => h(j) ?? t.store.elementsSelectable), y = /* @__PURE__ */ z(() => h(V) ?? t.store.edgesFocusable), O = /* @__PURE__ */ z(() => t.store.edgeTypes[h(M)] ?? Jl), R = /* @__PURE__ */ z(() => h(D) ? `url('#${si(h(D), t.store.flowId)}')` : void 0), T = /* @__PURE__ */ z(() => h(L) ? `url('#${si(h(L), t.store.flowId)}')` : void 0);
  function F(P) {
    const A = t.store.edgeLookup.get(h(n));
    A && (h(w) && t.store.handleEdgeSelection(h(n)), t.onedgeclick?.({ event: P, edge: A }));
  }
  function K(P, A) {
    const B = t.store.edgeLookup.get(h(n));
    B && A({ event: P, edge: B });
  }
  function Y(P) {
    if (!t.store.disableKeyboardA11y && Ol.includes(P.key) && h(w)) {
      const { unselectNodesAndEdges: A, addSelectedEdges: B } = t.store;
      P.key === "Escape" ? (v?.blur(), A({ edges: [t.edge] })) : B([h(n)]);
    }
  }
  var Z = Pe(), S = oe(Z);
  {
    var _ = (P) => {
      var A = Op();
      let B;
      var X = te(A);
      sn(X, () => ({
        class: ["svelte-flow__edge", h(E)],
        "data-id": h(n),
        onclick: F,
        oncontextmenu: t.onedgecontextmenu ? (Q) => {
          K(Q, t.onedgecontextmenu);
        } : void 0,
        onpointerenter: t.onedgepointerenter ? (Q) => {
          K(Q, t.onedgepointerenter);
        } : void 0,
        onpointerleave: t.onedgepointerleave ? (Q) => {
          K(Q, t.onedgepointerleave);
        } : void 0,
        "aria-label": h(k) === null ? void 0 : h(k) ? h(k) : `Edge from ${h(r)} to ${h(o)}`,
        "aria-describedby": h(y) ? `${rc}-${t.store.flowId}` : void 0,
        role: t.edge.ariaRole ?? (h(y) ? "group" : "img"),
        "aria-roledescription": "edge",
        onkeydown: h(y) ? Y : void 0,
        tabindex: h(y) ? 0 : void 0,
        ...t.edge.domAttributes,
        [Ut]: {
          animated: h(f),
          selected: h(d),
          selectable: h(w)
        }
      }));
      var U = te(X);
      Mi(U, () => h(O), (Q, le) => {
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
            return h(p);
          },
          get data() {
            return h(b);
          },
          get style() {
            return h(x);
          },
          get interactionWidth() {
            return h(C);
          },
          get selectable() {
            return h(w);
          },
          get deletable() {
            return h(W);
          },
          get type() {
            return h(M);
          },
          get sourceHandleId() {
            return h(I);
          },
          get targetHandleId() {
            return h(m);
          },
          get markerStart() {
            return h(R);
          },
          get markerEnd() {
            return h(T);
          }
        });
      }), Un(X, (Q) => v = Q, () => v), ie(() => B = at(A, "", B, { "z-index": h(N) })), q(P, A);
    };
    se(S, (P) => {
      h(H) || P(_);
    });
  }
  q(e, Z), ge();
}
Qc();
var Ap = /* @__PURE__ */ Re("<defs></defs>");
function Tp(e, t) {
  he(t, !1);
  const n = Cn();
  Qu();
  var r = Ap();
  go(r, 5, () => n.markers, (o) => o.id, (o, i) => {
    Lp(o, Pn(() => h(i)));
  }), q(e, r), ge();
}
var Dp = /* @__PURE__ */ Re('<polyline class="arrow" fill="none" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4"></polyline>'), zp = /* @__PURE__ */ Re('<polyline class="arrowclosed" stroke-linecap="round" stroke-linejoin="round" points="-5,-4 0,0 -5,4 -5,-4"></polyline>'), Rp = /* @__PURE__ */ Re('<marker class="svelte-flow__arrowhead" viewBox="-10 -10 20 20" refX="0" refY="0"><!></marker>');
function Lp(e, t) {
  he(t, !0);
  let n = $(t, "width", 3, 12.5), r = $(t, "height", 3, 12.5), o = $(t, "markerUnits", 3, "strokeWidth"), i = $(t, "orient", 3, "auto-start-reverse"), s = $(t, "color", 3, "none");
  var a = Rp(), l = te(a);
  {
    var c = (f) => {
      var d = Dp();
      let g;
      ie(() => {
        de(d, "stroke-width", t.strokeWidth), g = at(d, "", g, { stroke: s() });
      }), q(f, d);
    }, u = (f) => {
      var d = Pe(), g = oe(d);
      {
        var p = (b) => {
          var x = zp();
          let C;
          ie(() => {
            de(x, "stroke-width", t.strokeWidth), C = at(x, "", C, { stroke: s(), fill: s() });
          }), q(b, x);
        };
        se(
          g,
          (b) => {
            t.type === ro.ArrowClosed && b(p);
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
var Hp = /* @__PURE__ */ ne('<div class="svelte-flow__edges"><svg class="svelte-flow__marker"><!></svg> <!></div>');
function Vp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15);
  var r = Hp(), o = te(r), i = te(o);
  Tp(i, {});
  var s = J(o, 2);
  go(s, 17, () => n().visible.edges.values(), (a) => a.id, (a, l) => {
    Pp(a, {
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
var Fp = /* @__PURE__ */ ne('<div class="svelte-flow__selection svelte-1vr3gfi"></div>');
function oc(e, t) {
  he(t, !0);
  let n = $(t, "x", 3, 0), r = $(t, "y", 3, 0), o = $(t, "width", 3, 0), i = $(t, "height", 3, 0), s = $(t, "isVisible", 3, !0);
  var a = Pe(), l = oe(a);
  {
    var c = (u) => {
      var f = Fp();
      let d;
      ie((g) => d = at(f, "", d, g), [
        () => ({
          width: typeof o() == "string" ? o() : Ot(o()),
          height: typeof i() == "string" ? i() : Ot(i()),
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
var jp = /* @__PURE__ */ ne("<div><!></div>");
function Bp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ ue(void 0);
  Qe(() => {
    t.store.disableKeyboardA11y || h(n)?.focus({ preventScroll: !0 });
  });
  let r = /* @__PURE__ */ z(() => {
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
      var f = jp();
      f.__contextmenu = o, f.__click = i, f.__keydown = function(...p) {
        (t.store.disableKeyboardA11y ? void 0 : s)?.apply(this, p);
      };
      let d;
      var g = te(f);
      oc(g, { width: "100%", height: "100%", x: 0, y: 0 }), Be(f, (p, b) => tc?.(p, b), () => ({
        disabled: !1,
        store: t.store,
        onDrag: (p, b, x, C) => {
          t.onnodedrag?.({ event: p, targetNode: null, nodes: C });
        },
        onDragStart: (p, b, x, C) => {
          t.onnodedragstart?.({ event: p, targetNode: null, nodes: C });
        },
        onDragStop: (p, b, x, C) => {
          t.onnodedragstop?.({ event: p, targetNode: null, nodes: C });
        }
      })), Un(f, (p) => G(n, p), () => h(n)), ie(
        (p) => {
          qe(f, 1, kn(["svelte-flow__selection-wrapper", t.store.noPanClass]), "svelte-sf2y5e"), de(f, "role", t.store.disableKeyboardA11y ? void 0 : "button"), de(f, "tabindex", t.store.disableKeyboardA11y ? void 0 : -1), d = at(f, "", d, p);
        },
        [
          () => ({
            width: Ot(h(r).width),
            height: Ot(h(r).height),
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
function Kp(e) {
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
function xt(e, t) {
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
      }, { modifier: d, key: g, callback: p, preventDefault: b, enabled: x } = f;
      if (x) {
        if (a.key !== g) continue;
        if (d === null || d === !1) {
          if (c !== 0) continue;
        } else if (d !== void 0 && d?.[0]?.length > 0) {
          const M = Array.isArray(d) ? d : [d];
          let I = !1;
          for (const m of M)
            if ((Array.isArray(m) ? m : [m]).reduce(
              (L, j) => L | Kp(j),
              0
            ) === c) {
              I = !0;
              break;
            }
          if (!I) continue;
        }
        b && a.preventDefault();
        const C = {
          node: e,
          trigger: f,
          originalEvent: a
        };
        e.dispatchEvent(new CustomEvent("shortcut", { detail: C })), p?.(C);
      }
    }
  }
  let s;
  return n && (s = Zo(e, o, i)), {
    update: (a) => {
      const { enabled: l = !0, type: c = "keydown" } = a;
      n && (!l || o !== c) ? s?.() : !n && l && (s = Zo(e, c, i)), n = l, o = c, r = a.trigger;
    },
    destroy: () => {
      s?.();
    }
  };
}
function Yp() {
  const e = /* @__PURE__ */ z(Cn), t = (i) => {
    const s = Gs(i) ? i : h(e).nodeLookup.get(i.id), a = s.parentId ? Qg(s.position, s.measured, s.parentId, h(e).nodeLookup, h(e).nodeOrigin) : s.position, l = {
      ...s,
      position: a,
      width: s.measured?.width ?? s.width,
      height: s.measured?.height ?? s.height
    };
    return Wn(l);
  };
  function n(i, s, a = { replace: !1 }) {
    h(e).nodes = Ze(() => h(e).nodes).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a?.replace && Gs(c) ? c : { ...l, ...c };
      }
      return l;
    });
  }
  function r(i, s, a = { replace: !1 }) {
    h(e).edges = Ze(() => h(e).edges).map((l) => {
      if (l.id === i) {
        const c = typeof s == "function" ? s(l) : s;
        return a.replace && $v(c) ? c : { ...l, ...c };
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
    getNodes: (i) => i === void 0 ? h(e).nodes : $s(h(e).nodeLookup, i),
    getEdge: (i) => h(e).edgeLookup.get(i),
    getEdges: (i) => i === void 0 ? h(e).edges : $s(h(e).edgeLookup, i),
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
    getViewport: () => fa(h(e).viewport),
    setCenter: async (i, s, a) => h(e).setCenter(i, s, a),
    fitView: (i) => h(e).fitView(i),
    fitBounds: async (i, s) => {
      if (!h(e).panZoom)
        return Promise.resolve(!1);
      const a = Vi(i, h(e).width, h(e).height, h(e).minZoom, h(e).maxZoom, s?.padding ?? 0.1);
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
      const l = Rs(i), c = l ? i : t(i);
      return c ? (a || h(e).nodes).filter((u) => {
        const f = h(e).nodeLookup.get(u.id);
        if (!f || !l && u.id === i.id)
          return !1;
        const d = Wn(f), g = vr(d, c);
        return s && g > 0 || g >= d.width * d.height || g >= c.width * c.height;
      }) : [];
    },
    isNodeIntersecting: (i, s, a = !0) => {
      const c = Rs(i) ? i : t(i);
      if (!c)
        return !1;
      const u = vr(c, s);
      return a && u > 0 || u >= s.width * s.height || u >= c.width * c.height;
    },
    deleteElements: async ({ nodes: i = [], edges: s = [] }) => {
      const { nodes: a, edges: l } = await Zg({
        nodesToRemove: i,
        edgesToRemove: s,
        nodes: h(e).nodes,
        edges: h(e).edges,
        onBeforeDelete: h(e).onbeforedelete
      });
      return a && (h(e).nodes = Ze(() => h(e).nodes).filter((c) => !a.some(({ id: u }) => u === c.id))), l && (h(e).edges = Ze(() => h(e).edges).filter((c) => !l.some(({ id: u }) => u === c.id))), (a.length > 0 || l.length > 0) && h(e).ondelete?.({ nodes: a, edges: l }), { deletedNodes: a, deletedEdges: l };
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
    getNodesBounds: (i) => jg(i, {
      nodeLookup: h(e).nodeLookup,
      nodeOrigin: h(e).nodeOrigin
    }),
    getHandleConnections: ({ type: i, id: s, nodeId: a }) => Array.from(h(e).connectionLookup.get(`${a}-${i}-${s ?? null}`)?.values() ?? [])
  };
}
function $s(e, t) {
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
function Zp(e, t) {
  he(t, !0);
  let n = $(t, "store", 15), r = $(t, "selectionKey", 3, "Shift"), o = $(t, "multiSelectionKey", 19, () => so() ? "Meta" : "Control"), i = $(t, "deleteKey", 3, "Backspace"), s = $(t, "panActivationKey", 3, " "), a = $(t, "zoomActivationKey", 19, () => so() ? "Meta" : "Control"), { deleteElements: l } = Yp();
  function c(b) {
    return b !== null && typeof b == "object";
  }
  function u(b) {
    return c(b) ? b.modifier || [] : [];
  }
  function f(b) {
    return b == null ? "" : c(b) ? b.key : b;
  }
  function d(b, x) {
    return (Array.isArray(b) ? b : [b]).map((M) => {
      const I = f(M);
      return {
        key: I,
        modifier: u(M),
        enabled: I !== null,
        callback: x
      };
    });
  }
  function g() {
    n(n().selectionRect = null, !0), n(n().selectionKeyPressed = !1, !0), n(n().multiselectionKeyPressed = !1, !0), n(n().deleteKeyPressed = !1, !0), n(n().panActivationKeyPressed = !1, !0), n(n().zoomActivationKeyPressed = !1, !0);
  }
  function p() {
    const b = n().nodes.filter((C) => C.selected), x = n().edges.filter((C) => C.selected);
    l({ nodes: b, edges: x });
  }
  Gr("blur", je, g), Gr("contextmenu", je, g), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(r(), () => n(n().selectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(o(), () => {
      n(n().multiselectionKeyPressed = !0, !0);
    }),
    type: "keydown"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(o(), () => n(n().multiselectionKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(i(), (b) => {
      !(b.originalEvent.ctrlKey || b.originalEvent.metaKey || b.originalEvent.shiftKey) && !Ll(b.originalEvent) && (n(n().deleteKeyPressed = !0, !0), p());
    }),
    type: "keydown"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(i(), () => n(n().deleteKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(s(), () => n(n().panActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !0, !0)),
    type: "keydown"
  })), Be(je, (b, x) => xt?.(b, x), () => ({
    trigger: d(a(), () => n(n().zoomActivationKeyPressed = !1, !0)),
    type: "keyup"
  })), ge();
}
var Wp = /* @__PURE__ */ Re('<path fill="none" class="svelte-flow__connection-path"></path>'), Xp = /* @__PURE__ */ Re('<svg class="svelte-flow__connectionline"><g><!></g></svg>');
function Gp(e, t) {
  he(t, !0);
  let n = /* @__PURE__ */ z(() => {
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
        const [a] = Vl(s);
        return a;
      }
      case Qt.Straight: {
        const [a] = jl(s);
        return a;
      }
      case Qt.Step:
      case Qt.SmoothStep: {
        const [a] = Fi({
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
      var a = Xp(), l = te(a), c = te(l);
      {
        var u = (d) => {
          var g = Pe(), p = oe(g);
          Mi(p, () => t.LineComponent, (b, x) => {
            x(b, {});
          }), q(d, g);
        }, f = (d) => {
          var g = Wp();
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
          de(a, "width", t.store.width), de(a, "height", t.store.height), at(a, t.containerStyle), qe(l, 0, d);
        },
        [
          () => kn([
            "svelte-flow__connection",
            Vg(t.store.connection.isValid)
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
var qp = /* @__PURE__ */ ne("<div><!></div>");
function ic(e, t) {
  he(t, !0);
  let n = $(t, "position", 3, "top-right"), r = /* @__PURE__ */ Nn(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "position",
    "style",
    "class",
    "children"
  ]), o = /* @__PURE__ */ z(() => `${n()}`.split("-"));
  var i = qp();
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
var Up = /* @__PURE__ */ ne('<a href="https://svelteflow.dev" target="_blank" rel="noopener noreferrer" aria-label="Svelte Flow attribution">Svelte Flow</a>');
function Qp(e, t) {
  he(t, !0);
  let n = $(t, "position", 3, "bottom-right");
  var r = Pe(), o = oe(r);
  {
    var i = (s) => {
      ic(s, {
        get position() {
          return n();
        },
        class: "svelte-flow__attribution",
        "data-message": "Feel free to remove the attribution or check out how you could support us: https://svelteflow.dev/support-us",
        children: (a, l) => {
          var c = Up();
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
var Jp = /* @__PURE__ */ ne("<div><!></div>");
function $p(e, t) {
  he(t, !0);
  let n = $(t, "domNode", 15), r = $(t, "clientWidth", 15), o = $(t, "clientHeight", 15), i = /* @__PURE__ */ z(() => t.rest.class), s = /* @__PURE__ */ z(() => Eu(t.rest, [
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
  var l = Jp();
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
        width: Ot(t.width),
        height: Ot(t.height)
      })
    ],
    void 0,
    void 0,
    "svelte-mkap6j"
  );
  var c = te(l);
  it(c, () => t.children ?? Gn), Un(l, (u) => n(u), () => n()), hs(l, "clientHeight", o), hs(l, "clientWidth", r), q(e, l), ge();
}
var em = /* @__PURE__ */ ne('<div class="svelte-flow__viewport-back svelte-flow__container"></div> <!> <div class="svelte-flow__edge-labels svelte-flow__container"></div> <!> <!> <!> <div class="svelte-flow__viewport-front svelte-flow__container"></div>', 1), tm = /* @__PURE__ */ ne("<!> <!>", 1), nm = /* @__PURE__ */ ne("<!> <!> <!> <!> <!>", 1);
function rm(e, t) {
  he(t, !0);
  let n = $(t, "paneClickDistance", 3, 1), r = $(t, "nodeClickDistance", 3, 1), o = $(t, "panOnScrollMode", 19, () => Ln.Free), i = $(t, "preventScrolling", 3, !0), s = $(t, "zoomOnScroll", 3, !0), a = $(t, "zoomOnDoubleClick", 3, !0), l = $(t, "zoomOnPinch", 3, !0), c = $(t, "panOnScroll", 3, !1), u = $(t, "panOnScrollSpeed", 3, 0.5), f = $(t, "panOnDrag", 3, !0), d = $(t, "selectionOnDrag", 3, !1), g = $(t, "connectionLineType", 19, () => Qt.Bezier), p = $(t, "nodes", 31, () => Nt([])), b = $(t, "edges", 31, () => Nt([])), x = $(t, "viewport", 15, void 0), C = /* @__PURE__ */ Nn(t, [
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
  ]), M = gp({
    props: C,
    width: t.width,
    height: t.height,
    get nodes() {
      return p();
    },
    set nodes(m) {
      p(m);
    },
    get edges() {
      return b();
    },
    set edges(m) {
      b(m);
    },
    get viewport() {
      return x();
    },
    set viewport(m) {
      x(m);
    }
  });
  const I = hi(ai);
  I && I.setStore && I.setStore(M), ha(ai, {
    provider: !1,
    getStore() {
      return M;
    }
  }), Qe(() => {
    const m = { nodes: M.selectedNodes, edges: M.selectedEdges };
    Ze(() => t.onselectionchange)?.(m);
    for (const D of M.selectionChangeHandlers.values())
      D(m);
  }), Ci(() => {
    M.reset();
  }), $p(e, {
    get colorMode() {
      return M.colorMode;
    },
    get width() {
      return t.width;
    },
    get height() {
      return t.height;
    },
    get rest() {
      return C;
    },
    get domNode() {
      return M.domNode;
    },
    set domNode(m) {
      M.domNode = m;
    },
    get clientWidth() {
      return M.width;
    },
    set clientWidth(m) {
      M.width = m;
    },
    get clientHeight() {
      return M.height;
    },
    set clientHeight(m) {
      M.height = m;
    },
    children: (m, D) => {
      var L = nm(), j = oe(L);
      Zp(j, {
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
          return M;
        },
        set store(E) {
          M = E;
        }
      });
      var V = J(j, 2);
      mp(V, {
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
          return M;
        },
        set store(E) {
          M = E;
        },
        children: (E, k) => {
          _p(E, {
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
              return M;
            },
            set store(v) {
              M = v;
            },
            children: (v, w) => {
              var y = tm(), O = oe(y);
              bp(O, {
                get store() {
                  return M;
                },
                set store(T) {
                  M = T;
                },
                children: (T, F) => {
                  var K = em(), Y = J(oe(K), 2);
                  Vp(Y, {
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
                      return M;
                    },
                    set store(P) {
                      M = P;
                    }
                  });
                  var Z = J(Y, 4);
                  Gp(Z, {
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
                      return M;
                    },
                    set store(P) {
                      M = P;
                    }
                  });
                  var S = J(Z, 2);
                  Ip(S, {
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
                      return M;
                    },
                    set store(P) {
                      M = P;
                    }
                  });
                  var _ = J(S, 2);
                  Bp(_, {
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
                      return M;
                    },
                    set store(P) {
                      M = P;
                    }
                  }), q(T, K);
                },
                $$slots: { default: !0 }
              });
              var R = J(O, 2);
              {
                let T = /* @__PURE__ */ z(() => !!(M.selectionRect && M.selectionRectMode === "user")), F = /* @__PURE__ */ z(() => M.selectionRect?.width), K = /* @__PURE__ */ z(() => M.selectionRect?.height), Y = /* @__PURE__ */ z(() => M.selectionRect?.x), Z = /* @__PURE__ */ z(() => M.selectionRect?.y);
                oc(R, {
                  get isVisible() {
                    return h(T);
                  },
                  get width() {
                    return h(F);
                  },
                  get height() {
                    return h(K);
                  },
                  get x() {
                    return h(Y);
                  },
                  get y() {
                    return h(Z);
                  }
                });
              }
              q(v, y);
            },
            $$slots: { default: !0 }
          });
        },
        $$slots: { default: !0 }
      });
      var W = J(V, 2);
      Qp(W, {
        get proOptions() {
          return t.proOptions;
        },
        get position() {
          return t.attributionPosition;
        }
      });
      var H = J(W, 2);
      kp(H, {
        get store() {
          return M;
        }
      });
      var N = J(H, 2);
      it(N, () => t.children ?? Gn), q(m, L);
    },
    $$slots: { default: !0 }
  }), ge();
}
var om = /* @__PURE__ */ ne("<button><!></button>");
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
  var r = om();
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
var im = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"></path></svg>');
function sm(e) {
  var t = im();
  q(e, t);
}
var am = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 5"><path d="M0 0h32v4.2H0z"></path></svg>');
function lm(e) {
  var t = am();
  q(e, t);
}
var cm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 30"><path d="M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"></path></svg>');
function um(e) {
  var t = cm();
  q(e, t);
}
var dm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"></path></svg>');
function fm(e) {
  var t = dm();
  q(e, t);
}
var hm = /* @__PURE__ */ Re('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 32"><path d="M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"></path></svg>');
function gm(e) {
  var t = hm();
  q(e, t);
}
var vm = /* @__PURE__ */ ne("<!> <!>", 1), pm = /* @__PURE__ */ ne("<!> <!> <!> <!> <!> <!>", 1);
function mm(e, t) {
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
  ]), l = /* @__PURE__ */ z(Cn);
  const c = {
    bgColor: t.buttonBgColor,
    bgColorHover: t.buttonBgColorHover,
    color: t.buttonColor,
    colorHover: t.buttonColorHover,
    borderColor: t.buttonBorderColor
  };
  let u = /* @__PURE__ */ z(() => h(l).nodesDraggable || h(l).nodesConnectable || h(l).elementsSelectable), f = /* @__PURE__ */ z(() => h(l).viewport.zoom <= h(l).minZoom), d = /* @__PURE__ */ z(() => h(l).viewport.zoom >= h(l).maxZoom), g = /* @__PURE__ */ z(() => h(l).ariaLabelConfig), p = /* @__PURE__ */ z(() => r() === "horizontal" ? "horizontal" : "vertical");
  const b = () => {
    h(l).zoomIn();
  }, x = () => {
    h(l).zoomOut();
  }, C = () => {
    h(l).fitView(t.fitViewOptions);
  }, M = () => {
    let I = !h(u);
    h(l).nodesDraggable = I, h(l).nodesConnectable = I, h(l).elementsSelectable = I;
  };
  {
    let I = /* @__PURE__ */ z(() => [
      "svelte-flow__controls",
      h(p),
      t.class
    ]);
    ic(e, Pn(
      {
        get class() {
          return h(I);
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
        children: (m, D) => {
          var L = pm(), j = oe(L);
          {
            var V = (T) => {
              var F = Pe(), K = oe(F);
              it(K, () => t.before), q(T, F);
            };
            se(j, (T) => {
              t.before && T(V);
            });
          }
          var W = J(j, 2);
          {
            var H = (T) => {
              var F = vm(), K = oe(F);
              Hr(K, Pn(
                {
                  onclick: b,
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
                  children: (Z, S) => {
                    sm(Z);
                  },
                  $$slots: { default: !0 }
                }
              ));
              var Y = J(K, 2);
              Hr(Y, Pn(
                {
                  onclick: x,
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
                  children: (Z, S) => {
                    lm(Z);
                  },
                  $$slots: { default: !0 }
                }
              )), q(T, F);
            };
            se(W, (T) => {
              o() && T(H);
            });
          }
          var N = J(W, 2);
          {
            var E = (T) => {
              Hr(T, Pn(
                {
                  class: "svelte-flow__controls-fitview",
                  onclick: C,
                  get title() {
                    return h(g)["controls.fitView.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.fitView.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (F, K) => {
                    um(F);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            se(N, (T) => {
              i() && T(E);
            });
          }
          var k = J(N, 2);
          {
            var v = (T) => {
              Hr(T, Pn(
                {
                  class: "svelte-flow__controls-interactive",
                  onclick: M,
                  get title() {
                    return h(g)["controls.interactive.ariaLabel"];
                  },
                  get "aria-label"() {
                    return h(g)["controls.interactive.ariaLabel"];
                  }
                },
                () => c,
                {
                  children: (F, K) => {
                    var Y = Pe(), Z = oe(Y);
                    {
                      var S = (P) => {
                        gm(P);
                      }, _ = (P) => {
                        fm(P);
                      };
                      se(Z, (P) => {
                        h(u) ? P(S) : P(_, !1);
                      });
                    }
                    q(F, Y);
                  },
                  $$slots: { default: !0 }
                }
              ));
            };
            se(k, (T) => {
              s() && T(v);
            });
          }
          var w = J(k, 2);
          {
            var y = (T) => {
              var F = Pe(), K = oe(F);
              it(K, () => t.children), q(T, F);
            };
            se(w, (T) => {
              t.children && T(y);
            });
          }
          var O = J(w, 2);
          {
            var R = (T) => {
              var F = Pe(), K = oe(F);
              it(K, () => t.after), q(T, F);
            };
            se(O, (T) => {
              t.after && T(R);
            });
          }
          q(m, L);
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
var ym = /* @__PURE__ */ Re("<circle></circle>");
function _m(e, t) {
  var n = ym();
  ie(() => {
    de(n, "cx", t.radius), de(n, "cy", t.radius), de(n, "r", t.radius), qe(n, 0, kn(["svelte-flow__background-pattern", "dots", t.class]));
  }), q(e, n);
}
var wm = /* @__PURE__ */ Re("<path></path>");
function bm(e, t) {
  he(t, !0);
  var n = wm();
  ie(() => {
    de(n, "stroke-width", t.lineWidth), de(n, "d", `M${t.dimensions[0] / 2} 0 V${t.dimensions[1]} M0 ${t.dimensions[1] / 2} H${t.dimensions[0]}`), qe(n, 0, kn([
      "svelte-flow__background-pattern",
      t.variant,
      t.class
    ]));
  }), q(e, n), ge();
}
const xm = {
  [tn.Dots]: 1,
  [tn.Lines]: 1,
  [tn.Cross]: 6
};
var Em = /* @__PURE__ */ Re('<svg data-testid="svelte-flow__background"><pattern patternUnits="userSpaceOnUse"><!></pattern><rect x="0" y="0" width="100%" height="100%"></rect></svg>');
function km(e, t) {
  he(t, !0);
  let n = $(t, "variant", 19, () => tn.Dots), r = $(t, "gap", 3, 20), o = $(t, "lineWidth", 3, 1), i = /* @__PURE__ */ z(Cn), s = /* @__PURE__ */ z(() => n() === tn.Dots), a = /* @__PURE__ */ z(() => n() === tn.Cross), l = /* @__PURE__ */ z(() => Array.isArray(r()) ? r() : [r(), r()]), c = /* @__PURE__ */ z(() => `background-pattern-${h(i).flowId}-${t.id ?? ""}`), u = /* @__PURE__ */ z(() => [
    h(l)[0] * h(i).viewport.zoom || 1,
    h(l)[1] * h(i).viewport.zoom || 1
  ]), f = /* @__PURE__ */ z(() => (t.size ?? xm[n()]) * h(i).viewport.zoom), d = /* @__PURE__ */ z(() => h(a) ? [h(f), h(f)] : h(u)), g = /* @__PURE__ */ z(() => h(s) ? [h(f) / 2, h(f) / 2] : [
    h(d)[0] / 2,
    h(d)[1] / 2
  ]);
  var p = Em();
  let b;
  var x = te(p), C = te(x);
  {
    var M = (D) => {
      {
        let L = /* @__PURE__ */ z(() => h(f) / 2);
        _m(D, {
          get radius() {
            return h(L);
          },
          get class() {
            return t.patternClass;
          }
        });
      }
    }, I = (D) => {
      bm(D, {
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
    se(C, (D) => {
      h(s) ? D(M) : D(I, !1);
    });
  }
  var m = J(x);
  ie(() => {
    qe(p, 0, kn([
      "svelte-flow__background",
      "svelte-flow__container",
      t.class
    ])), b = at(p, "", b, {
      "--xy-background-color-props": t.bgColor,
      "--xy-background-pattern-color-props": t.patternColor
    }), de(x, "id", h(c)), de(x, "x", h(i).viewport.x % h(u)[0]), de(x, "y", h(i).viewport.y % h(u)[1]), de(x, "width", h(u)[0]), de(x, "height", h(u)[1]), de(x, "patternTransform", `translate(-${h(g)[0]},-${h(g)[1]})`), de(m, "fill", `url(#${h(c)})`);
  }), q(e, p), ge();
}
var Nm = /* @__PURE__ */ ne('<div class="source-node svelte-coe1m"><div class="node-label svelte-coe1m"> </div> <div class="node-footer svelte-coe1m"> </div> <!></div>');
function Sm(e, t) {
  he(t, !0);
  var n = Nm(), r = te(n), o = te(r), i = J(r, 2), s = te(i), a = J(i, 2);
  xn(a, {
    type: "source",
    get position() {
      return ae.Right;
    }
  }), ie(() => {
    de(n, "title", t.data.docstring ?? ""), ce(o, t.data.label), ce(s, t.data.typeLabel ?? t.data.nodeType);
  }), q(e, n), ge();
}
var Cm = /* @__PURE__ */ ne('<div class="flow-node svelte-35c813"><!> <div class="node-label svelte-35c813"> </div> <div class="node-footer svelte-35c813"> </div> <!></div>');
function Mm(e, t) {
  he(t, !0);
  var n = Cm(), r = te(n);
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
var we = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), yt = we((e, t) => {
  var n = Object.defineProperty, r = (k, v, w) => v in k ? n(k, v, { enumerable: !0, configurable: !0, writable: !0, value: w }) : k[v] = w, o = (k, v) => () => (v || k((v = { exports: {} }).exports, v), v.exports), i = (k, v, w) => r(k, typeof v != "symbol" ? v + "" : v, w), s = o((k, v) => {
    var w = "\0", y = "\0", O = "", R = class {
      constructor(S) {
        i(this, "_isDirected", !0), i(this, "_isMultigraph", !1), i(this, "_isCompound", !1), i(this, "_label"), i(this, "_defaultNodeLabelFn", () => {
        }), i(this, "_defaultEdgeLabelFn", () => {
        }), i(this, "_nodes", {}), i(this, "_in", {}), i(this, "_preds", {}), i(this, "_out", {}), i(this, "_sucs", {}), i(this, "_edgeObjs", {}), i(this, "_edgeLabels", {}), i(this, "_nodeCount", 0), i(this, "_edgeCount", 0), i(this, "_parent"), i(this, "_children"), S && (this._isDirected = Object.hasOwn(S, "directed") ? S.directed : !0, this._isMultigraph = Object.hasOwn(S, "multigraph") ? S.multigraph : !1, this._isCompound = Object.hasOwn(S, "compound") ? S.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[y] = {});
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
      setGraph(S) {
        return this._label = S, this;
      }
      graph() {
        return this._label;
      }
      setDefaultNodeLabel(S) {
        return this._defaultNodeLabelFn = S, typeof S != "function" && (this._defaultNodeLabelFn = () => S), this;
      }
      nodeCount() {
        return this._nodeCount;
      }
      nodes() {
        return Object.keys(this._nodes);
      }
      sources() {
        var S = this;
        return this.nodes().filter((_) => Object.keys(S._in[_]).length === 0);
      }
      sinks() {
        var S = this;
        return this.nodes().filter((_) => Object.keys(S._out[_]).length === 0);
      }
      setNodes(S, _) {
        var P = arguments, A = this;
        return S.forEach(function(B) {
          P.length > 1 ? A.setNode(B, _) : A.setNode(B);
        }), this;
      }
      setNode(S, _) {
        return Object.hasOwn(this._nodes, S) ? (arguments.length > 1 && (this._nodes[S] = _), this) : (this._nodes[S] = arguments.length > 1 ? _ : this._defaultNodeLabelFn(S), this._isCompound && (this._parent[S] = y, this._children[S] = {}, this._children[y][S] = !0), this._in[S] = {}, this._preds[S] = {}, this._out[S] = {}, this._sucs[S] = {}, ++this._nodeCount, this);
      }
      node(S) {
        return this._nodes[S];
      }
      hasNode(S) {
        return Object.hasOwn(this._nodes, S);
      }
      removeNode(S) {
        var _ = this;
        if (Object.hasOwn(this._nodes, S)) {
          var P = (A) => _.removeEdge(_._edgeObjs[A]);
          delete this._nodes[S], this._isCompound && (this._removeFromParentsChildList(S), delete this._parent[S], this.children(S).forEach(function(A) {
            _.setParent(A);
          }), delete this._children[S]), Object.keys(this._in[S]).forEach(P), delete this._in[S], delete this._preds[S], Object.keys(this._out[S]).forEach(P), delete this._out[S], delete this._sucs[S], --this._nodeCount;
        }
        return this;
      }
      setParent(S, _) {
        if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
        if (_ === void 0) _ = y;
        else {
          _ += "";
          for (var P = _; P !== void 0; P = this.parent(P)) if (P === S) throw new Error("Setting " + _ + " as parent of " + S + " would create a cycle");
          this.setNode(_);
        }
        return this.setNode(S), this._removeFromParentsChildList(S), this._parent[S] = _, this._children[_][S] = !0, this;
      }
      _removeFromParentsChildList(S) {
        delete this._children[this._parent[S]][S];
      }
      parent(S) {
        if (this._isCompound) {
          var _ = this._parent[S];
          if (_ !== y) return _;
        }
      }
      children(S = y) {
        if (this._isCompound) {
          var _ = this._children[S];
          if (_) return Object.keys(_);
        } else {
          if (S === y) return this.nodes();
          if (this.hasNode(S)) return [];
        }
      }
      predecessors(S) {
        var _ = this._preds[S];
        if (_) return Object.keys(_);
      }
      successors(S) {
        var _ = this._sucs[S];
        if (_) return Object.keys(_);
      }
      neighbors(S) {
        var _ = this.predecessors(S);
        if (_) {
          let A = new Set(_);
          for (var P of this.successors(S)) A.add(P);
          return Array.from(A.values());
        }
      }
      isLeaf(S) {
        var _;
        return this.isDirected() ? _ = this.successors(S) : _ = this.neighbors(S), _.length === 0;
      }
      filterNodes(S) {
        var _ = new this.constructor({ directed: this._isDirected, multigraph: this._isMultigraph, compound: this._isCompound });
        _.setGraph(this.graph());
        var P = this;
        Object.entries(this._nodes).forEach(function([X, U]) {
          S(X) && _.setNode(X, U);
        }), Object.values(this._edgeObjs).forEach(function(X) {
          _.hasNode(X.v) && _.hasNode(X.w) && _.setEdge(X, P.edge(X));
        });
        var A = {};
        function B(X) {
          var U = P.parent(X);
          return U === void 0 || _.hasNode(U) ? (A[X] = U, U) : U in A ? A[U] : B(U);
        }
        return this._isCompound && _.nodes().forEach((X) => _.setParent(X, B(X))), _;
      }
      setDefaultEdgeLabel(S) {
        return this._defaultEdgeLabelFn = S, typeof S != "function" && (this._defaultEdgeLabelFn = () => S), this;
      }
      edgeCount() {
        return this._edgeCount;
      }
      edges() {
        return Object.values(this._edgeObjs);
      }
      setPath(S, _) {
        var P = this, A = arguments;
        return S.reduce(function(B, X) {
          return A.length > 1 ? P.setEdge(B, X, _) : P.setEdge(B, X), X;
        }), this;
      }
      setEdge() {
        var S, _, P, A, B = !1, X = arguments[0];
        typeof X == "object" && X !== null && "v" in X ? (S = X.v, _ = X.w, P = X.name, arguments.length === 2 && (A = arguments[1], B = !0)) : (S = X, _ = arguments[1], P = arguments[3], arguments.length > 2 && (A = arguments[2], B = !0)), S = "" + S, _ = "" + _, P !== void 0 && (P = "" + P);
        var U = K(this._isDirected, S, _, P);
        if (Object.hasOwn(this._edgeLabels, U)) return B && (this._edgeLabels[U] = A), this;
        if (P !== void 0 && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
        this.setNode(S), this.setNode(_), this._edgeLabels[U] = B ? A : this._defaultEdgeLabelFn(S, _, P);
        var Q = Y(this._isDirected, S, _, P);
        return S = Q.v, _ = Q.w, Object.freeze(Q), this._edgeObjs[U] = Q, T(this._preds[_], S), T(this._sucs[S], _), this._in[_][U] = Q, this._out[S][U] = Q, this._edgeCount++, this;
      }
      edge(S, _, P) {
        var A = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : K(this._isDirected, S, _, P);
        return this._edgeLabels[A];
      }
      edgeAsObj() {
        let S = this.edge(...arguments);
        return typeof S != "object" ? { label: S } : S;
      }
      hasEdge(S, _, P) {
        var A = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : K(this._isDirected, S, _, P);
        return Object.hasOwn(this._edgeLabels, A);
      }
      removeEdge(S, _, P) {
        var A = arguments.length === 1 ? Z(this._isDirected, arguments[0]) : K(this._isDirected, S, _, P), B = this._edgeObjs[A];
        return B && (S = B.v, _ = B.w, delete this._edgeLabels[A], delete this._edgeObjs[A], F(this._preds[_], S), F(this._sucs[S], _), delete this._in[_][A], delete this._out[S][A], this._edgeCount--), this;
      }
      inEdges(S, _) {
        return this.isDirected() ? this.filterEdges(this._in[S], S, _) : this.nodeEdges(S, _);
      }
      outEdges(S, _) {
        return this.isDirected() ? this.filterEdges(this._out[S], S, _) : this.nodeEdges(S, _);
      }
      nodeEdges(S, _) {
        if (S in this._nodes) return this.filterEdges({ ...this._in[S], ...this._out[S] }, S, _);
      }
      filterEdges(S, _, P) {
        if (S) {
          var A = Object.values(S);
          return P ? A.filter(function(B) {
            return B.v === _ && B.w === P || B.v === P && B.w === _;
          }) : A;
        }
      }
    };
    function T(S, _) {
      S[_] ? S[_]++ : S[_] = 1;
    }
    function F(S, _) {
      --S[_] || delete S[_];
    }
    function K(S, _, P, A) {
      var B = "" + _, X = "" + P;
      if (!S && B > X) {
        var U = B;
        B = X, X = U;
      }
      return B + O + X + O + (A === void 0 ? w : A);
    }
    function Y(S, _, P, A) {
      var B = "" + _, X = "" + P;
      if (!S && B > X) {
        var U = B;
        B = X, X = U;
      }
      var Q = { v: B, w: X };
      return A && (Q.name = A), Q;
    }
    function Z(S, _) {
      return K(S, _.v, _.w, _.name);
    }
    v.exports = R;
  }), a = o((k, v) => {
    v.exports = "3.0.2";
  }), l = o((k, v) => {
    v.exports = { Graph: s(), version: a() };
  }), c = o((k, v) => {
    var w = s();
    v.exports = { write: y, read: T };
    function y(F) {
      var K = { options: { directed: F.isDirected(), multigraph: F.isMultigraph(), compound: F.isCompound() }, nodes: O(F), edges: R(F) };
      return F.graph() !== void 0 && (K.value = structuredClone(F.graph())), K;
    }
    function O(F) {
      return F.nodes().map(function(K) {
        var Y = F.node(K), Z = F.parent(K), S = { v: K };
        return Y !== void 0 && (S.value = Y), Z !== void 0 && (S.parent = Z), S;
      });
    }
    function R(F) {
      return F.edges().map(function(K) {
        var Y = F.edge(K), Z = { v: K.v, w: K.w };
        return K.name !== void 0 && (Z.name = K.name), Y !== void 0 && (Z.value = Y), Z;
      });
    }
    function T(F) {
      var K = new w(F.options).setGraph(F.value);
      return F.nodes.forEach(function(Y) {
        K.setNode(Y.v, Y.value), Y.parent && K.setParent(Y.v, Y.parent);
      }), F.edges.forEach(function(Y) {
        K.setEdge({ v: Y.v, w: Y.w, name: Y.name }, Y.value);
      }), K;
    }
  }), u = o((k, v) => {
    v.exports = y;
    var w = () => 1;
    function y(R, T, F, K) {
      return O(R, String(T), F || w, K || function(Y) {
        return R.outEdges(Y);
      });
    }
    function O(R, T, F, K) {
      var Y = {}, Z = !0, S = 0, _ = R.nodes(), P = function(U) {
        var Q = F(U);
        Y[U.v].distance + Q < Y[U.w].distance && (Y[U.w] = { distance: Y[U.v].distance + Q, predecessor: U.v }, Z = !0);
      }, A = function() {
        _.forEach(function(U) {
          K(U).forEach(function(Q) {
            var le = Q.v === U ? Q.v : Q.w, ye = le === Q.v ? Q.w : Q.v;
            P({ v: le, w: ye });
          });
        });
      };
      _.forEach(function(U) {
        var Q = U === T ? 0 : Number.POSITIVE_INFINITY;
        Y[U] = { distance: Q };
      });
      for (var B = _.length, X = 1; X < B && (Z = !1, S++, A(), !!Z); X++) ;
      if (S === B - 1 && (Z = !1, A(), Z)) throw new Error("The graph contains a negative weight cycle");
      return Y;
    }
  }), f = o((k, v) => {
    v.exports = w;
    function w(y) {
      var O = {}, R = [], T;
      function F(K) {
        Object.hasOwn(O, K) || (O[K] = !0, T.push(K), y.successors(K).forEach(F), y.predecessors(K).forEach(F));
      }
      return y.nodes().forEach(function(K) {
        T = [], F(K), T.length && R.push(T);
      }), R;
    }
  }), d = o((k, v) => {
    var w = class {
      constructor() {
        i(this, "_arr", []), i(this, "_keyIndices", {});
      }
      size() {
        return this._arr.length;
      }
      keys() {
        return this._arr.map(function(y) {
          return y.key;
        });
      }
      has(y) {
        return Object.hasOwn(this._keyIndices, y);
      }
      priority(y) {
        var O = this._keyIndices[y];
        if (O !== void 0) return this._arr[O].priority;
      }
      min() {
        if (this.size() === 0) throw new Error("Queue underflow");
        return this._arr[0].key;
      }
      add(y, O) {
        var R = this._keyIndices;
        if (y = String(y), !Object.hasOwn(R, y)) {
          var T = this._arr, F = T.length;
          return R[y] = F, T.push({ key: y, priority: O }), this._decrease(F), !0;
        }
        return !1;
      }
      removeMin() {
        this._swap(0, this._arr.length - 1);
        var y = this._arr.pop();
        return delete this._keyIndices[y.key], this._heapify(0), y.key;
      }
      decrease(y, O) {
        var R = this._keyIndices[y];
        if (O > this._arr[R].priority) throw new Error("New priority is greater than current priority. Key: " + y + " Old: " + this._arr[R].priority + " New: " + O);
        this._arr[R].priority = O, this._decrease(R);
      }
      _heapify(y) {
        var O = this._arr, R = 2 * y, T = R + 1, F = y;
        R < O.length && (F = O[R].priority < O[F].priority ? R : F, T < O.length && (F = O[T].priority < O[F].priority ? T : F), F !== y && (this._swap(y, F), this._heapify(F)));
      }
      _decrease(y) {
        for (var O = this._arr, R = O[y].priority, T; y !== 0 && (T = y >> 1, !(O[T].priority < R)); ) this._swap(y, T), y = T;
      }
      _swap(y, O) {
        var R = this._arr, T = this._keyIndices, F = R[y], K = R[O];
        R[y] = K, R[O] = F, T[K.key] = y, T[F.key] = O;
      }
    };
    v.exports = w;
  }), g = o((k, v) => {
    var w = d();
    v.exports = O;
    var y = () => 1;
    function O(T, F, K, Y) {
      var Z = function(S) {
        return T.outEdges(S);
      };
      return R(T, String(F), K || y, Y || Z);
    }
    function R(T, F, K, Y) {
      var Z = {}, S = new w(), _, P, A = function(B) {
        var X = B.v !== _ ? B.v : B.w, U = Z[X], Q = K(B), le = P.distance + Q;
        if (Q < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + B + " Weight: " + Q);
        le < U.distance && (U.distance = le, U.predecessor = _, S.decrease(X, le));
      };
      for (T.nodes().forEach(function(B) {
        var X = B === F ? 0 : Number.POSITIVE_INFINITY;
        Z[B] = { distance: X }, S.add(B, X);
      }); S.size() > 0 && (_ = S.removeMin(), P = Z[_], P.distance !== Number.POSITIVE_INFINITY); ) Y(_).forEach(A);
      return Z;
    }
  }), p = o((k, v) => {
    var w = g();
    v.exports = y;
    function y(O, R, T) {
      return O.nodes().reduce(function(F, K) {
        return F[K] = w(O, K, R, T), F;
      }, {});
    }
  }), b = o((k, v) => {
    v.exports = w;
    function w(O, R, T) {
      if (O[R].predecessor !== void 0) throw new Error("Invalid source vertex");
      if (O[T].predecessor === void 0 && T !== R) throw new Error("Invalid destination vertex");
      return { weight: O[T].distance, path: y(O, R, T) };
    }
    function y(O, R, T) {
      for (var F = [], K = T; K !== R; ) F.push(K), K = O[K].predecessor;
      return F.push(R), F.reverse();
    }
  }), x = o((k, v) => {
    v.exports = w;
    function w(y) {
      var O = 0, R = [], T = {}, F = [];
      function K(Y) {
        var Z = T[Y] = { onStack: !0, lowlink: O, index: O++ };
        if (R.push(Y), y.successors(Y).forEach(function(P) {
          Object.hasOwn(T, P) ? T[P].onStack && (Z.lowlink = Math.min(Z.lowlink, T[P].index)) : (K(P), Z.lowlink = Math.min(Z.lowlink, T[P].lowlink));
        }), Z.lowlink === Z.index) {
          var S = [], _;
          do
            _ = R.pop(), T[_].onStack = !1, S.push(_);
          while (Y !== _);
          F.push(S);
        }
      }
      return y.nodes().forEach(function(Y) {
        Object.hasOwn(T, Y) || K(Y);
      }), F;
    }
  }), C = o((k, v) => {
    var w = x();
    v.exports = y;
    function y(O) {
      return w(O).filter(function(R) {
        return R.length > 1 || R.length === 1 && O.hasEdge(R[0], R[0]);
      });
    }
  }), M = o((k, v) => {
    v.exports = y;
    var w = () => 1;
    function y(R, T, F) {
      return O(R, T || w, F || function(K) {
        return R.outEdges(K);
      });
    }
    function O(R, T, F) {
      var K = {}, Y = R.nodes();
      return Y.forEach(function(Z) {
        K[Z] = {}, K[Z][Z] = { distance: 0 }, Y.forEach(function(S) {
          Z !== S && (K[Z][S] = { distance: Number.POSITIVE_INFINITY });
        }), F(Z).forEach(function(S) {
          var _ = S.v === Z ? S.w : S.v, P = T(S);
          K[Z][_] = { distance: P, predecessor: Z };
        });
      }), Y.forEach(function(Z) {
        var S = K[Z];
        Y.forEach(function(_) {
          var P = K[_];
          Y.forEach(function(A) {
            var B = P[Z], X = S[A], U = P[A], Q = B.distance + X.distance;
            Q < U.distance && (U.distance = Q, U.predecessor = X.predecessor);
          });
        });
      }), K;
    }
  }), I = o((k, v) => {
    function w(O) {
      var R = {}, T = {}, F = [];
      function K(Y) {
        if (Object.hasOwn(T, Y)) throw new y();
        Object.hasOwn(R, Y) || (T[Y] = !0, R[Y] = !0, O.predecessors(Y).forEach(K), delete T[Y], F.push(Y));
      }
      if (O.sinks().forEach(K), Object.keys(R).length !== O.nodeCount()) throw new y();
      return F;
    }
    var y = class extends Error {
      constructor() {
        super(...arguments);
      }
    };
    v.exports = w, w.CycleException = y;
  }), m = o((k, v) => {
    var w = I();
    v.exports = y;
    function y(O) {
      try {
        w(O);
      } catch (R) {
        if (R instanceof w.CycleException) return !1;
        throw R;
      }
      return !0;
    }
  }), D = o((k, v) => {
    v.exports = w;
    function w(O, R, T, F, K) {
      Array.isArray(R) || (R = [R]);
      var Y = (O.isDirected() ? O.successors : O.neighbors).bind(O), Z = {};
      return R.forEach(function(S) {
        if (!O.hasNode(S)) throw new Error("Graph does not have node: " + S);
        K = y(O, S, T === "post", Z, Y, F, K);
      }), K;
    }
    function y(O, R, T, F, K, Y, Z) {
      return Object.hasOwn(F, R) || (F[R] = !0, T || (Z = Y(Z, R)), K(R).forEach(function(S) {
        Z = y(O, S, T, F, K, Y, Z);
      }), T && (Z = Y(Z, R))), Z;
    }
  }), L = o((k, v) => {
    var w = D();
    v.exports = y;
    function y(O, R, T) {
      return w(O, R, T, function(F, K) {
        return F.push(K), F;
      }, []);
    }
  }), j = o((k, v) => {
    var w = L();
    v.exports = y;
    function y(O, R) {
      return w(O, R, "post");
    }
  }), V = o((k, v) => {
    var w = L();
    v.exports = y;
    function y(O, R) {
      return w(O, R, "pre");
    }
  }), W = o((k, v) => {
    var w = s(), y = d();
    v.exports = O;
    function O(R, T) {
      var F = new w(), K = {}, Y = new y(), Z;
      function S(P) {
        var A = P.v === Z ? P.w : P.v, B = Y.priority(A);
        if (B !== void 0) {
          var X = T(P);
          X < B && (K[A] = Z, Y.decrease(A, X));
        }
      }
      if (R.nodeCount() === 0) return F;
      R.nodes().forEach(function(P) {
        Y.add(P, Number.POSITIVE_INFINITY), F.setNode(P);
      }), Y.decrease(R.nodes()[0], 0);
      for (var _ = !1; Y.size() > 0; ) {
        if (Z = Y.removeMin(), Object.hasOwn(K, Z)) F.setEdge(Z, K[Z]);
        else {
          if (_) throw new Error("Input graph is not connected: " + R);
          _ = !0;
        }
        R.nodeEdges(Z).forEach(S);
      }
      return F;
    }
  }), H = o((k, v) => {
    var w = g(), y = u();
    v.exports = O;
    function O(T, F, K, Y) {
      return R(T, F, K, Y || function(Z) {
        return T.outEdges(Z);
      });
    }
    function R(T, F, K, Y) {
      if (K === void 0) return w(T, F, K, Y);
      for (var Z = !1, S = T.nodes(), _ = 0; _ < S.length; _++) {
        for (var P = Y(S[_]), A = 0; A < P.length; A++) {
          var B = P[A], X = B.v === S[_] ? B.v : B.w, U = X === B.v ? B.w : B.v;
          K({ v: X, w: U }) < 0 && (Z = !0);
        }
        if (Z) return y(T, F, K, Y);
      }
      return w(T, F, K, Y);
    }
  }), N = o((k, v) => {
    v.exports = { bellmanFord: u(), components: f(), dijkstra: g(), dijkstraAll: p(), extractPath: b(), findCycles: C(), floydWarshall: M(), isAcyclic: m(), postorder: j(), preorder: V(), prim: W(), shortestPaths: H(), reduce: D(), tarjan: x(), topsort: I() };
  }), E = l();
  t.exports = { Graph: E.Graph, json: c(), alg: N(), version: E.version };
}), Im = we((e, t) => {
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
}), Om = we((e, t) => {
  var n = yt().Graph, r = Im();
  t.exports = i;
  var o = () => 1;
  function i(f, d) {
    if (f.nodeCount() <= 1) return [];
    let g = l(f, d || o);
    return s(g.graph, g.buckets, g.zeroIdx).flatMap((p) => f.outEdges(p.v, p.w));
  }
  function s(f, d, g) {
    let p = [], b = d[d.length - 1], x = d[0], C;
    for (; f.nodeCount(); ) {
      for (; C = x.dequeue(); ) a(f, d, g, C);
      for (; C = b.dequeue(); ) a(f, d, g, C);
      if (f.nodeCount()) {
        for (let M = d.length - 2; M > 0; --M) if (C = d[M].dequeue(), C) {
          p = p.concat(a(f, d, g, C, !0));
          break;
        }
      }
    }
    return p;
  }
  function a(f, d, g, p, b) {
    let x = b ? [] : void 0;
    return f.inEdges(p.v).forEach((C) => {
      let M = f.edge(C), I = f.node(C.v);
      b && x.push({ v: C.v, w: C.w }), I.out -= M, c(d, g, I);
    }), f.outEdges(p.v).forEach((C) => {
      let M = f.edge(C), I = C.w, m = f.node(I);
      m.in -= M, c(d, g, m);
    }), f.removeNode(p.v), x;
  }
  function l(f, d) {
    let g = new n(), p = 0, b = 0;
    f.nodes().forEach((M) => {
      g.setNode(M, { v: M, in: 0, out: 0 });
    }), f.edges().forEach((M) => {
      let I = g.edge(M.v, M.w) || 0, m = d(M), D = I + m;
      g.setEdge(M.v, M.w, D), b = Math.max(b, g.node(M.v).out += m), p = Math.max(p, g.node(M.w).in += m);
    });
    let x = u(b + p + 3).map(() => new r()), C = p + 1;
    return g.nodes().forEach((M) => {
      c(x, C, g.node(M));
    }), { graph: g, buckets: x, zeroIdx: C };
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
  var n = yt().Graph;
  t.exports = { addBorderNode: d, addDummyNode: r, applyWithChunking: b, asNonCompoundGraph: i, buildLayerMatrix: c, intersectRect: l, mapValues: V, maxRank: x, normalizeRanks: u, notime: I, partition: C, pick: j, predecessorWeights: a, range: L, removeEmptyRanks: f, simplify: o, successorWeights: s, time: M, uniqueId: D, zipObject: W };
  function r(H, N, E, k) {
    for (var v = k; H.hasNode(v); ) v = D(k);
    return E.dummy = N, H.setNode(v, E), v;
  }
  function o(H) {
    let N = new n().setGraph(H.graph());
    return H.nodes().forEach((E) => N.setNode(E, H.node(E))), H.edges().forEach((E) => {
      let k = N.edge(E.v, E.w) || { weight: 0, minlen: 1 }, v = H.edge(E);
      N.setEdge(E.v, E.w, { weight: k.weight + v.weight, minlen: Math.max(k.minlen, v.minlen) });
    }), N;
  }
  function i(H) {
    let N = new n({ multigraph: H.isMultigraph() }).setGraph(H.graph());
    return H.nodes().forEach((E) => {
      H.children(E).length || N.setNode(E, H.node(E));
    }), H.edges().forEach((E) => {
      N.setEdge(E, H.edge(E));
    }), N;
  }
  function s(H) {
    let N = H.nodes().map((E) => {
      let k = {};
      return H.outEdges(E).forEach((v) => {
        k[v.w] = (k[v.w] || 0) + H.edge(v).weight;
      }), k;
    });
    return W(H.nodes(), N);
  }
  function a(H) {
    let N = H.nodes().map((E) => {
      let k = {};
      return H.inEdges(E).forEach((v) => {
        k[v.v] = (k[v.v] || 0) + H.edge(v).weight;
      }), k;
    });
    return W(H.nodes(), N);
  }
  function l(H, N) {
    let E = H.x, k = H.y, v = N.x - E, w = N.y - k, y = H.width / 2, O = H.height / 2;
    if (!v && !w) throw new Error("Not possible to find intersection inside of the rectangle");
    let R, T;
    return Math.abs(w) * y > Math.abs(v) * O ? (w < 0 && (O = -O), R = O * v / w, T = O) : (v < 0 && (y = -y), R = y, T = y * w / v), { x: E + R, y: k + T };
  }
  function c(H) {
    let N = L(x(H) + 1).map(() => []);
    return H.nodes().forEach((E) => {
      let k = H.node(E), v = k.rank;
      v !== void 0 && (N[v][k.order] = E);
    }), N;
  }
  function u(H) {
    let N = H.nodes().map((k) => {
      let v = H.node(k).rank;
      return v === void 0 ? Number.MAX_VALUE : v;
    }), E = b(Math.min, N);
    H.nodes().forEach((k) => {
      let v = H.node(k);
      Object.hasOwn(v, "rank") && (v.rank -= E);
    });
  }
  function f(H) {
    let N = H.nodes().map((y) => H.node(y).rank).filter((y) => y !== void 0), E = b(Math.min, N), k = [];
    H.nodes().forEach((y) => {
      let O = H.node(y).rank - E;
      k[O] || (k[O] = []), k[O].push(y);
    });
    let v = 0, w = H.graph().nodeRankFactor;
    Array.from(k).forEach((y, O) => {
      y === void 0 && O % w !== 0 ? --v : y !== void 0 && v && y.forEach((R) => H.node(R).rank += v);
    });
  }
  function d(H, N, E, k) {
    let v = { width: 0, height: 0 };
    return arguments.length >= 4 && (v.rank = E, v.order = k), r(H, "border", v, N);
  }
  function g(H, N = p) {
    let E = [];
    for (let k = 0; k < H.length; k += N) {
      let v = H.slice(k, k + N);
      E.push(v);
    }
    return E;
  }
  var p = 65535;
  function b(H, N) {
    if (N.length > p) {
      let E = g(N);
      return H.apply(null, E.map((k) => H.apply(null, k)));
    } else return H.apply(null, N);
  }
  function x(H) {
    let N = H.nodes().map((E) => {
      let k = H.node(E).rank;
      return k === void 0 ? Number.MIN_VALUE : k;
    });
    return b(Math.max, N);
  }
  function C(H, N) {
    let E = { lhs: [], rhs: [] };
    return H.forEach((k) => {
      N(k) ? E.lhs.push(k) : E.rhs.push(k);
    }), E;
  }
  function M(H, N) {
    let E = Date.now();
    try {
      return N();
    } finally {
      console.log(H + " time: " + (Date.now() - E) + "ms");
    }
  }
  function I(H, N) {
    return N();
  }
  var m = 0;
  function D(H) {
    var N = ++m;
    return H + ("" + N);
  }
  function L(H, N, E = 1) {
    N == null && (N = H, H = 0);
    let k = (w) => w < N;
    E < 0 && (k = (w) => N < w);
    let v = [];
    for (let w = H; k(w); w += E) v.push(w);
    return v;
  }
  function j(H, N) {
    let E = {};
    for (let k of N) H[k] !== void 0 && (E[k] = H[k]);
    return E;
  }
  function V(H, N) {
    let E = N;
    return typeof N == "string" && (E = (k) => k[N]), Object.entries(H).reduce((k, [v, w]) => (k[v] = E(w, v), k), {});
  }
  function W(H, N) {
    return H.reduce((E, k, v) => (E[k] = N[v], E), {});
  }
}), Pm = we((e, t) => {
  var n = Om(), r = Ce().uniqueId;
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
}), Am = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, undo: i };
  function r(s) {
    s.graph().dummyChains = [], s.edges().forEach((a) => o(s, a));
  }
  function o(s, a) {
    let l = a.v, c = s.node(l).rank, u = a.w, f = s.node(u).rank, d = a.name, g = s.edge(a), p = g.labelRank;
    if (f === c + 1) return;
    s.removeEdge(a);
    let b, x, C;
    for (C = 0, ++c; c < f; ++C, ++c) g.points = [], x = { width: 0, height: 0, edgeLabel: g, edgeObj: a, rank: c }, b = n.addDummyNode(s, "edge", x, "_d"), c === p && (x.width = g.width, x.height = g.height, x.dummy = "edge-label", x.labelpos = g.labelpos), s.setEdge(l, b, { weight: g.weight }, d), C === 0 && s.graph().dummyChains.push(b), l = b;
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
}), sc = we((e, t) => {
  var n = yt().Graph, r = lo().slack;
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
        var g = d.v, p = f === g ? d.w : g;
        !l.hasNode(p) && !r(c, d) && (l.setNode(p, {}), l.setEdge(f, p, {}), u(p));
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
}), Tm = we((e, t) => {
  var n = sc(), r = lo().slack, o = lo().longestPath, i = yt().alg.preorder, s = yt().alg.postorder, a = Ce().simplify;
  t.exports = l, l.initLowLimValues = d, l.initCutValues = c, l.calcCutValue = f, l.leaveEdge = p, l.enterEdge = b, l.exchangeEdges = x;
  function l(m) {
    m = a(m), o(m);
    var D = n(m);
    d(D), c(D, m);
    for (var L, j; L = p(D); ) j = b(D, m, L), x(D, m, L, j);
  }
  function c(m, D) {
    var L = s(m, m.nodes());
    L = L.slice(0, L.length - 1), L.forEach((j) => u(m, D, j));
  }
  function u(m, D, L) {
    var j = m.node(L), V = j.parent;
    m.edge(L, V).cutvalue = f(m, D, L);
  }
  function f(m, D, L) {
    var j = m.node(L), V = j.parent, W = !0, H = D.edge(L, V), N = 0;
    return H || (W = !1, H = D.edge(V, L)), N = H.weight, D.nodeEdges(L).forEach((E) => {
      var k = E.v === L, v = k ? E.w : E.v;
      if (v !== V) {
        var w = k === W, y = D.edge(E).weight;
        if (N += w ? y : -y, M(m, L, v)) {
          var O = m.edge(L, v).cutvalue;
          N += w ? -O : O;
        }
      }
    }), N;
  }
  function d(m, D) {
    arguments.length < 2 && (D = m.nodes()[0]), g(m, {}, 1, D);
  }
  function g(m, D, L, j, V) {
    var W = L, H = m.node(j);
    return D[j] = !0, m.neighbors(j).forEach((N) => {
      Object.hasOwn(D, N) || (L = g(m, D, L, N, j));
    }), H.low = W, H.lim = L++, V ? H.parent = V : delete H.parent, L;
  }
  function p(m) {
    return m.edges().find((D) => m.edge(D).cutvalue < 0);
  }
  function b(m, D, L) {
    var j = L.v, V = L.w;
    D.hasEdge(j, V) || (j = L.w, V = L.v);
    var W = m.node(j), H = m.node(V), N = W, E = !1;
    W.lim > H.lim && (N = H, E = !0);
    var k = D.edges().filter((v) => E === I(m, m.node(v.v), N) && E !== I(m, m.node(v.w), N));
    return k.reduce((v, w) => r(D, w) < r(D, v) ? w : v);
  }
  function x(m, D, L, j) {
    var V = L.v, W = L.w;
    m.removeEdge(V, W), m.setEdge(j.v, j.w, {}), d(m), c(m, D), C(m, D);
  }
  function C(m, D) {
    var L = m.nodes().find((V) => !D.node(V).parent), j = i(m, L);
    j = j.slice(1), j.forEach((V) => {
      var W = m.node(V).parent, H = D.edge(V, W), N = !1;
      H || (H = D.edge(W, V), N = !0), D.node(V).rank = D.node(W).rank + (N ? H.minlen : -H.minlen);
    });
  }
  function M(m, D, L) {
    return m.hasEdge(D, L);
  }
  function I(m, D, L) {
    return L.low <= D.lim && D.lim <= L.lim;
  }
}), Dm = we((e, t) => {
  var n = lo(), r = n.longestPath, o = sc(), i = Tm();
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
}), zm = we((e, t) => {
  t.exports = n;
  function n(i) {
    let s = o(i);
    i.graph().dummyChains.forEach((a) => {
      let l = i.node(a), c = l.edgeObj, u = r(i, s, c.v, c.w), f = u.path, d = u.lca, g = 0, p = f[g], b = !0;
      for (; a !== c.w; ) {
        if (l = i.node(a), b) {
          for (; (p = f[g]) !== d && i.node(p).maxRank < l.rank; ) g++;
          p === d && (b = !1);
        }
        if (!b) {
          for (; g < f.length - 1 && i.node(p = f[g + 1]).minRank <= l.rank; ) g++;
          p = f[g];
        }
        i.setParent(a, p), a = i.successors(a)[0];
      }
    });
  }
  function r(i, s, a, l) {
    let c = [], u = [], f = Math.min(s[a].low, s[l].low), d = Math.max(s[a].lim, s[l].lim), g, p;
    g = a;
    do
      g = i.parent(g), c.push(g);
    while (g && (s[g].low > f || d > s[g].lim));
    for (p = g, g = l; (g = i.parent(g)) !== p; ) u.push(g);
    return { path: c.concat(u.reverse()), lca: p };
  }
  function o(i) {
    let s = {}, a = 0;
    function l(c) {
      let u = a;
      i.children(c).forEach(l), s[c] = { low: u, lim: a++ };
    }
    return i.children().forEach(l), s;
  }
}), Rm = we((e, t) => {
  var n = Ce();
  t.exports = { run: r, cleanup: a };
  function r(l) {
    let c = n.addDummyNode(l, "root", {}, "_root"), u = i(l), f = Object.values(u), d = n.applyWithChunking(Math.max, f) - 1, g = 2 * d + 1;
    l.graph().nestingRoot = c, l.edges().forEach((b) => l.edge(b).minlen *= g);
    let p = s(l) + 1;
    l.children().forEach((b) => o(l, c, g, p, d, u, b)), l.graph().nodeRankFactor = g;
  }
  function o(l, c, u, f, d, g, p) {
    let b = l.children(p);
    if (!b.length) {
      p !== c && l.setEdge(c, p, { weight: 0, minlen: u });
      return;
    }
    let x = n.addBorderNode(l, "_bt"), C = n.addBorderNode(l, "_bb"), M = l.node(p);
    l.setParent(x, p), M.borderTop = x, l.setParent(C, p), M.borderBottom = C, b.forEach((I) => {
      o(l, c, u, f, d, g, I);
      let m = l.node(I), D = m.borderTop ? m.borderTop : I, L = m.borderBottom ? m.borderBottom : I, j = m.borderTop ? f : 2 * f, V = D !== L ? 1 : d - g[p] + 1;
      l.setEdge(x, D, { weight: j, minlen: V, nestingEdge: !0 }), l.setEdge(L, C, { weight: j, minlen: V, nestingEdge: !0 });
    }), l.parent(p) || l.setEdge(c, x, { weight: 0, minlen: d + g[p] });
  }
  function i(l) {
    var c = {};
    function u(f, d) {
      var g = l.children(f);
      g && g.length && g.forEach((p) => u(p, d + 1)), c[f] = d;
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
}), Lm = we((e, t) => {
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
}), Hm = we((e, t) => {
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
}), Vm = we((e, t) => {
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
}), Fm = we((e, t) => {
  var n = Ce().zipObject;
  t.exports = r;
  function r(i, s) {
    let a = 0;
    for (let l = 1; l < s.length; ++l) a += o(i, s[l - 1], s[l]);
    return a;
  }
  function o(i, s, a) {
    let l = n(a, a.map((p, b) => b)), c = s.flatMap((p) => i.outEdges(p).map((b) => ({ pos: l[b.w], weight: i.edge(b).weight })).sort((b, x) => b.pos - x.pos)), u = 1;
    for (; u < a.length; ) u <<= 1;
    let f = 2 * u - 1;
    u -= 1;
    let d = new Array(f).fill(0), g = 0;
    return c.forEach((p) => {
      let b = p.pos + u;
      d[b] += p.weight;
      let x = 0;
      for (; b > 0; ) b % 2 && (x += d[b + 1]), b = b - 1 >> 1, d[b] += p.weight;
      g += p.weight * x;
    }), g;
  }
}), jm = we((e, t) => {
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
}), Bm = we((e, t) => {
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
}), Km = we((e, t) => {
  var n = Ce();
  t.exports = r;
  function r(s, a) {
    let l = n.partition(s, (x) => Object.hasOwn(x, "barycenter")), c = l.lhs, u = l.rhs.sort((x, C) => C.i - x.i), f = [], d = 0, g = 0, p = 0;
    c.sort(i(!!a)), p = o(f, u, p), c.forEach((x) => {
      p += x.vs.length, f.push(x.vs), d += x.barycenter * x.weight, g += x.weight, p = o(f, u, p);
    });
    let b = { vs: f.flat(!0) };
    return g && (b.barycenter = d / g, b.weight = g), b;
  }
  function o(s, a, l) {
    let c;
    for (; a.length && (c = a[a.length - 1]).i <= l; ) a.pop(), s.push(c.vs), l++;
    return l;
  }
  function i(s) {
    return (a, l) => a.barycenter < l.barycenter ? -1 : a.barycenter > l.barycenter ? 1 : s ? l.i - a.i : a.i - l.i;
  }
}), Ym = we((e, t) => {
  var n = jm(), r = Bm(), o = Km();
  t.exports = i;
  function i(l, c, u, f) {
    let d = l.children(c), g = l.node(c), p = g ? g.borderLeft : void 0, b = g ? g.borderRight : void 0, x = {};
    p && (d = d.filter((m) => m !== p && m !== b));
    let C = n(l, d);
    C.forEach((m) => {
      if (l.children(m.v).length) {
        let D = i(l, m.v, u, f);
        x[m.v] = D, Object.hasOwn(D, "barycenter") && a(m, D);
      }
    });
    let M = r(C, u);
    s(M, x);
    let I = o(M, f);
    if (p && (I.vs = [p, I.vs, b].flat(!0), l.predecessors(p).length)) {
      let m = l.node(l.predecessors(p)[0]), D = l.node(l.predecessors(b)[0]);
      Object.hasOwn(I, "barycenter") || (I.barycenter = 0, I.weight = 0), I.barycenter = (I.barycenter * I.weight + m.order + D.order) / (I.weight + 2), I.weight += 2;
    }
    return I;
  }
  function s(l, c) {
    l.forEach((u) => {
      u.vs = u.vs.flatMap((f) => c[f] ? c[f].vs : f);
    });
  }
  function a(l, c) {
    l.barycenter !== void 0 ? (l.barycenter = (l.barycenter * l.weight + c.barycenter * c.weight) / (l.weight + c.weight), l.weight += c.weight) : (l.barycenter = c.barycenter, l.weight = c.weight);
  }
}), Zm = we((e, t) => {
  var n = yt().Graph, r = Ce();
  t.exports = o;
  function o(s, a, l, c) {
    c || (c = s.nodes());
    let u = i(s), f = new n({ compound: !0 }).setGraph({ root: u }).setDefaultNodeLabel((d) => s.node(d));
    return c.forEach((d) => {
      let g = s.node(d), p = s.parent(d);
      (g.rank === a || g.minRank <= a && a <= g.maxRank) && (f.setNode(d), f.setParent(d, p || u), s[l](d).forEach((b) => {
        let x = b.v === d ? b.w : b.v, C = f.edge(x, d), M = C !== void 0 ? C.weight : 0;
        f.setEdge(x, d, { weight: s.edge(b).weight + M });
      }), Object.hasOwn(g, "minRank") && f.setNode(d, { borderLeft: g.borderLeft[a], borderRight: g.borderRight[a] }));
    }), f;
  }
  function i(s) {
    for (var a; s.hasNode(a = r.uniqueId("_root")); ) ;
    return a;
  }
}), Wm = we((e, t) => {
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
}), Xm = we((e, t) => {
  var n = Vm(), r = Fm(), o = Ym(), i = Zm(), s = Wm(), a = yt().Graph, l = Ce();
  t.exports = c;
  function c(g, p = {}) {
    if (typeof p.customOrder == "function") {
      p.customOrder(g, c);
      return;
    }
    let b = l.maxRank(g), x = u(g, l.range(1, b + 1), "inEdges"), C = u(g, l.range(b - 1, -1, -1), "outEdges"), M = n(g);
    if (d(g, M), p.disableOptimalOrderHeuristic) return;
    let I = Number.POSITIVE_INFINITY, m, D = p.constraints || [];
    for (let L = 0, j = 0; j < 4; ++L, ++j) {
      f(L % 2 ? x : C, L % 4 >= 2, D), M = l.buildLayerMatrix(g);
      let V = r(g, M);
      V < I ? (j = 0, m = Object.assign({}, M), I = V) : V === I && (m = structuredClone(M));
    }
    d(g, m);
  }
  function u(g, p, b) {
    let x = /* @__PURE__ */ new Map(), C = (M, I) => {
      x.has(M) || x.set(M, []), x.get(M).push(I);
    };
    for (let M of g.nodes()) {
      let I = g.node(M);
      if (typeof I.rank == "number" && C(I.rank, M), typeof I.minRank == "number" && typeof I.maxRank == "number") for (let m = I.minRank; m <= I.maxRank; m++) m !== I.rank && C(m, M);
    }
    return p.map(function(M) {
      return i(g, M, b, x.get(M) || []);
    });
  }
  function f(g, p, b) {
    let x = new a();
    g.forEach(function(C) {
      b.forEach((m) => x.setEdge(m.left, m.right));
      let M = C.graph().root, I = o(C, M, x, p);
      I.vs.forEach((m, D) => C.node(m).order = D), s(C, x, I.vs);
    });
  }
  function d(g, p) {
    Object.values(p).forEach((b) => b.forEach((x, C) => g.node(x).order = C));
  }
}), Gm = we((e, t) => {
  var n = yt().Graph, r = Ce();
  t.exports = { positionX: b, findType1Conflicts: o, findType2Conflicts: i, addConflict: a, hasConflict: l, verticalAlignment: c, horizontalCompaction: u, alignCoordinates: g, findSmallestWidthAlignment: d, balance: p };
  function o(M, I) {
    let m = {};
    function D(L, j) {
      let V = 0, W = 0, H = L.length, N = j[j.length - 1];
      return j.forEach((E, k) => {
        let v = s(M, E), w = v ? M.node(v).order : H;
        (v || E === N) && (j.slice(W, k + 1).forEach((y) => {
          M.predecessors(y).forEach((O) => {
            let R = M.node(O), T = R.order;
            (T < V || w < T) && !(R.dummy && M.node(y).dummy) && a(m, O, y);
          });
        }), W = k + 1, V = w);
      }), j;
    }
    return I.length && I.reduce(D), m;
  }
  function i(M, I) {
    let m = {};
    function D(j, V, W, H, N) {
      let E;
      r.range(V, W).forEach((k) => {
        E = j[k], M.node(E).dummy && M.predecessors(E).forEach((v) => {
          let w = M.node(v);
          w.dummy && (w.order < H || w.order > N) && a(m, v, E);
        });
      });
    }
    function L(j, V) {
      let W = -1, H, N = 0;
      return V.forEach((E, k) => {
        if (M.node(E).dummy === "border") {
          let v = M.predecessors(E);
          v.length && (H = M.node(v[0]).order, D(V, N, k, W, H), N = k, W = H);
        }
        D(V, N, V.length, H, j.length);
      }), V;
    }
    return I.length && I.reduce(L), m;
  }
  function s(M, I) {
    if (M.node(I).dummy) return M.predecessors(I).find((m) => M.node(m).dummy);
  }
  function a(M, I, m) {
    if (I > m) {
      let L = I;
      I = m, m = L;
    }
    let D = M[I];
    D || (M[I] = D = {}), D[m] = !0;
  }
  function l(M, I, m) {
    if (I > m) {
      let D = I;
      I = m, m = D;
    }
    return !!M[I] && Object.hasOwn(M[I], m);
  }
  function c(M, I, m, D) {
    let L = {}, j = {}, V = {};
    return I.forEach((W) => {
      W.forEach((H, N) => {
        L[H] = H, j[H] = H, V[H] = N;
      });
    }), I.forEach((W) => {
      let H = -1;
      W.forEach((N) => {
        let E = D(N);
        if (E.length) {
          E = E.sort((v, w) => V[v] - V[w]);
          let k = (E.length - 1) / 2;
          for (let v = Math.floor(k), w = Math.ceil(k); v <= w; ++v) {
            let y = E[v];
            j[N] === N && H < V[y] && !l(m, N, y) && (j[y] = N, j[N] = L[N] = L[y], H = V[y]);
          }
        }
      });
    }), { root: L, align: j };
  }
  function u(M, I, m, D, L) {
    let j = {}, V = f(M, I, m, L), W = L ? "borderLeft" : "borderRight";
    function H(k, v) {
      let w = V.nodes().slice(), y = {}, O = w.pop();
      for (; O; ) {
        if (y[O]) k(O);
        else {
          y[O] = !0, w.push(O);
          for (let R of v(O)) w.push(R);
        }
        O = w.pop();
      }
    }
    function N(k) {
      j[k] = V.inEdges(k).reduce((v, w) => Math.max(v, j[w.v] + V.edge(w)), 0);
    }
    function E(k) {
      let v = V.outEdges(k).reduce((y, O) => Math.min(y, j[O.w] - V.edge(O)), Number.POSITIVE_INFINITY), w = M.node(k);
      v !== Number.POSITIVE_INFINITY && w.borderType !== W && (j[k] = Math.max(j[k], v));
    }
    return H(N, V.predecessors.bind(V)), H(E, V.successors.bind(V)), Object.keys(D).forEach((k) => j[k] = j[m[k]]), j;
  }
  function f(M, I, m, D) {
    let L = new n(), j = M.graph(), V = x(j.nodesep, j.edgesep, D);
    return I.forEach((W) => {
      let H;
      W.forEach((N) => {
        let E = m[N];
        if (L.setNode(E), H) {
          var k = m[H], v = L.edge(k, E);
          L.setEdge(k, E, Math.max(V(M, N, H), v || 0));
        }
        H = N;
      });
    }), L;
  }
  function d(M, I) {
    return Object.values(I).reduce((m, D) => {
      let L = Number.NEGATIVE_INFINITY, j = Number.POSITIVE_INFINITY;
      Object.entries(D).forEach(([W, H]) => {
        let N = C(M, W) / 2;
        L = Math.max(H + N, L), j = Math.min(H - N, j);
      });
      let V = L - j;
      return V < m[0] && (m = [V, D]), m;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function g(M, I) {
    let m = Object.values(I), D = r.applyWithChunking(Math.min, m), L = r.applyWithChunking(Math.max, m);
    ["u", "d"].forEach((j) => {
      ["l", "r"].forEach((V) => {
        let W = j + V, H = M[W];
        if (H === I) return;
        let N = Object.values(H), E = D - r.applyWithChunking(Math.min, N);
        V !== "l" && (E = L - r.applyWithChunking(Math.max, N)), E && (M[W] = r.mapValues(H, (k) => k + E));
      });
    });
  }
  function p(M, I) {
    return r.mapValues(M.ul, (m, D) => {
      if (I) return M[I.toLowerCase()][D];
      {
        let L = Object.values(M).map((j) => j[D]).sort((j, V) => j - V);
        return (L[1] + L[2]) / 2;
      }
    });
  }
  function b(M) {
    let I = r.buildLayerMatrix(M), m = Object.assign(o(M, I), i(M, I)), D = {}, L;
    ["u", "d"].forEach((V) => {
      L = V === "u" ? I : Object.values(I).reverse(), ["l", "r"].forEach((W) => {
        W === "r" && (L = L.map((k) => Object.values(k).reverse()));
        let H = (V === "u" ? M.predecessors : M.successors).bind(M), N = c(M, L, m, H), E = u(M, L, N.root, N.align, W === "r");
        W === "r" && (E = r.mapValues(E, (k) => -k)), D[V + W] = E;
      });
    });
    let j = d(M, D);
    return g(D, j), p(D, M.graph().align);
  }
  function x(M, I, m) {
    return (D, L, j) => {
      let V = D.node(L), W = D.node(j), H = 0, N;
      if (H += V.width / 2, Object.hasOwn(V, "labelpos")) switch (V.labelpos.toLowerCase()) {
        case "l":
          N = -V.width / 2;
          break;
        case "r":
          N = V.width / 2;
          break;
      }
      if (N && (H += m ? N : -N), N = 0, H += (V.dummy ? I : M) / 2, H += (W.dummy ? I : M) / 2, H += W.width / 2, Object.hasOwn(W, "labelpos")) switch (W.labelpos.toLowerCase()) {
        case "l":
          N = W.width / 2;
          break;
        case "r":
          N = -W.width / 2;
          break;
      }
      return N && (H += m ? N : -N), N = 0, H;
    };
  }
  function C(M, I) {
    return M.node(I).width;
  }
}), qm = we((e, t) => {
  var n = Ce(), r = Gm().positionX;
  t.exports = o;
  function o(s) {
    s = n.asNonCompoundGraph(s), i(s), Object.entries(r(s)).forEach(([a, l]) => s.node(a).x = l);
  }
  function i(s) {
    let a = n.buildLayerMatrix(s), l = s.graph().ranksep, c = s.graph().rankalign, u = 0;
    a.forEach((f) => {
      let d = f.reduce((g, p) => {
        let b = s.node(p).height;
        return g > b ? g : b;
      }, 0);
      f.forEach((g) => {
        let p = s.node(g);
        c === "top" ? p.y = u + p.height / 2 : c === "bottom" ? p.y = u + d - p.height / 2 : p.y = u + d / 2;
      }), u += d + l;
    });
  }
}), Um = we((e, t) => {
  var n = Pm(), r = Am(), o = Dm(), i = Ce().normalizeRanks, s = zm(), a = Ce().removeEmptyRanks, l = Rm(), c = Lm(), u = Hm(), f = Xm(), d = qm(), g = Ce(), p = yt().Graph;
  t.exports = b;
  function b(_, P = {}) {
    let A = P.debugTiming ? g.time : g.notime;
    return A("layout", () => {
      let B = A("  buildLayoutGraph", () => H(_));
      return A("  runLayout", () => x(B, A, P)), A("  updateInputGraph", () => C(_, B)), B;
    });
  }
  function x(_, P, A) {
    P("    makeSpaceForEdgeLabels", () => N(_)), P("    removeSelfEdges", () => F(_)), P("    acyclic", () => n.run(_)), P("    nestingGraph.run", () => l.run(_)), P("    rank", () => o(g.asNonCompoundGraph(_))), P("    injectEdgeLabelProxies", () => E(_)), P("    removeEmptyRanks", () => a(_)), P("    nestingGraph.cleanup", () => l.cleanup(_)), P("    normalizeRanks", () => i(_)), P("    assignRankMinMax", () => k(_)), P("    removeEdgeLabelProxies", () => v(_)), P("    normalize.run", () => r.run(_)), P("    parentDummyChains", () => s(_)), P("    addBorderSegments", () => c(_)), P("    order", () => f(_, A)), P("    insertSelfEdges", () => K(_)), P("    adjustCoordinateSystem", () => u.adjust(_)), P("    position", () => d(_)), P("    positionSelfEdges", () => Y(_)), P("    removeBorderNodes", () => T(_)), P("    normalize.undo", () => r.undo(_)), P("    fixupEdgeLabelCoords", () => O(_)), P("    undoCoordinateSystem", () => u.undo(_)), P("    translateGraph", () => w(_)), P("    assignNodeIntersects", () => y(_)), P("    reversePoints", () => R(_)), P("    acyclic.undo", () => n.undo(_));
  }
  function C(_, P) {
    _.nodes().forEach((A) => {
      let B = _.node(A), X = P.node(A);
      B && (B.x = X.x, B.y = X.y, B.order = X.order, B.rank = X.rank, P.children(A).length && (B.width = X.width, B.height = X.height));
    }), _.edges().forEach((A) => {
      let B = _.edge(A), X = P.edge(A);
      B.points = X.points, Object.hasOwn(X, "x") && (B.x = X.x, B.y = X.y);
    }), _.graph().width = P.graph().width, _.graph().height = P.graph().height;
  }
  var M = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], I = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb", rankalign: "center" }, m = ["acyclicer", "ranker", "rankdir", "align", "rankalign"], D = ["width", "height", "rank"], L = { width: 0, height: 0 }, j = ["minlen", "weight", "width", "height", "labeloffset"], V = { minlen: 1, weight: 1, width: 0, height: 0, labeloffset: 10, labelpos: "r" }, W = ["labelpos"];
  function H(_) {
    let P = new p({ multigraph: !0, compound: !0 }), A = S(_.graph());
    return P.setGraph(Object.assign({}, I, Z(A, M), g.pick(A, m))), _.nodes().forEach((B) => {
      let X = S(_.node(B)), U = Z(X, D);
      Object.keys(L).forEach((Q) => {
        U[Q] === void 0 && (U[Q] = L[Q]);
      }), P.setNode(B, U), P.setParent(B, _.parent(B));
    }), _.edges().forEach((B) => {
      let X = S(_.edge(B));
      P.setEdge(B, Object.assign({}, V, Z(X, j), g.pick(X, W)));
    }), P;
  }
  function N(_) {
    let P = _.graph();
    P.ranksep /= 2, _.edges().forEach((A) => {
      let B = _.edge(A);
      B.minlen *= 2, B.labelpos.toLowerCase() !== "c" && (P.rankdir === "TB" || P.rankdir === "BT" ? B.width += B.labeloffset : B.height += B.labeloffset);
    });
  }
  function E(_) {
    _.edges().forEach((P) => {
      let A = _.edge(P);
      if (A.width && A.height) {
        let B = _.node(P.v), X = { rank: (_.node(P.w).rank - B.rank) / 2 + B.rank, e: P };
        g.addDummyNode(_, "edge-proxy", X, "_ep");
      }
    });
  }
  function k(_) {
    let P = 0;
    _.nodes().forEach((A) => {
      let B = _.node(A);
      B.borderTop && (B.minRank = _.node(B.borderTop).rank, B.maxRank = _.node(B.borderBottom).rank, P = Math.max(P, B.maxRank));
    }), _.graph().maxRank = P;
  }
  function v(_) {
    _.nodes().forEach((P) => {
      let A = _.node(P);
      A.dummy === "edge-proxy" && (_.edge(A.e).labelRank = A.rank, _.removeNode(P));
    });
  }
  function w(_) {
    let P = Number.POSITIVE_INFINITY, A = 0, B = Number.POSITIVE_INFINITY, X = 0, U = _.graph(), Q = U.marginx || 0, le = U.marginy || 0;
    function ye(be) {
      let ke = be.x, He = be.y, ct = be.width, _e = be.height;
      P = Math.min(P, ke - ct / 2), A = Math.max(A, ke + ct / 2), B = Math.min(B, He - _e / 2), X = Math.max(X, He + _e / 2);
    }
    _.nodes().forEach((be) => ye(_.node(be))), _.edges().forEach((be) => {
      let ke = _.edge(be);
      Object.hasOwn(ke, "x") && ye(ke);
    }), P -= Q, B -= le, _.nodes().forEach((be) => {
      let ke = _.node(be);
      ke.x -= P, ke.y -= B;
    }), _.edges().forEach((be) => {
      let ke = _.edge(be);
      ke.points.forEach((He) => {
        He.x -= P, He.y -= B;
      }), Object.hasOwn(ke, "x") && (ke.x -= P), Object.hasOwn(ke, "y") && (ke.y -= B);
    }), U.width = A - P + Q, U.height = X - B + le;
  }
  function y(_) {
    _.edges().forEach((P) => {
      let A = _.edge(P), B = _.node(P.v), X = _.node(P.w), U, Q;
      A.points ? (U = A.points[0], Q = A.points[A.points.length - 1]) : (A.points = [], U = X, Q = B), A.points.unshift(g.intersectRect(B, U)), A.points.push(g.intersectRect(X, Q));
    });
  }
  function O(_) {
    _.edges().forEach((P) => {
      let A = _.edge(P);
      if (Object.hasOwn(A, "x")) switch ((A.labelpos === "l" || A.labelpos === "r") && (A.width -= A.labeloffset), A.labelpos) {
        case "l":
          A.x -= A.width / 2 + A.labeloffset;
          break;
        case "r":
          A.x += A.width / 2 + A.labeloffset;
          break;
      }
    });
  }
  function R(_) {
    _.edges().forEach((P) => {
      let A = _.edge(P);
      A.reversed && A.points.reverse();
    });
  }
  function T(_) {
    _.nodes().forEach((P) => {
      if (_.children(P).length) {
        let A = _.node(P), B = _.node(A.borderTop), X = _.node(A.borderBottom), U = _.node(A.borderLeft[A.borderLeft.length - 1]), Q = _.node(A.borderRight[A.borderRight.length - 1]);
        A.width = Math.abs(Q.x - U.x), A.height = Math.abs(X.y - B.y), A.x = U.x + A.width / 2, A.y = B.y + A.height / 2;
      }
    }), _.nodes().forEach((P) => {
      _.node(P).dummy === "border" && _.removeNode(P);
    });
  }
  function F(_) {
    _.edges().forEach((P) => {
      if (P.v === P.w) {
        var A = _.node(P.v);
        A.selfEdges || (A.selfEdges = []), A.selfEdges.push({ e: P, label: _.edge(P) }), _.removeEdge(P);
      }
    });
  }
  function K(_) {
    var P = g.buildLayerMatrix(_);
    P.forEach((A) => {
      var B = 0;
      A.forEach((X, U) => {
        var Q = _.node(X);
        Q.order = U + B, (Q.selfEdges || []).forEach((le) => {
          g.addDummyNode(_, "selfedge", { width: le.label.width, height: le.label.height, rank: Q.rank, order: U + ++B, e: le.e, label: le.label }, "_se");
        }), delete Q.selfEdges;
      });
    });
  }
  function Y(_) {
    _.nodes().forEach((P) => {
      var A = _.node(P);
      if (A.dummy === "selfedge") {
        var B = _.node(A.e.v), X = B.x + B.width / 2, U = B.y, Q = A.x - X, le = B.height / 2;
        _.setEdge(A.e, A.label), _.removeNode(P), A.label.points = [{ x: X + 2 * Q / 3, y: U - le }, { x: X + 5 * Q / 6, y: U - le }, { x: X + Q, y: U }, { x: X + 5 * Q / 6, y: U + le }, { x: X + 2 * Q / 3, y: U + le }], A.label.x = A.x, A.label.y = A.y;
      }
    });
  }
  function Z(_, P) {
    return g.mapValues(g.pick(_, P), Number);
  }
  function S(_) {
    var P = {};
    return _ && Object.entries(_).forEach(([A, B]) => {
      typeof A == "string" && (A = A.toLowerCase()), P[A] = B;
    }), P;
  }
}), Qm = we((e, t) => {
  var n = Ce(), r = yt().Graph;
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
}), Jm = we((e, t) => {
  t.exports = "2.0.4";
}), $m = we((e, t) => {
  t.exports = { graphlib: yt(), layout: Um(), debug: Qm(), util: { time: Ce().time, notime: Ce().notime }, version: Jm() };
});
const ea = $m();
const Ro = 60, ac = 120, e0 = 320, t0 = 8, n0 = 28;
function r0(e) {
  const t = String(e?.data?.label ?? e?.id ?? ""), n = Math.ceil(t.length * t0 + n0);
  return Math.max(ac, Math.min(e0, n));
}
function o0(e, t) {
  const n = new ea.graphlib.Graph();
  n.setDefaultEdgeLabel(() => ({})), n.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 80 });
  const r = /* @__PURE__ */ new Map();
  for (const s of e) {
    const a = r0(s);
    r.set(s.id, { width: a, height: Ro }), n.setNode(s.id, { width: a, height: Ro });
  }
  for (const s of t)
    n.setEdge(s.source, s.target);
  ea.layout(n);
  const o = e.map((s) => {
    const a = n.node(s.id), l = r.get(s.id) ?? {
      width: ac,
      height: Ro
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
    type: "smoothstep",
    animated: !1,
    markerEnd: { type: "arrowclosed" }
  }));
  return { nodes: o, edges: i };
}
var i0 = /* @__PURE__ */ ne("<!> <!>", 1), s0 = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj">Node Details</h3> <p class="muted svelte-x6yabj">Click a node to inspect cached metadata and artifact information.</p> <p class="muted svelte-x6yabj">For rich data previews, use `runtime.tap()` or `runtime.peek()` in a Marimo cell.</p>', 1), a0 = /* @__PURE__ */ ne("<p><strong>Inputs:</strong> </p>"), l0 = /* @__PURE__ */ ne('<p class="doc svelte-x6yabj"> </p>'), c0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Returns</dt> <dd class="svelte-x6yabj"> </dd>', 1), u0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Artifact type</dt> <dd class="svelte-x6yabj"> </dd>', 1), d0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Serializer</dt> <dd class="svelte-x6yabj"> </dd>', 1), f0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cache entries</dt> <dd class="svelte-x6yabj"> </dd>', 1), h0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Last run</dt> <dd class="svelte-x6yabj"> </dd>', 1), g0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Cached at</dt> <dd class="svelte-x6yabj"> </dd>', 1), v0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">File path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), p0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Path</dt> <dd class="path svelte-x6yabj"> </dd>', 1), m0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Extension</dt> <dd class="svelte-x6yabj"> </dd>', 1), y0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">MIME</dt> <dd class="svelte-x6yabj"> </dd>', 1), _0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Size</dt> <dd class="svelte-x6yabj"> </dd>', 1), w0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Rows</dt> <dd class="svelte-x6yabj"> </dd>', 1), b0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Files</dt> <dd class="svelte-x6yabj"> </dd>', 1), x0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Directories</dt> <dd class="svelte-x6yabj"> </dd>', 1), E0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Items</dt> <dd class="svelte-x6yabj"> </dd>', 1), k0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Error</dt> <dd class="svelte-x6yabj"> </dd>', 1), N0 = /* @__PURE__ */ ne('<dt class="svelte-x6yabj">Summary</dt> <dd class="svelte-x6yabj"> </dd>', 1), S0 = /* @__PURE__ */ ne('<dl class="svelte-x6yabj"><dt class="svelte-x6yabj">Status</dt> <dd class="svelte-x6yabj"> </dd> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!></dl>'), C0 = /* @__PURE__ */ ne('<div class="schema-row svelte-x6yabj"><span> </span> <span> </span></div>'), M0 = /* @__PURE__ */ ne('<div class="schema-list svelte-x6yabj"></div>'), I0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No schema is available for this node.</p>'), O0 = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"> </code></pre>'), P0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">No preview available. Run the pipeline first with <code>f.tap_all()</code>.</p>'), A0 = /* @__PURE__ */ ne('<pre class="code-block svelte-x6yabj"><code class="svelte-x6yabj"><!></code></pre>'), T0 = /* @__PURE__ */ ne('<p class="muted svelte-x6yabj">Source code is not available for this node.</p>'), D0 = /* @__PURE__ */ ne('<div class="detail-tabs svelte-x6yabj"><button type="button">Summary</button> <button type="button">Schema</button> <button type="button">Preview</button> <button type="button">Code</button></div> <!>', 1), z0 = /* @__PURE__ */ ne('<h3 class="svelte-x6yabj"> </h3> <p class="type-chip svelte-x6yabj"> </p> <!> <!> <!>', 1), R0 = /* @__PURE__ */ ne('<div><div class="dag-container svelte-x6yabj"><!></div> <div class="details-shell svelte-x6yabj"><div class="resize-handle svelte-x6yabj" role="separator" aria-label="Resize details panel" aria-orientation="vertical"></div> <aside class="details-panel svelte-x6yabj"><!></aside></div></div>');
function L0(e, t) {
  he(t, !0);
  const n = "dark", r = { source: Sm, flow: Mm };
  let o = /* @__PURE__ */ z(() => t.bindings.get("chart_height") ?? 500), i = /* @__PURE__ */ ue(Nt([])), s = /* @__PURE__ */ ue(Nt([])), a = /* @__PURE__ */ ue(null), l = /* @__PURE__ */ ue("summary"), c = /* @__PURE__ */ ue(600), u = /* @__PURE__ */ ue(!1), f = /* @__PURE__ */ ue(null);
  Qe(() => {
    const w = t.bindings.get("graph_nodes") ?? [], y = t.bindings.get("graph_edges") ?? [], O = o0(w, y), R = new Map(Ze(() => h(i)).filter((T) => T.position != null).map((T) => [T.id, T.position]));
    G(
      i,
      O.nodes.map((T) => {
        const F = R.get(T.id);
        return F ? { ...T, position: F } : T;
      }),
      !0
    ), G(s, O.edges, !0);
  }), Qe(() => {
    h(a) && !h(i).some((w) => w.id === h(a)) && G(a, null);
  }), Qe(() => {
    h(a), G(l, "summary");
  });
  let d = /* @__PURE__ */ z(() => h(a) ? h(i).find((w) => w.id === h(a)) ?? null : null), g = /* @__PURE__ */ z(() => h(d)?.data?.details ?? null);
  const p = ({ node: w }) => {
    G(a, w.id, !0);
  };
  function b() {
    G(a, null);
  }
  function x(w) {
    if (w == null || Number.isNaN(w)) return "";
    const y = Number(w);
    return !Number.isFinite(y) || y < 1024 ? `${Math.round(y)} B` : y < 1024 * 1024 ? `${(y / 1024).toFixed(1)} KB` : y < 1024 * 1024 * 1024 ? `${(y / (1024 * 1024)).toFixed(1)} MB` : `${(y / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
  function C(w) {
    return String(w).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }
  function M(w) {
    let y = C(w);
    return y = y.replace(/(^\s*(def|class)\s+[A-Za-z_][A-Za-z0-9_]*)/gm, "<span class=py-keyword>$1</span>"), y = y.replace(/(^\s*#.*$)/gm, "<span class=py-comment>$1</span>"), y = y.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g, "<span class=py-string>$1</span>"), y;
  }
  function I(w, y, O) {
    return Math.max(y, Math.min(O, w));
  }
  function m(w) {
    if (typeof window > "u" || window.matchMedia?.("(max-width: 980px)").matches) return;
    w.preventDefault(), w.stopPropagation();
    const y = w.clientX, O = h(c);
    G(u, !0);
    const R = (F) => {
      const K = h(f)?.clientWidth ?? window.innerWidth, Y = 360, Z = Math.max(440, K - 260), S = O + (y - F.clientX);
      G(c, I(S, Y, Z), !0);
    }, T = () => {
      G(u, !1), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T);
    };
    window.addEventListener("pointermove", R), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T);
  }
  var D = R0();
  let L;
  var j = te(D), V = te(j);
  rm(V, {
    get nodeTypes() {
      return r;
    },
    colorMode: n,
    fitView: !0,
    nodesDraggable: !0,
    nodesConnectable: !1,
    elementsSelectable: !0,
    onnodeclick: p,
    onpaneclick: b,
    get nodes() {
      return h(i);
    },
    set nodes(w) {
      G(i, w, !0);
    },
    get edges() {
      return h(s);
    },
    set edges(w) {
      G(s, w, !0);
    },
    children: (w, y) => {
      var O = i0(), R = oe(O);
      km(R, {});
      var T = J(R, 2);
      mm(T, {}), q(w, O);
    },
    $$slots: { default: !0 }
  });
  var W = J(j, 2), H = te(W);
  H.__pointerdown = m;
  var N = J(H, 2), E = te(N);
  {
    var k = (w) => {
      var y = s0();
      q(w, y);
    }, v = (w) => {
      var y = z0(), O = oe(y), R = te(O), T = J(O, 2), F = te(T), K = J(T, 2);
      {
        var Y = (A) => {
          var B = a0(), X = J(te(B));
          ie((U) => ce(X, ` ${U ?? ""}`), [() => h(d).data.inputs.join(", ")]), q(A, B);
        };
        se(K, (A) => {
          h(d).data.inputs?.length && A(Y);
        });
      }
      var Z = J(K, 2);
      {
        var S = (A) => {
          var B = l0(), X = te(B);
          ie(() => ce(X, h(d).data.docstring)), q(A, B);
        };
        se(Z, (A) => {
          h(d).data.docstring && A(S);
        });
      }
      var _ = J(Z, 2);
      {
        var P = (A) => {
          var B = D0(), X = oe(B), U = te(X);
          U.__click = () => G(l, "summary");
          let Q;
          var le = J(U, 2);
          le.__click = () => G(l, "schema");
          let ye;
          var be = J(le, 2);
          be.__click = () => G(l, "preview");
          let ke;
          var He = J(be, 2);
          He.__click = () => G(l, "code");
          let ct;
          var _e = J(X, 2);
          {
            var Me = (xe) => {
              var $e = S0(), bt = J(te($e), 2), At = te(bt), Ir = J(bt, 2);
              {
                var Zt = (ee) => {
                  var re = c0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).return_annotation)), q(ee, re);
                };
                se(Ir, (ee) => {
                  h(g).return_annotation && ee(Zt);
                });
              }
              var Wt = J(Ir, 2);
              {
                var Qn = (ee) => {
                  var re = u0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).artifact_type)), q(ee, re);
                };
                se(Wt, (ee) => {
                  h(g).artifact_type && ee(Qn);
                });
              }
              var Mn = J(Wt, 2);
              {
                var Jn = (ee) => {
                  var re = d0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).serializer_key)), q(ee, re);
                };
                se(Mn, (ee) => {
                  h(g).serializer_key && ee(Jn);
                });
              }
              var Le = J(Mn, 2);
              {
                var et = (ee) => {
                  var re = f0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).cache_entry_count)), q(ee, re);
                };
                se(Le, (ee) => {
                  h(g).cache_entry_count != null && ee(et);
                });
              }
              var Xt = J(Le, 2);
              {
                var Gt = (ee) => {
                  var re = h0(), ve = J(oe(re), 2), pe = te(ve);
                  ie((cn) => ce(pe, cn), [
                    () => h(g).last_elapsed_seconds < 0.01 ? "<10ms" : h(g).last_elapsed_seconds < 1 ? `${(h(g).last_elapsed_seconds * 1e3).toFixed(0)}ms` : `${h(g).last_elapsed_seconds.toFixed(2)}s`
                  ]), q(ee, re);
                };
                se(Xt, (ee) => {
                  h(g).last_elapsed_seconds != null && ee(Gt);
                });
              }
              var Tt = J(Xt, 2);
              {
                var Ie = (ee) => {
                  var re = g0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).cache_created_at)), q(ee, re);
                };
                se(Tt, (ee) => {
                  h(g).cache_created_at && ee(Ie);
                });
              }
              var Fe = J(Tt, 2);
              {
                var an = (ee) => {
                  var re = v0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).path)), q(ee, re);
                }, ln = (ee) => {
                  var re = Pe(), ve = oe(re);
                  {
                    var pe = (cn) => {
                      var es = p0(), yc = J(oe(es), 2), _c = te(yc);
                      ie(() => ce(_c, h(g).path)), q(cn, es);
                    };
                    se(
                      ve,
                      (cn) => {
                        h(g).path && cn(pe);
                      },
                      !0
                    );
                  }
                  q(ee, re);
                };
                se(Fe, (ee) => {
                  h(g).artifact_type === "file" && h(g).path ? ee(an) : ee(ln, !1);
                });
              }
              var Wi = J(Fe, 2);
              {
                var lc = (ee) => {
                  var re = m0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).extension)), q(ee, re);
                };
                se(Wi, (ee) => {
                  h(g).extension && ee(lc);
                });
              }
              var Xi = J(Wi, 2);
              {
                var cc = (ee) => {
                  var re = y0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).mime_type)), q(ee, re);
                };
                se(Xi, (ee) => {
                  h(g).mime_type && ee(cc);
                });
              }
              var Gi = J(Xi, 2);
              {
                var uc = (ee) => {
                  var re = _0(), ve = J(oe(re), 2), pe = te(ve);
                  ie((cn) => ce(pe, `${cn ?? ""} (${h(g).size_bytes ?? ""} bytes)`), [() => x(h(g).size_bytes)]), q(ee, re);
                };
                se(Gi, (ee) => {
                  h(g).size_bytes != null && ee(uc);
                });
              }
              var qi = J(Gi, 2);
              {
                var dc = (ee) => {
                  var re = w0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).row_count)), q(ee, re);
                };
                se(qi, (ee) => {
                  h(g).row_count != null && ee(dc);
                });
              }
              var Ui = J(qi, 2);
              {
                var fc = (ee) => {
                  var re = b0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).file_count)), q(ee, re);
                };
                se(Ui, (ee) => {
                  h(g).file_count != null && ee(fc);
                });
              }
              var Qi = J(Ui, 2);
              {
                var hc = (ee) => {
                  var re = x0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).directory_count)), q(ee, re);
                };
                se(Qi, (ee) => {
                  h(g).directory_count != null && ee(hc);
                });
              }
              var Ji = J(Qi, 2);
              {
                var gc = (ee) => {
                  var re = E0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).item_count)), q(ee, re);
                };
                se(Ji, (ee) => {
                  h(g).item_count != null && ee(gc);
                });
              }
              var $i = J(Ji, 2);
              {
                var vc = (ee) => {
                  var re = k0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).source_error)), q(ee, re);
                };
                se($i, (ee) => {
                  h(g).source_error && ee(vc);
                });
              }
              var pc = J($i, 2);
              {
                var mc = (ee) => {
                  var re = N0(), ve = J(oe(re), 2), pe = te(ve);
                  ie(() => ce(pe, h(g).summary_error)), q(ee, re);
                };
                se(pc, (ee) => {
                  h(g).summary_error && ee(mc);
                });
              }
              ie(() => ce(At, h(g).artifact_status ?? "unknown")), q(xe, $e);
            }, ut = (xe) => {
              var $e = Pe(), bt = oe($e);
              {
                var At = (Zt) => {
                  var Wt = Pe(), Qn = oe(Wt);
                  {
                    var Mn = (Le) => {
                      var et = M0();
                      go(et, 21, () => h(g).schema, Hu, (Xt, Gt) => {
                        var Tt = C0(), Ie = te(Tt), Fe = te(Ie), an = J(Ie, 2), ln = te(an);
                        ie(() => {
                          ce(Fe, h(Gt).name), ce(ln, h(Gt).dtype);
                        }), q(Xt, Tt);
                      }), q(Le, et);
                    }, Jn = (Le) => {
                      var et = I0();
                      q(Le, et);
                    };
                    se(Qn, (Le) => {
                      h(g).schema?.length ? Le(Mn) : Le(Jn, !1);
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
                          var Fe = O0(), an = te(Fe), ln = te(an);
                          ie(() => ce(ln, h(g).preview)), q(Ie, Fe);
                        }, Tt = (Ie) => {
                          var Fe = P0();
                          q(Ie, Fe);
                        };
                        se(Xt, (Ie) => {
                          h(g).preview ? Ie(Gt) : Ie(Tt, !1);
                        });
                      }
                      q(Le, et);
                    }, Jn = (Le) => {
                      var et = Pe(), Xt = oe(et);
                      {
                        var Gt = (Ie) => {
                          var Fe = A0(), an = te(Fe), ln = te(an);
                          Bu(ln, () => M(h(g).source_code)), q(Ie, Fe);
                        }, Tt = (Ie) => {
                          var Fe = T0();
                          q(Ie, Fe);
                        };
                        se(Xt, (Ie) => {
                          h(g).source_code ? Ie(Gt) : Ie(Tt, !1);
                        });
                      }
                      q(Le, et);
                    };
                    se(
                      Qn,
                      (Le) => {
                        h(l) === "preview" ? Le(Mn) : Le(Jn, !1);
                      },
                      !0
                    );
                  }
                  q(Zt, Wt);
                };
                se(
                  bt,
                  (Zt) => {
                    h(l) === "schema" ? Zt(At) : Zt(Ir, !1);
                  },
                  !0
                );
              }
              q(xe, $e);
            };
            se(_e, (xe) => {
              h(l) === "summary" ? xe(Me) : xe(ut, !1);
            });
          }
          ie(() => {
            Q = qe(U, 1, "svelte-x6yabj", null, Q, { active: h(l) === "summary" }), ye = qe(le, 1, "svelte-x6yabj", null, ye, { active: h(l) === "schema" }), ke = qe(be, 1, "svelte-x6yabj", null, ke, { active: h(l) === "preview" }), ct = qe(He, 1, "svelte-x6yabj", null, ct, { active: h(l) === "code" });
          }), q(A, B);
        };
        se(_, (A) => {
          h(g) && A(P);
        });
      }
      ie(() => {
        ce(R, h(d).data.label), ce(F, h(d).data.nodeType);
      }), q(w, y);
    };
    se(E, (w) => {
      h(d) ? w(v, !1) : w(k);
    });
  }
  Un(D, (w) => G(f, w), () => h(f)), ie(() => {
    L = qe(D, 1, "dag-layout svelte-x6yabj", null, L, { dark: n === "dark", resizing: h(u) }), at(D, `--details-width: ${h(c)}px; --chart-height: ${h(o)}px;`);
  }), q(e, D), ge();
}
ho(["pointerdown", "click"]);
const V0 = {
  render({ model: e, el: t }) {
    const n = Tu(L0, { target: t, props: { bindings: e } });
    return () => zu(n);
  }
};
export {
  V0 as default
};
