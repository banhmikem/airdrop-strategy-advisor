(function() {
    const s = document.createElement("link").relList;
    if (s && s.supports && s.supports("modulepreload"))
        return;
    for (const M of document.querySelectorAll('link[rel="modulepreload"]'))
        r(M);
    new MutationObserver(M => {
        for (const x of M)
            if (x.type === "childList")
                for (const j of x.addedNodes)
                    j.tagName === "LINK" && j.rel === "modulepreload" && r(j)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function h(M) {
        const x = {};
        return M.integrity && (x.integrity = M.integrity),
        M.referrerPolicy && (x.referrerPolicy = M.referrerPolicy),
        M.crossOrigin === "use-credentials" ? x.credentials = "include" : M.crossOrigin === "anonymous" ? x.credentials = "omit" : x.credentials = "same-origin",
        x
    }
    function r(M) {
        if (M.ep)
            return;
        M.ep = !0;
        const x = h(M);
        fetch(M.href, x)
    }
}
)();
var af = {
    exports: {}
}
  , bu = {};
var hh;
function ny() {
    if (hh)
        return bu;
    hh = 1;
    var i = Symbol.for("react.transitional.element")
      , s = Symbol.for("react.fragment");
    function h(r, M, x) {
        var j = null;
        if (x !== void 0 && (j = "" + x),
        M.key !== void 0 && (j = "" + M.key),
        "key"in M) {
            x = {};
            for (var D in M)
                D !== "key" && (x[D] = M[D])
        } else
            x = M;
        return M = x.ref,
        {
            $$typeof: i,
            type: r,
            key: j,
            ref: M !== void 0 ? M : null,
            props: x
        }
    }
    return bu.Fragment = s,
    bu.jsx = h,
    bu.jsxs = h,
    bu
}
var dh;
function iy() {
    return dh || (dh = 1,
    af.exports = ny()),
    af.exports
}
var _ = iy()
  , uf = {
    exports: {}
}
  , Su = {}
  , nf = {
    exports: {}
}
  , cf = {};
var yh;
function cy() {
    return yh || (yh = 1,
    (function(i) {
        function s(T, q) {
            var X = T.length;
            T.push(q);
            t: for (; 0 < X; ) {
                var ht = X - 1 >>> 1
                  , d = T[ht];
                if (0 < M(d, q))
                    T[ht] = q,
                    T[X] = d,
                    X = ht;
                else
                    break t
            }
        }
        function h(T) {
            return T.length === 0 ? null : T[0]
        }
        function r(T) {
            if (T.length === 0)
                return null;
            var q = T[0]
              , X = T.pop();
            if (X !== q) {
                T[0] = X;
                t: for (var ht = 0, d = T.length, z = d >>> 1; ht < z; ) {
                    var H = 2 * (ht + 1) - 1
                      , N = T[H]
                      , Q = H + 1
                      , lt = T[Q];
                    if (0 > M(N, X))
                        Q < d && 0 > M(lt, N) ? (T[ht] = lt,
                        T[Q] = X,
                        ht = Q) : (T[ht] = N,
                        T[H] = X,
                        ht = H);
                    else if (Q < d && 0 > M(lt, X))
                        T[ht] = lt,
                        T[Q] = X,
                        ht = Q;
                    else
                        break t
                }
            }
            return q
        }
        function M(T, q) {
            var X = T.sortIndex - q.sortIndex;
            return X !== 0 ? X : T.id - q.id
        }
        if (i.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var x = performance;
            i.unstable_now = function() {
                return x.now()
            }
        } else {
            var j = Date
              , D = j.now();
            i.unstable_now = function() {
                return j.now() - D
            }
        }
        var U = []
          , E = []
          , R = 1
          , J = null
          , V = 3
          , nt = !1
          , F = !1
          , $ = !1
          , Z = !1
          , yt = typeof setTimeout == "function" ? setTimeout : null
          , it = typeof clearTimeout == "function" ? clearTimeout : null
          , mt = typeof setImmediate < "u" ? setImmediate : null;
        function Dt(T) {
            for (var q = h(E); q !== null; ) {
                if (q.callback === null)
                    r(E);
                else if (q.startTime <= T)
                    r(E),
                    q.sortIndex = q.expirationTime,
                    s(U, q);
                else
                    break;
                q = h(E)
            }
        }
        function P(T) {
            if ($ = !1,
            Dt(T),
            !F)
                if (h(U) !== null)
                    F = !0,
                    Ct || (Ct = !0,
                    Bt());
                else {
                    var q = h(E);
                    q !== null && Qt(P, q.startTime - T)
                }
        }
        var Ct = !1
          , Wt = -1
          , Ft = 5
          , pe = -1;
        function jl() {
            return Z ? !0 : !(i.unstable_now() - pe < Ft)
        }
        function xe() {
            if (Z = !1,
            Ct) {
                var T = i.unstable_now();
                pe = T;
                var q = !0;
                try {
                    t: {
                        F = !1,
                        $ && ($ = !1,
                        it(Wt),
                        Wt = -1),
                        nt = !0;
                        var X = V;
                        try {
                            e: {
                                for (Dt(T),
                                J = h(U); J !== null && !(J.expirationTime > T && jl()); ) {
                                    var ht = J.callback;
                                    if (typeof ht == "function") {
                                        J.callback = null,
                                        V = J.priorityLevel;
                                        var d = ht(J.expirationTime <= T);
                                        if (T = i.unstable_now(),
                                        typeof d == "function") {
                                            J.callback = d,
                                            Dt(T),
                                            q = !0;
                                            break e
                                        }
                                        J === h(U) && r(U),
                                        Dt(T)
                                    } else
                                        r(U);
                                    J = h(U)
                                }
                                if (J !== null)
                                    q = !0;
                                else {
                                    var z = h(E);
                                    z !== null && Qt(P, z.startTime - T),
                                    q = !1
                                }
                            }
                            break t
                        } finally {
                            J = null,
                            V = X,
                            nt = !1
                        }
                        q = void 0
                    }
                } finally {
                    q ? Bt() : Ct = !1
                }
            }
        }
        var Bt;
        if (typeof mt == "function")
            Bt = function() {
                mt(xe)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var vl = new MessageChannel
              , ml = vl.port2;
            vl.port1.onmessage = xe,
            Bt = function() {
                ml.postMessage(null)
            }
        } else
            Bt = function() {
                yt(xe, 0)
            }
            ;
        function Qt(T, q) {
            Wt = yt(function() {
                T(i.unstable_now())
            }, q)
        }
        i.unstable_IdlePriority = 5,
        i.unstable_ImmediatePriority = 1,
        i.unstable_LowPriority = 4,
        i.unstable_NormalPriority = 3,
        i.unstable_Profiling = null,
        i.unstable_UserBlockingPriority = 2,
        i.unstable_cancelCallback = function(T) {
            T.callback = null
        }
        ,
        i.unstable_forceFrameRate = function(T) {
            0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ft = 0 < T ? Math.floor(1e3 / T) : 5
        }
        ,
        i.unstable_getCurrentPriorityLevel = function() {
            return V
        }
        ,
        i.unstable_next = function(T) {
            switch (V) {
            case 1:
            case 2:
            case 3:
                var q = 3;
                break;
            default:
                q = V
            }
            var X = V;
            V = q;
            try {
                return T()
            } finally {
                V = X
            }
        }
        ,
        i.unstable_requestPaint = function() {
            Z = !0
        }
        ,
        i.unstable_runWithPriority = function(T, q) {
            switch (T) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                T = 3
            }
            var X = V;
            V = T;
            try {
                return q()
            } finally {
                V = X
            }
        }
        ,
        i.unstable_scheduleCallback = function(T, q, X) {
            var ht = i.unstable_now();
            switch (typeof X == "object" && X !== null ? (X = X.delay,
            X = typeof X == "number" && 0 < X ? ht + X : ht) : X = ht,
            T) {
            case 1:
                var d = -1;
                break;
            case 2:
                d = 250;
                break;
            case 5:
                d = 1073741823;
                break;
            case 4:
                d = 1e4;
                break;
            default:
                d = 5e3
            }
            return d = X + d,
            T = {
                id: R++,
                callback: q,
                priorityLevel: T,
                startTime: X,
                expirationTime: d,
                sortIndex: -1
            },
            X > ht ? (T.sortIndex = X,
            s(E, T),
            h(U) === null && T === h(E) && ($ ? (it(Wt),
            Wt = -1) : $ = !0,
            Qt(P, X - ht))) : (T.sortIndex = d,
            s(U, T),
            F || nt || (F = !0,
            Ct || (Ct = !0,
            Bt()))),
            T
        }
        ,
        i.unstable_shouldYield = jl,
        i.unstable_wrapCallback = function(T) {
            var q = V;
            return function() {
                var X = V;
                V = q;
                try {
                    return T.apply(this, arguments)
                } finally {
                    V = X
                }
            }
        }
    }
    )(cf)),
    cf
}
var vh;
function fy() {
    return vh || (vh = 1,
    nf.exports = cy()),
    nf.exports
}
var ff = {
    exports: {}
}
  , w = {};
var mh;
function sy() {
    if (mh)
        return w;
    mh = 1;
    var i = Symbol.for("react.transitional.element")
      , s = Symbol.for("react.portal")
      , h = Symbol.for("react.fragment")
      , r = Symbol.for("react.strict_mode")
      , M = Symbol.for("react.profiler")
      , x = Symbol.for("react.consumer")
      , j = Symbol.for("react.context")
      , D = Symbol.for("react.forward_ref")
      , U = Symbol.for("react.suspense")
      , E = Symbol.for("react.memo")
      , R = Symbol.for("react.lazy")
      , J = Symbol.iterator;
    function V(d) {
        return d === null || typeof d != "object" ? null : (d = J && d[J] || d["@@iterator"],
        typeof d == "function" ? d : null)
    }
    var nt = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , F = Object.assign
      , $ = {};
    function Z(d, z, H) {
        this.props = d,
        this.context = z,
        this.refs = $,
        this.updater = H || nt
    }
    Z.prototype.isReactComponent = {},
    Z.prototype.setState = function(d, z) {
        if (typeof d != "object" && typeof d != "function" && d != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, d, z, "setState")
    }
    ,
    Z.prototype.forceUpdate = function(d) {
        this.updater.enqueueForceUpdate(this, d, "forceUpdate")
    }
    ;
    function yt() {}
    yt.prototype = Z.prototype;
    function it(d, z, H) {
        this.props = d,
        this.context = z,
        this.refs = $,
        this.updater = H || nt
    }
    var mt = it.prototype = new yt;
    mt.constructor = it,
    F(mt, Z.prototype),
    mt.isPureReactComponent = !0;
    var Dt = Array.isArray
      , P = {
        H: null,
        A: null,
        T: null,
        S: null,
        V: null
    }
      , Ct = Object.prototype.hasOwnProperty;
    function Wt(d, z, H, N, Q, lt) {
        return H = lt.ref,
        {
            $$typeof: i,
            type: d,
            key: z,
            ref: H !== void 0 ? H : null,
            props: lt
        }
    }
    function Ft(d, z) {
        return Wt(d.type, z, void 0, void 0, void 0, d.props)
    }
    function pe(d) {
        return typeof d == "object" && d !== null && d.$$typeof === i
    }
    function jl(d) {
        var z = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + d.replace(/[=:]/g, function(H) {
            return z[H]
        })
    }
    var xe = /\/+/g;
    function Bt(d, z) {
        return typeof d == "object" && d !== null && d.key != null ? jl("" + d.key) : z.toString(36)
    }
    function vl() {}
    function ml(d) {
        switch (d.status) {
        case "fulfilled":
            return d.value;
        case "rejected":
            throw d.reason;
        default:
            switch (typeof d.status == "string" ? d.then(vl, vl) : (d.status = "pending",
            d.then(function(z) {
                d.status === "pending" && (d.status = "fulfilled",
                d.value = z)
            }, function(z) {
                d.status === "pending" && (d.status = "rejected",
                d.reason = z)
            })),
            d.status) {
            case "fulfilled":
                return d.value;
            case "rejected":
                throw d.reason
            }
        }
        throw d
    }
    function Qt(d, z, H, N, Q) {
        var lt = typeof d;
        (lt === "undefined" || lt === "boolean") && (d = null);
        var K = !1;
        if (d === null)
            K = !0;
        else
            switch (lt) {
            case "bigint":
            case "string":
            case "number":
                K = !0;
                break;
            case "object":
                switch (d.$$typeof) {
                case i:
                case s:
                    K = !0;
                    break;
                case R:
                    return K = d._init,
                    Qt(K(d._payload), z, H, N, Q)
                }
            }
        if (K)
            return Q = Q(d),
            K = N === "" ? "." + Bt(d, 0) : N,
            Dt(Q) ? (H = "",
            K != null && (H = K.replace(xe, "$&/") + "/"),
            Qt(Q, z, H, "", function(Ve) {
                return Ve
            })) : Q != null && (pe(Q) && (Q = Ft(Q, H + (Q.key == null || d && d.key === Q.key ? "" : ("" + Q.key).replace(xe, "$&/") + "/") + K)),
            z.push(Q)),
            1;
        K = 0;
        var $t = N === "" ? "." : N + ":";
        if (Dt(d))
            for (var gt = 0; gt < d.length; gt++)
                N = d[gt],
                lt = $t + Bt(N, gt),
                K += Qt(N, z, H, lt, Q);
        else if (gt = V(d),
        typeof gt == "function")
            for (d = gt.call(d),
            gt = 0; !(N = d.next()).done; )
                N = N.value,
                lt = $t + Bt(N, gt++),
                K += Qt(N, z, H, lt, Q);
        else if (lt === "object") {
            if (typeof d.then == "function")
                return Qt(ml(d), z, H, N, Q);
            throw z = String(d),
            Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.")
        }
        return K
    }
    function T(d, z, H) {
        if (d == null)
            return d;
        var N = []
          , Q = 0;
        return Qt(d, N, "", "", function(lt) {
            return z.call(H, lt, Q++)
        }),
        N
    }
    function q(d) {
        if (d._status === -1) {
            var z = d._result;
            z = z(),
            z.then(function(H) {
                (d._status === 0 || d._status === -1) && (d._status = 1,
                d._result = H)
            }, function(H) {
                (d._status === 0 || d._status === -1) && (d._status = 2,
                d._result = H)
            }),
            d._status === -1 && (d._status = 0,
            d._result = z)
        }
        if (d._status === 1)
            return d._result.default;
        throw d._result
    }
    var X = typeof reportError == "function" ? reportError : function(d) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var z = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
                error: d
            });
            if (!window.dispatchEvent(z))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", d);
            return
        }
        console.error(d)
    }
    ;
    function ht() {}
    return w.Children = {
        map: T,
        forEach: function(d, z, H) {
            T(d, function() {
                z.apply(this, arguments)
            }, H)
        },
        count: function(d) {
            var z = 0;
            return T(d, function() {
                z++
            }),
            z
        },
        toArray: function(d) {
            return T(d, function(z) {
                return z
            }) || []
        },
        only: function(d) {
            if (!pe(d))
                throw Error("React.Children.only expected to receive a single React element child.");
            return d
        }
    },
    w.Component = Z,
    w.Fragment = h,
    w.Profiler = M,
    w.PureComponent = it,
    w.StrictMode = r,
    w.Suspense = U,
    w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P,
    w.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(d) {
            return P.H.useMemoCache(d)
        }
    },
    w.cache = function(d) {
        return function() {
            return d.apply(null, arguments)
        }
    }
    ,
    w.cloneElement = function(d, z, H) {
        if (d == null)
            throw Error("The argument must be a React element, but you passed " + d + ".");
        var N = F({}, d.props)
          , Q = d.key
          , lt = void 0;
        if (z != null)
            for (K in z.ref !== void 0 && (lt = void 0),
            z.key !== void 0 && (Q = "" + z.key),
            z)
                !Ct.call(z, K) || K === "key" || K === "__self" || K === "__source" || K === "ref" && z.ref === void 0 || (N[K] = z[K]);
        var K = arguments.length - 2;
        if (K === 1)
            N.children = H;
        else if (1 < K) {
            for (var $t = Array(K), gt = 0; gt < K; gt++)
                $t[gt] = arguments[gt + 2];
            N.children = $t
        }
        return Wt(d.type, Q, void 0, void 0, lt, N)
    }
    ,
    w.createContext = function(d) {
        return d = {
            $$typeof: j,
            _currentValue: d,
            _currentValue2: d,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        d.Provider = d,
        d.Consumer = {
            $$typeof: x,
            _context: d
        },
        d
    }
    ,
    w.createElement = function(d, z, H) {
        var N, Q = {}, lt = null;
        if (z != null)
            for (N in z.key !== void 0 && (lt = "" + z.key),
            z)
                Ct.call(z, N) && N !== "key" && N !== "__self" && N !== "__source" && (Q[N] = z[N]);
        var K = arguments.length - 2;
        if (K === 1)
            Q.children = H;
        else if (1 < K) {
            for (var $t = Array(K), gt = 0; gt < K; gt++)
                $t[gt] = arguments[gt + 2];
            Q.children = $t
        }
        if (d && d.defaultProps)
            for (N in K = d.defaultProps,
            K)
                Q[N] === void 0 && (Q[N] = K[N]);
        return Wt(d, lt, void 0, void 0, null, Q)
    }
    ,
    w.createRef = function() {
        return {
            current: null
        }
    }
    ,
    w.forwardRef = function(d) {
        return {
            $$typeof: D,
            render: d
        }
    }
    ,
    w.isValidElement = pe,
    w.lazy = function(d) {
        return {
            $$typeof: R,
            _payload: {
                _status: -1,
                _result: d
            },
            _init: q
        }
    }
    ,
    w.memo = function(d, z) {
        return {
            $$typeof: E,
            type: d,
            compare: z === void 0 ? null : z
        }
    }
    ,
    w.startTransition = function(d) {
        var z = P.T
          , H = {};
        P.T = H;
        try {
            var N = d()
              , Q = P.S;
            Q !== null && Q(H, N),
            typeof N == "object" && N !== null && typeof N.then == "function" && N.then(ht, X)
        } catch (lt) {
            X(lt)
        } finally {
            P.T = z
        }
    }
    ,
    w.unstable_useCacheRefresh = function() {
        return P.H.useCacheRefresh()
    }
    ,
    w.use = function(d) {
        return P.H.use(d)
    }
    ,
    w.useActionState = function(d, z, H) {
        return P.H.useActionState(d, z, H)
    }
    ,
    w.useCallback = function(d, z) {
        return P.H.useCallback(d, z)
    }
    ,
    w.useContext = function(d) {
        return P.H.useContext(d)
    }
    ,
    w.useDebugValue = function() {}
    ,
    w.useDeferredValue = function(d, z) {
        return P.H.useDeferredValue(d, z)
    }
    ,
    w.useEffect = function(d, z, H) {
        var N = P.H;
        if (typeof H == "function")
            throw Error("useEffect CRUD overload is not enabled in this build of React.");
        return N.useEffect(d, z)
    }
    ,
    w.useId = function() {
        return P.H.useId()
    }
    ,
    w.useImperativeHandle = function(d, z, H) {
        return P.H.useImperativeHandle(d, z, H)
    }
    ,
    w.useInsertionEffect = function(d, z) {
        return P.H.useInsertionEffect(d, z)
    }
    ,
    w.useLayoutEffect = function(d, z) {
        return P.H.useLayoutEffect(d, z)
    }
    ,
    w.useMemo = function(d, z) {
        return P.H.useMemo(d, z)
    }
    ,
    w.useOptimistic = function(d, z) {
        return P.H.useOptimistic(d, z)
    }
    ,
    w.useReducer = function(d, z, H) {
        return P.H.useReducer(d, z, H)
    }
    ,
    w.useRef = function(d) {
        return P.H.useRef(d)
    }
    ,
    w.useState = function(d) {
        return P.H.useState(d)
    }
    ,
    w.useSyncExternalStore = function(d, z, H) {
        return P.H.useSyncExternalStore(d, z, H)
    }
    ,
    w.useTransition = function() {
        return P.H.useTransition()
    }
    ,
    w.version = "19.1.0",
    w
}
var gh;
function mf() {
    return gh || (gh = 1,
    ff.exports = sy()),
    ff.exports
}
var sf = {
    exports: {}
}
  , Xt = {};
var bh;
function ry() {
    if (bh)
        return Xt;
    bh = 1;
    var i = mf();
    function s(U) {
        var E = "https://react.dev/errors/" + U;
        if (1 < arguments.length) {
            E += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var R = 2; R < arguments.length; R++)
                E += "&args[]=" + encodeURIComponent(arguments[R])
        }
        return "Minified React error #" + U + "; visit " + E + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function h() {}
    var r = {
        d: {
            f: h,
            r: function() {
                throw Error(s(522))
            },
            D: h,
            C: h,
            L: h,
            m: h,
            X: h,
            S: h,
            M: h
        },
        p: 0,
        findDOMNode: null
    }
      , M = Symbol.for("react.portal");
    function x(U, E, R) {
        var J = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: M,
            key: J == null ? null : "" + J,
            children: U,
            containerInfo: E,
            implementation: R
        }
    }
    var j = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function D(U, E) {
        if (U === "font")
            return "";
        if (typeof E == "string")
            return E === "use-credentials" ? E : ""
    }
    return Xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r,
    Xt.createPortal = function(U, E) {
        var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!E || E.nodeType !== 1 && E.nodeType !== 9 && E.nodeType !== 11)
            throw Error(s(299));
        return x(U, E, null, R)
    }
    ,
    Xt.flushSync = function(U) {
        var E = j.T
          , R = r.p;
        try {
            if (j.T = null,
            r.p = 2,
            U)
                return U()
        } finally {
            j.T = E,
            r.p = R,
            r.d.f()
        }
    }
    ,
    Xt.preconnect = function(U, E) {
        typeof U == "string" && (E ? (E = E.crossOrigin,
        E = typeof E == "string" ? E === "use-credentials" ? E : "" : void 0) : E = null,
        r.d.C(U, E))
    }
    ,
    Xt.prefetchDNS = function(U) {
        typeof U == "string" && r.d.D(U)
    }
    ,
    Xt.preinit = function(U, E) {
        if (typeof U == "string" && E && typeof E.as == "string") {
            var R = E.as
              , J = D(R, E.crossOrigin)
              , V = typeof E.integrity == "string" ? E.integrity : void 0
              , nt = typeof E.fetchPriority == "string" ? E.fetchPriority : void 0;
            R === "style" ? r.d.S(U, typeof E.precedence == "string" ? E.precedence : void 0, {
                crossOrigin: J,
                integrity: V,
                fetchPriority: nt
            }) : R === "script" && r.d.X(U, {
                crossOrigin: J,
                integrity: V,
                fetchPriority: nt,
                nonce: typeof E.nonce == "string" ? E.nonce : void 0
            })
        }
    }
    ,
    Xt.preinitModule = function(U, E) {
        if (typeof U == "string")
            if (typeof E == "object" && E !== null) {
                if (E.as == null || E.as === "script") {
                    var R = D(E.as, E.crossOrigin);
                    r.d.M(U, {
                        crossOrigin: R,
                        integrity: typeof E.integrity == "string" ? E.integrity : void 0,
                        nonce: typeof E.nonce == "string" ? E.nonce : void 0
                    })
                }
            } else
                E == null && r.d.M(U)
    }
    ,
    Xt.preload = function(U, E) {
        if (typeof U == "string" && typeof E == "object" && E !== null && typeof E.as == "string") {
            var R = E.as
              , J = D(R, E.crossOrigin);
            r.d.L(U, R, {
                crossOrigin: J,
                integrity: typeof E.integrity == "string" ? E.integrity : void 0,
                nonce: typeof E.nonce == "string" ? E.nonce : void 0,
                type: typeof E.type == "string" ? E.type : void 0,
                fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0,
                referrerPolicy: typeof E.referrerPolicy == "string" ? E.referrerPolicy : void 0,
                imageSrcSet: typeof E.imageSrcSet == "string" ? E.imageSrcSet : void 0,
                imageSizes: typeof E.imageSizes == "string" ? E.imageSizes : void 0,
                media: typeof E.media == "string" ? E.media : void 0
            })
        }
    }
    ,
    Xt.preloadModule = function(U, E) {
        if (typeof U == "string")
            if (E) {
                var R = D(E.as, E.crossOrigin);
                r.d.m(U, {
                    as: typeof E.as == "string" && E.as !== "script" ? E.as : void 0,
                    crossOrigin: R,
                    integrity: typeof E.integrity == "string" ? E.integrity : void 0
                })
            } else
                r.d.m(U)
    }
    ,
    Xt.requestFormReset = function(U) {
        r.d.r(U)
    }
    ,
    Xt.unstable_batchedUpdates = function(U, E) {
        return U(E)
    }
    ,
    Xt.useFormState = function(U, E, R) {
        return j.H.useFormState(U, E, R)
    }
    ,
    Xt.useFormStatus = function() {
        return j.H.useHostTransitionStatus()
    }
    ,
    Xt.version = "19.1.0",
    Xt
}
var Sh;
function oy() {
    if (Sh)
        return sf.exports;
    Sh = 1;
    function i() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)
            } catch (s) {
                console.error(s)
            }
    }
    return i(),
    sf.exports = ry(),
    sf.exports
}
var ph;
function hy() {
    if (ph)
        return Su;
    ph = 1;
    var i = fy()
      , s = mf()
      , h = oy();
    function r(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var l = 2; l < arguments.length; l++)
                e += "&args[]=" + encodeURIComponent(arguments[l])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function M(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }
    function x(t) {
        var e = t
          , l = t;
        if (t.alternate)
            for (; e.return; )
                e = e.return;
        else {
            t = e;
            do
                e = t,
                (e.flags & 4098) !== 0 && (l = e.return),
                t = e.return;
            while (t)
        }
        return e.tag === 3 ? l : null
    }
    function j(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
            t !== null && (e = t.memoizedState)),
            e !== null)
                return e.dehydrated
        }
        return null
    }
    function D(t) {
        if (x(t) !== t)
            throw Error(r(188))
    }
    function U(t) {
        var e = t.alternate;
        if (!e) {
            if (e = x(t),
            e === null)
                throw Error(r(188));
            return e !== t ? null : t
        }
        for (var l = t, a = e; ; ) {
            var u = l.return;
            if (u === null)
                break;
            var n = u.alternate;
            if (n === null) {
                if (a = u.return,
                a !== null) {
                    l = a;
                    continue
                }
                break
            }
            if (u.child === n.child) {
                for (n = u.child; n; ) {
                    if (n === l)
                        return D(u),
                        t;
                    if (n === a)
                        return D(u),
                        e;
                    n = n.sibling
                }
                throw Error(r(188))
            }
            if (l.return !== a.return)
                l = u,
                a = n;
            else {
                for (var c = !1, f = u.child; f; ) {
                    if (f === l) {
                        c = !0,
                        l = u,
                        a = n;
                        break
                    }
                    if (f === a) {
                        c = !0,
                        a = u,
                        l = n;
                        break
                    }
                    f = f.sibling
                }
                if (!c) {
                    for (f = n.child; f; ) {
                        if (f === l) {
                            c = !0,
                            l = n,
                            a = u;
                            break
                        }
                        if (f === a) {
                            c = !0,
                            a = n,
                            l = u;
                            break
                        }
                        f = f.sibling
                    }
                    if (!c)
                        throw Error(r(189))
                }
            }
            if (l.alternate !== a)
                throw Error(r(190))
        }
        if (l.tag !== 3)
            throw Error(r(188));
        return l.stateNode.current === l ? t : e
    }
    function E(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t;
        for (t = t.child; t !== null; ) {
            if (e = E(t),
            e !== null)
                return e;
            t = t.sibling
        }
        return null
    }
    var R = Object.assign
      , J = Symbol.for("react.element")
      , V = Symbol.for("react.transitional.element")
      , nt = Symbol.for("react.portal")
      , F = Symbol.for("react.fragment")
      , $ = Symbol.for("react.strict_mode")
      , Z = Symbol.for("react.profiler")
      , yt = Symbol.for("react.provider")
      , it = Symbol.for("react.consumer")
      , mt = Symbol.for("react.context")
      , Dt = Symbol.for("react.forward_ref")
      , P = Symbol.for("react.suspense")
      , Ct = Symbol.for("react.suspense_list")
      , Wt = Symbol.for("react.memo")
      , Ft = Symbol.for("react.lazy")
      , pe = Symbol.for("react.activity")
      , jl = Symbol.for("react.memo_cache_sentinel")
      , xe = Symbol.iterator;
    function Bt(t) {
        return t === null || typeof t != "object" ? null : (t = xe && t[xe] || t["@@iterator"],
        typeof t == "function" ? t : null)
    }
    var vl = Symbol.for("react.client.reference");
    function ml(t) {
        if (t == null)
            return null;
        if (typeof t == "function")
            return t.$$typeof === vl ? null : t.displayName || t.name || null;
        if (typeof t == "string")
            return t;
        switch (t) {
        case F:
            return "Fragment";
        case Z:
            return "Profiler";
        case $:
            return "StrictMode";
        case P:
            return "Suspense";
        case Ct:
            return "SuspenseList";
        case pe:
            return "Activity"
        }
        if (typeof t == "object")
            switch (t.$$typeof) {
            case nt:
                return "Portal";
            case mt:
                return (t.displayName || "Context") + ".Provider";
            case it:
                return (t._context.displayName || "Context") + ".Consumer";
            case Dt:
                var e = t.render;
                return t = t.displayName,
                t || (t = e.displayName || e.name || "",
                t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"),
                t;
            case Wt:
                return e = t.displayName || null,
                e !== null ? e : ml(t.type) || "Memo";
            case Ft:
                e = t._payload,
                t = t._init;
                try {
                    return ml(t(e))
                } catch {}
            }
        return null
    }
    var Qt = Array.isArray
      , T = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , q = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ht = []
      , d = -1;
    function z(t) {
        return {
            current: t
        }
    }
    function H(t) {
        0 > d || (t.current = ht[d],
        ht[d] = null,
        d--)
    }
    function N(t, e) {
        d++,
        ht[d] = t.current,
        t.current = e
    }
    var Q = z(null)
      , lt = z(null)
      , K = z(null)
      , $t = z(null);
    function gt(t, e) {
        switch (N(K, e),
        N(lt, t),
        N(Q, null),
        e.nodeType) {
        case 9:
        case 11:
            t = (t = e.documentElement) && (t = t.namespaceURI) ? Go(t) : 0;
            break;
        default:
            if (t = e.tagName,
            e = e.namespaceURI)
                e = Go(e),
                t = Xo(e, t);
            else
                switch (t) {
                case "svg":
                    t = 1;
                    break;
                case "math":
                    t = 2;
                    break;
                default:
                    t = 0
                }
        }
        H(Q),
        N(Q, t)
    }
    function Ve() {
        H(Q),
        H(lt),
        H(K)
    }
    function Zn(t) {
        t.memoizedState !== null && N($t, t);
        var e = Q.current
          , l = Xo(e, t.type);
        e !== l && (N(lt, t),
        N(Q, l))
    }
    function Au(t) {
        lt.current === t && (H(Q),
        H(lt)),
        $t.current === t && (H($t),
        du._currentValue = X)
    }
    var Ln = Object.prototype.hasOwnProperty
      , Vn = i.unstable_scheduleCallback
      , Kn = i.unstable_cancelCallback
      , Bh = i.unstable_shouldYield
      , Qh = i.unstable_requestPaint
      , Te = i.unstable_now
      , Yh = i.unstable_getCurrentPriorityLevel
      , Sf = i.unstable_ImmediatePriority
      , pf = i.unstable_UserBlockingPriority
      , Eu = i.unstable_NormalPriority
      , Gh = i.unstable_LowPriority
      , Tf = i.unstable_IdlePriority
      , Xh = i.log
      , Zh = i.unstable_setDisableYieldValue
      , Ta = null
      , Pt = null;
    function Ke(t) {
        if (typeof Xh == "function" && Zh(t),
        Pt && typeof Pt.setStrictMode == "function")
            try {
                Pt.setStrictMode(Ta, t)
            } catch {}
    }
    var It = Math.clz32 ? Math.clz32 : Kh
      , Lh = Math.log
      , Vh = Math.LN2;
    function Kh(t) {
        return t >>>= 0,
        t === 0 ? 32 : 31 - (Lh(t) / Vh | 0) | 0
    }
    var Ou = 256
      , Mu = 4194304;
    function gl(t) {
        var e = t & 42;
        if (e !== 0)
            return e;
        switch (t & -t) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t & 4194048;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return t & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return t
        }
    }
    function zu(t, e, l) {
        var a = t.pendingLanes;
        if (a === 0)
            return 0;
        var u = 0
          , n = t.suspendedLanes
          , c = t.pingedLanes;
        t = t.warmLanes;
        var f = a & 134217727;
        return f !== 0 ? (a = f & ~n,
        a !== 0 ? u = gl(a) : (c &= f,
        c !== 0 ? u = gl(c) : l || (l = f & ~t,
        l !== 0 && (u = gl(l))))) : (f = a & ~n,
        f !== 0 ? u = gl(f) : c !== 0 ? u = gl(c) : l || (l = a & ~t,
        l !== 0 && (u = gl(l)))),
        u === 0 ? 0 : e !== 0 && e !== u && (e & n) === 0 && (n = u & -u,
        l = e & -e,
        n >= l || n === 32 && (l & 4194048) !== 0) ? e : u
    }
    function Aa(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }
    function wh(t, e) {
        switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return e + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Af() {
        var t = Ou;
        return Ou <<= 1,
        (Ou & 4194048) === 0 && (Ou = 256),
        t
    }
    function Ef() {
        var t = Mu;
        return Mu <<= 1,
        (Mu & 62914560) === 0 && (Mu = 4194304),
        t
    }
    function wn(t) {
        for (var e = [], l = 0; 31 > l; l++)
            e.push(t);
        return e
    }
    function Ea(t, e) {
        t.pendingLanes |= e,
        e !== 268435456 && (t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0)
    }
    function Jh(t, e, l, a, u, n) {
        var c = t.pendingLanes;
        t.pendingLanes = l,
        t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0,
        t.expiredLanes &= l,
        t.entangledLanes &= l,
        t.errorRecoveryDisabledLanes &= l,
        t.shellSuspendCounter = 0;
        var f = t.entanglements
          , o = t.expirationTimes
          , g = t.hiddenUpdates;
        for (l = c & ~l; 0 < l; ) {
            var p = 31 - It(l)
              , O = 1 << p;
            f[p] = 0,
            o[p] = -1;
            var b = g[p];
            if (b !== null)
                for (g[p] = null,
                p = 0; p < b.length; p++) {
                    var S = b[p];
                    S !== null && (S.lane &= -536870913)
                }
            l &= ~O
        }
        a !== 0 && Of(t, a, 0),
        n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(c & ~e))
    }
    function Of(t, e, l) {
        t.pendingLanes |= e,
        t.suspendedLanes &= ~e;
        var a = 31 - It(e);
        t.entangledLanes |= e,
        t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 4194090
    }
    function Mf(t, e) {
        var l = t.entangledLanes |= e;
        for (t = t.entanglements; l; ) {
            var a = 31 - It(l)
              , u = 1 << a;
            u & e | t[a] & e && (t[a] |= e),
            l &= ~u
        }
    }
    function Jn(t) {
        switch (t) {
        case 2:
            t = 1;
            break;
        case 8:
            t = 4;
            break;
        case 32:
            t = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            t = 128;
            break;
        case 268435456:
            t = 134217728;
            break;
        default:
            t = 0
        }
        return t
    }
    function kn(t) {
        return t &= -t,
        2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function zf() {
        var t = q.p;
        return t !== 0 ? t : (t = window.event,
        t === void 0 ? 32 : ih(t.type))
    }
    function kh(t, e) {
        var l = q.p;
        try {
            return q.p = t,
            e()
        } finally {
            q.p = l
        }
    }
    var we = Math.random().toString(36).slice(2)
      , Yt = "__reactFiber$" + we
      , Vt = "__reactProps$" + we
      , Cl = "__reactContainer$" + we
      , Wn = "__reactEvents$" + we
      , Wh = "__reactListeners$" + we
      , Fh = "__reactHandles$" + we
      , xf = "__reactResources$" + we
      , Oa = "__reactMarker$" + we;
    function Fn(t) {
        delete t[Yt],
        delete t[Vt],
        delete t[Wn],
        delete t[Wh],
        delete t[Fh]
    }
    function Bl(t) {
        var e = t[Yt];
        if (e)
            return e;
        for (var l = t.parentNode; l; ) {
            if (e = l[Cl] || l[Yt]) {
                if (l = e.alternate,
                e.child !== null || l !== null && l.child !== null)
                    for (t = Ko(t); t !== null; ) {
                        if (l = t[Yt])
                            return l;
                        t = Ko(t)
                    }
                return e
            }
            t = l,
            l = t.parentNode
        }
        return null
    }
    function Ql(t) {
        if (t = t[Yt] || t[Cl]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3)
                return t
        }
        return null
    }
    function Ma(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t.stateNode;
        throw Error(r(33))
    }
    function Yl(t) {
        var e = t[xf];
        return e || (e = t[xf] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        e
    }
    function _t(t) {
        t[Oa] = !0
    }
    var Df = new Set
      , _f = {};
    function bl(t, e) {
        Gl(t, e),
        Gl(t + "Capture", e)
    }
    function Gl(t, e) {
        for (_f[t] = e,
        t = 0; t < e.length; t++)
            Df.add(e[t])
    }
    var $h = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , Uf = {}
      , Rf = {};
    function Ph(t) {
        return Ln.call(Rf, t) ? !0 : Ln.call(Uf, t) ? !1 : $h.test(t) ? Rf[t] = !0 : (Uf[t] = !0,
        !1)
    }
    function xu(t, e, l) {
        if (Ph(e))
            if (l === null)
                t.removeAttribute(e);
            else {
                switch (typeof l) {
                case "undefined":
                case "function":
                case "symbol":
                    t.removeAttribute(e);
                    return;
                case "boolean":
                    var a = e.toLowerCase().slice(0, 5);
                    if (a !== "data-" && a !== "aria-") {
                        t.removeAttribute(e);
                        return
                    }
                }
                t.setAttribute(e, "" + l)
            }
    }
    function Du(t, e, l) {
        if (l === null)
            t.removeAttribute(e);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(e);
                return
            }
            t.setAttribute(e, "" + l)
        }
    }
    function De(t, e, l, a) {
        if (a === null)
            t.removeAttribute(l);
        else {
            switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(l);
                return
            }
            t.setAttributeNS(e, l, "" + a)
        }
    }
    var $n, Nf;
    function Xl(t) {
        if ($n === void 0)
            try {
                throw Error()
            } catch (l) {
                var e = l.stack.trim().match(/\n( *(at )?)/);
                $n = e && e[1] || "",
                Nf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + $n + t + Nf
    }
    var Pn = !1;
    function In(t, e) {
        if (!t || Pn)
            return "";
        Pn = !0;
        var l = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var O = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(O.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(O, [])
                                } catch (S) {
                                    var b = S
                                }
                                Reflect.construct(t, [], O)
                            } else {
                                try {
                                    O.call()
                                } catch (S) {
                                    b = S
                                }
                                t.call(O.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (S) {
                                b = S
                            }
                            (O = t()) && typeof O.catch == "function" && O.catch(function() {})
                        }
                    } catch (S) {
                        if (S && b && typeof S.stack == "string")
                            return [S.stack, b.stack]
                    }
                    return [null, null]
                }
            };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var u = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            u && u.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var n = a.DetermineComponentFrameRoot()
              , c = n[0]
              , f = n[1];
            if (c && f) {
                var o = c.split(`
`)
                  , g = f.split(`
`);
                for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
                    a++;
                for (; u < g.length && !g[u].includes("DetermineComponentFrameRoot"); )
                    u++;
                if (a === o.length || u === g.length)
                    for (a = o.length - 1,
                    u = g.length - 1; 1 <= a && 0 <= u && o[a] !== g[u]; )
                        u--;
                for (; 1 <= a && 0 <= u; a--,
                u--)
                    if (o[a] !== g[u]) {
                        if (a !== 1 || u !== 1)
                            do
                                if (a--,
                                u--,
                                0 > u || o[a] !== g[u]) {
                                    var p = `
` + o[a].replace(" at new ", " at ");
                                    return t.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", t.displayName)),
                                    p
                                }
                            while (1 <= a && 0 <= u);
                        break
                    }
            }
        } finally {
            Pn = !1,
            Error.prepareStackTrace = l
        }
        return (l = t ? t.displayName || t.name : "") ? Xl(l) : ""
    }
    function Ih(t) {
        switch (t.tag) {
        case 26:
        case 27:
        case 5:
            return Xl(t.type);
        case 16:
            return Xl("Lazy");
        case 13:
            return Xl("Suspense");
        case 19:
            return Xl("SuspenseList");
        case 0:
        case 15:
            return In(t.type, !1);
        case 11:
            return In(t.type.render, !1);
        case 1:
            return In(t.type, !0);
        case 31:
            return Xl("Activity");
        default:
            return ""
        }
    }
    function qf(t) {
        try {
            var e = "";
            do
                e += Ih(t),
                t = t.return;
            while (t);
            return e
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    function ce(t) {
        switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return t;
        case "object":
            return t;
        default:
            return ""
        }
    }
    function Hf(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }
    function td(t) {
        var e = Hf(t) ? "checked" : "value"
          , l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e)
          , a = "" + t[e];
        if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var u = l.get
              , n = l.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return u.call(this)
                },
                set: function(c) {
                    a = "" + c,
                    n.call(this, c)
                }
            }),
            Object.defineProperty(t, e, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return a
                },
                setValue: function(c) {
                    a = "" + c
                },
                stopTracking: function() {
                    t._valueTracker = null,
                    delete t[e]
                }
            }
        }
    }
    function _u(t) {
        t._valueTracker || (t._valueTracker = td(t))
    }
    function jf(t) {
        if (!t)
            return !1;
        var e = t._valueTracker;
        if (!e)
            return !0;
        var l = e.getValue()
          , a = "";
        return t && (a = Hf(t) ? t.checked ? "true" : "false" : t.value),
        t = a,
        t !== l ? (e.setValue(t),
        !0) : !1
    }
    function Uu(t) {
        if (t = t || (typeof document < "u" ? document : void 0),
        typeof t > "u")
            return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var ed = /[\n"\\]/g;
    function fe(t) {
        return t.replace(ed, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }
    function ti(t, e, l, a, u, n, c, f) {
        t.name = "",
        c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"),
        e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + ce(e)) : t.value !== "" + ce(e) && (t.value = "" + ce(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"),
        e != null ? ei(t, c, ce(e)) : l != null ? ei(t, c, ce(l)) : a != null && t.removeAttribute("value"),
        u == null && n != null && (t.defaultChecked = !!n),
        u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"),
        f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + ce(f) : t.removeAttribute("name")
    }
    function Cf(t, e, l, a, u, n, c, f) {
        if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n),
        e != null || l != null) {
            if (!(n !== "submit" && n !== "reset" || e != null))
                return;
            l = l != null ? "" + ce(l) : "",
            e = e != null ? "" + ce(e) : l,
            f || e === t.value || (t.value = e),
            t.defaultValue = e
        }
        a = a ?? u,
        a = typeof a != "function" && typeof a != "symbol" && !!a,
        t.checked = f ? t.checked : !!a,
        t.defaultChecked = !!a,
        c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c)
    }
    function ei(t, e, l) {
        e === "number" && Uu(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l)
    }
    function Zl(t, e, l, a) {
        if (t = t.options,
        e) {
            e = {};
            for (var u = 0; u < l.length; u++)
                e["$" + l[u]] = !0;
            for (l = 0; l < t.length; l++)
                u = e.hasOwnProperty("$" + t[l].value),
                t[l].selected !== u && (t[l].selected = u),
                u && a && (t[l].defaultSelected = !0)
        } else {
            for (l = "" + ce(l),
            e = null,
            u = 0; u < t.length; u++) {
                if (t[u].value === l) {
                    t[u].selected = !0,
                    a && (t[u].defaultSelected = !0);
                    return
                }
                e !== null || t[u].disabled || (e = t[u])
            }
            e !== null && (e.selected = !0)
        }
    }
    function Bf(t, e, l) {
        if (e != null && (e = "" + ce(e),
        e !== t.value && (t.value = e),
        l == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = l != null ? "" + ce(l) : ""
    }
    function Qf(t, e, l, a) {
        if (e == null) {
            if (a != null) {
                if (l != null)
                    throw Error(r(92));
                if (Qt(a)) {
                    if (1 < a.length)
                        throw Error(r(93));
                    a = a[0]
                }
                l = a
            }
            l == null && (l = ""),
            e = l
        }
        l = ce(e),
        t.defaultValue = l,
        a = t.textContent,
        a === l && a !== "" && a !== null && (t.value = a)
    }
    function Ll(t, e) {
        if (e) {
            var l = t.firstChild;
            if (l && l === t.lastChild && l.nodeType === 3) {
                l.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var ld = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Yf(t, e, l) {
        var a = e.indexOf("--") === 0;
        l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || ld.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px"
    }
    function Gf(t, e, l) {
        if (e != null && typeof e != "object")
            throw Error(r(62));
        if (t = t.style,
        l != null) {
            for (var a in l)
                !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
            for (var u in e)
                a = e[u],
                e.hasOwnProperty(u) && l[u] !== a && Yf(t, u, a)
        } else
            for (var n in e)
                e.hasOwnProperty(n) && Yf(t, n, e[n])
    }
    function li(t) {
        if (t.indexOf("-") === -1)
            return !1;
        switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var ad = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , ud = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Ru(t) {
        return ud.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    var ai = null;
    function ui(t) {
        return t = t.target || t.srcElement || window,
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
    }
    var Vl = null
      , Kl = null;
    function Xf(t) {
        var e = Ql(t);
        if (e && (t = e.stateNode)) {
            var l = t[Vt] || null;
            t: switch (t = e.stateNode,
            e.type) {
            case "input":
                if (ti(t, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name),
                e = l.name,
                l.type === "radio" && e != null) {
                    for (l = t; l.parentNode; )
                        l = l.parentNode;
                    for (l = l.querySelectorAll('input[name="' + fe("" + e) + '"][type="radio"]'),
                    e = 0; e < l.length; e++) {
                        var a = l[e];
                        if (a !== t && a.form === t.form) {
                            var u = a[Vt] || null;
                            if (!u)
                                throw Error(r(90));
                            ti(a, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name)
                        }
                    }
                    for (e = 0; e < l.length; e++)
                        a = l[e],
                        a.form === t.form && jf(a)
                }
                break t;
            case "textarea":
                Bf(t, l.value, l.defaultValue);
                break t;
            case "select":
                e = l.value,
                e != null && Zl(t, !!l.multiple, e, !1)
            }
        }
    }
    var ni = !1;
    function Zf(t, e, l) {
        if (ni)
            return t(e, l);
        ni = !0;
        try {
            var a = t(e);
            return a
        } finally {
            if (ni = !1,
            (Vl !== null || Kl !== null) && (gn(),
            Vl && (e = Vl,
            t = Kl,
            Kl = Vl = null,
            Xf(e),
            t)))
                for (e = 0; e < t.length; e++)
                    Xf(t[e])
        }
    }
    function za(t, e) {
        var l = t.stateNode;
        if (l === null)
            return null;
        var a = l[Vt] || null;
        if (a === null)
            return null;
        l = a[e];
        t: switch (e) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (a = !a.disabled) || (t = t.type,
            a = !(t === "button" || t === "input" || t === "select" || t === "textarea")),
            t = !a;
            break t;
        default:
            t = !1
        }
        if (t)
            return null;
        if (l && typeof l != "function")
            throw Error(r(231, e, typeof l));
        return l
    }
    var _e = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , ii = !1;
    if (_e)
        try {
            var xa = {};
            Object.defineProperty(xa, "passive", {
                get: function() {
                    ii = !0
                }
            }),
            window.addEventListener("test", xa, xa),
            window.removeEventListener("test", xa, xa)
        } catch {
            ii = !1
        }
    var Je = null
      , ci = null
      , Nu = null;
    function Lf() {
        if (Nu)
            return Nu;
        var t, e = ci, l = e.length, a, u = "value"in Je ? Je.value : Je.textContent, n = u.length;
        for (t = 0; t < l && e[t] === u[t]; t++)
            ;
        var c = l - t;
        for (a = 1; a <= c && e[l - a] === u[n - a]; a++)
            ;
        return Nu = u.slice(t, 1 < a ? 1 - a : void 0)
    }
    function qu(t) {
        var e = t.keyCode;
        return "charCode"in t ? (t = t.charCode,
        t === 0 && e === 13 && (t = 13)) : t = e,
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
    }
    function Hu() {
        return !0
    }
    function Vf() {
        return !1
    }
    function Kt(t) {
        function e(l, a, u, n, c) {
            this._reactName = l,
            this._targetInst = u,
            this.type = a,
            this.nativeEvent = n,
            this.target = c,
            this.currentTarget = null;
            for (var f in t)
                t.hasOwnProperty(f) && (l = t[f],
                this[f] = l ? l(n) : n[f]);
            return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Hu : Vf,
            this.isPropagationStopped = Vf,
            this
        }
        return R(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var l = this.nativeEvent;
                l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1),
                this.isDefaultPrevented = Hu)
            },
            stopPropagation: function() {
                var l = this.nativeEvent;
                l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
                this.isPropagationStopped = Hu)
            },
            persist: function() {},
            isPersistent: Hu
        }),
        e
    }
    var Sl = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(t) {
            return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, ju = Kt(Sl), Da = R({}, Sl, {
        view: 0,
        detail: 0
    }), nd = Kt(Da), fi, si, _a, Cu = R({}, Da, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: oi,
        button: 0,
        buttons: 0,
        relatedTarget: function(t) {
            return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function(t) {
            return "movementX"in t ? t.movementX : (t !== _a && (_a && t.type === "mousemove" ? (fi = t.screenX - _a.screenX,
            si = t.screenY - _a.screenY) : si = fi = 0,
            _a = t),
            fi)
        },
        movementY: function(t) {
            return "movementY"in t ? t.movementY : si
        }
    }), Kf = Kt(Cu), id = R({}, Cu, {
        dataTransfer: 0
    }), cd = Kt(id), fd = R({}, Da, {
        relatedTarget: 0
    }), ri = Kt(fd), sd = R({}, Sl, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), rd = Kt(sd), od = R({}, Sl, {
        clipboardData: function(t) {
            return "clipboardData"in t ? t.clipboardData : window.clipboardData
        }
    }), hd = Kt(od), dd = R({}, Sl, {
        data: 0
    }), wf = Kt(dd), yd = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, vd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, md = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function gd(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = md[t]) ? !!e[t] : !1
    }
    function oi() {
        return gd
    }
    var bd = R({}, Da, {
        key: function(t) {
            if (t.key) {
                var e = yd[t.key] || t.key;
                if (e !== "Unidentified")
                    return e
            }
            return t.type === "keypress" ? (t = qu(t),
            t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? vd[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: oi,
        charCode: function(t) {
            return t.type === "keypress" ? qu(t) : 0
        },
        keyCode: function(t) {
            return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function(t) {
            return t.type === "keypress" ? qu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
    })
      , Sd = Kt(bd)
      , pd = R({}, Cu, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , Jf = Kt(pd)
      , Td = R({}, Da, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: oi
    })
      , Ad = Kt(Td)
      , Ed = R({}, Sl, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , Od = Kt(Ed)
      , Md = R({}, Cu, {
        deltaX: function(t) {
            return "deltaX"in t ? t.deltaX : "wheelDeltaX"in t ? -t.wheelDeltaX : 0
        },
        deltaY: function(t) {
            return "deltaY"in t ? t.deltaY : "wheelDeltaY"in t ? -t.wheelDeltaY : "wheelDelta"in t ? -t.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , zd = Kt(Md)
      , xd = R({}, Sl, {
        newState: 0,
        oldState: 0
    })
      , Dd = Kt(xd)
      , _d = [9, 13, 27, 32]
      , hi = _e && "CompositionEvent"in window
      , Ua = null;
    _e && "documentMode"in document && (Ua = document.documentMode);
    var Ud = _e && "TextEvent"in window && !Ua
      , kf = _e && (!hi || Ua && 8 < Ua && 11 >= Ua)
      , Wf = " "
      , Ff = !1;
    function $f(t, e) {
        switch (t) {
        case "keyup":
            return _d.indexOf(e.keyCode) !== -1;
        case "keydown":
            return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Pf(t) {
        return t = t.detail,
        typeof t == "object" && "data"in t ? t.data : null
    }
    var wl = !1;
    function Rd(t, e) {
        switch (t) {
        case "compositionend":
            return Pf(e);
        case "keypress":
            return e.which !== 32 ? null : (Ff = !0,
            Wf);
        case "textInput":
            return t = e.data,
            t === Wf && Ff ? null : t;
        default:
            return null
        }
    }
    function Nd(t, e) {
        if (wl)
            return t === "compositionend" || !hi && $f(t, e) ? (t = Lf(),
            Nu = ci = Je = null,
            wl = !1,
            t) : null;
        switch (t) {
        case "paste":
            return null;
        case "keypress":
            if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                if (e.char && 1 < e.char.length)
                    return e.char;
                if (e.which)
                    return String.fromCharCode(e.which)
            }
            return null;
        case "compositionend":
            return kf && e.locale !== "ko" ? null : e.data;
        default:
            return null
        }
    }
    var qd = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function If(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!qd[t.type] : e === "textarea"
    }
    function ts(t, e, l, a) {
        Vl ? Kl ? Kl.push(a) : Kl = [a] : Vl = a,
        e = En(e, "onChange"),
        0 < e.length && (l = new ju("onChange","change",null,l,a),
        t.push({
            event: l,
            listeners: e
        }))
    }
    var Ra = null
      , Na = null;
    function Hd(t) {
        jo(t, 0)
    }
    function Bu(t) {
        var e = Ma(t);
        if (jf(e))
            return t
    }
    function es(t, e) {
        if (t === "change")
            return e
    }
    var ls = !1;
    if (_e) {
        var di;
        if (_e) {
            var yi = "oninput"in document;
            if (!yi) {
                var as = document.createElement("div");
                as.setAttribute("oninput", "return;"),
                yi = typeof as.oninput == "function"
            }
            di = yi
        } else
            di = !1;
        ls = di && (!document.documentMode || 9 < document.documentMode)
    }
    function us() {
        Ra && (Ra.detachEvent("onpropertychange", ns),
        Na = Ra = null)
    }
    function ns(t) {
        if (t.propertyName === "value" && Bu(Na)) {
            var e = [];
            ts(e, Na, t, ui(t)),
            Zf(Hd, e)
        }
    }
    function jd(t, e, l) {
        t === "focusin" ? (us(),
        Ra = e,
        Na = l,
        Ra.attachEvent("onpropertychange", ns)) : t === "focusout" && us()
    }
    function Cd(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown")
            return Bu(Na)
    }
    function Bd(t, e) {
        if (t === "click")
            return Bu(e)
    }
    function Qd(t, e) {
        if (t === "input" || t === "change")
            return Bu(e)
    }
    function Yd(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var te = typeof Object.is == "function" ? Object.is : Yd;
    function qa(t, e) {
        if (te(t, e))
            return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null)
            return !1;
        var l = Object.keys(t)
          , a = Object.keys(e);
        if (l.length !== a.length)
            return !1;
        for (a = 0; a < l.length; a++) {
            var u = l[a];
            if (!Ln.call(e, u) || !te(t[u], e[u]))
                return !1
        }
        return !0
    }
    function is(t) {
        for (; t && t.firstChild; )
            t = t.firstChild;
        return t
    }
    function cs(t, e) {
        var l = is(t);
        t = 0;
        for (var a; l; ) {
            if (l.nodeType === 3) {
                if (a = t + l.textContent.length,
                t <= e && a >= e)
                    return {
                        node: l,
                        offset: e - t
                    };
                t = a
            }
            t: {
                for (; l; ) {
                    if (l.nextSibling) {
                        l = l.nextSibling;
                        break t
                    }
                    l = l.parentNode
                }
                l = void 0
            }
            l = is(l)
        }
    }
    function fs(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? fs(t, e.parentNode) : "contains"in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }
    function ss(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = Uu(t.document); e instanceof t.HTMLIFrameElement; ) {
            try {
                var l = typeof e.contentWindow.location.href == "string"
            } catch {
                l = !1
            }
            if (l)
                t = e.contentWindow;
            else
                break;
            e = Uu(t.document)
        }
        return e
    }
    function vi(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var Gd = _e && "documentMode"in document && 11 >= document.documentMode
      , Jl = null
      , mi = null
      , Ha = null
      , gi = !1;
    function rs(t, e, l) {
        var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
        gi || Jl == null || Jl !== Uu(a) || (a = Jl,
        "selectionStart"in a && vi(a) ? a = {
            start: a.selectionStart,
            end: a.selectionEnd
        } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(),
        a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
        }),
        Ha && qa(Ha, a) || (Ha = a,
        a = En(mi, "onSelect"),
        0 < a.length && (e = new ju("onSelect","select",null,e,l),
        t.push({
            event: e,
            listeners: a
        }),
        e.target = Jl)))
    }
    function pl(t, e) {
        var l = {};
        return l[t.toLowerCase()] = e.toLowerCase(),
        l["Webkit" + t] = "webkit" + e,
        l["Moz" + t] = "moz" + e,
        l
    }
    var kl = {
        animationend: pl("Animation", "AnimationEnd"),
        animationiteration: pl("Animation", "AnimationIteration"),
        animationstart: pl("Animation", "AnimationStart"),
        transitionrun: pl("Transition", "TransitionRun"),
        transitionstart: pl("Transition", "TransitionStart"),
        transitioncancel: pl("Transition", "TransitionCancel"),
        transitionend: pl("Transition", "TransitionEnd")
    }
      , bi = {}
      , os = {};
    _e && (os = document.createElement("div").style,
    "AnimationEvent"in window || (delete kl.animationend.animation,
    delete kl.animationiteration.animation,
    delete kl.animationstart.animation),
    "TransitionEvent"in window || delete kl.transitionend.transition);
    function Tl(t) {
        if (bi[t])
            return bi[t];
        if (!kl[t])
            return t;
        var e = kl[t], l;
        for (l in e)
            if (e.hasOwnProperty(l) && l in os)
                return bi[t] = e[l];
        return t
    }
    var hs = Tl("animationend")
      , ds = Tl("animationiteration")
      , ys = Tl("animationstart")
      , Xd = Tl("transitionrun")
      , Zd = Tl("transitionstart")
      , Ld = Tl("transitioncancel")
      , vs = Tl("transitionend")
      , ms = new Map
      , Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Si.push("scrollEnd");
    function me(t, e) {
        ms.set(t, e),
        bl(e, [t])
    }
    var gs = new WeakMap;
    function se(t, e) {
        if (typeof t == "object" && t !== null) {
            var l = gs.get(t);
            return l !== void 0 ? l : (e = {
                value: t,
                source: e,
                stack: qf(e)
            },
            gs.set(t, e),
            e)
        }
        return {
            value: t,
            source: e,
            stack: qf(e)
        }
    }
    var re = []
      , Wl = 0
      , pi = 0;
    function Qu() {
        for (var t = Wl, e = pi = Wl = 0; e < t; ) {
            var l = re[e];
            re[e++] = null;
            var a = re[e];
            re[e++] = null;
            var u = re[e];
            re[e++] = null;
            var n = re[e];
            if (re[e++] = null,
            a !== null && u !== null) {
                var c = a.pending;
                c === null ? u.next = u : (u.next = c.next,
                c.next = u),
                a.pending = u
            }
            n !== 0 && bs(l, u, n)
        }
    }
    function Yu(t, e, l, a) {
        re[Wl++] = t,
        re[Wl++] = e,
        re[Wl++] = l,
        re[Wl++] = a,
        pi |= a,
        t.lanes |= a,
        t = t.alternate,
        t !== null && (t.lanes |= a)
    }
    function Ti(t, e, l, a) {
        return Yu(t, e, l, a),
        Gu(t)
    }
    function Fl(t, e) {
        return Yu(t, null, null, e),
        Gu(t)
    }
    function bs(t, e, l) {
        t.lanes |= l;
        var a = t.alternate;
        a !== null && (a.lanes |= l);
        for (var u = !1, n = t.return; n !== null; )
            n.childLanes |= l,
            a = n.alternate,
            a !== null && (a.childLanes |= l),
            n.tag === 22 && (t = n.stateNode,
            t === null || t._visibility & 1 || (u = !0)),
            t = n,
            n = n.return;
        return t.tag === 3 ? (n = t.stateNode,
        u && e !== null && (u = 31 - It(l),
        t = n.hiddenUpdates,
        a = t[u],
        a === null ? t[u] = [e] : a.push(e),
        e.lane = l | 536870912),
        n) : null
    }
    function Gu(t) {
        if (50 < nu)
            throw nu = 0,
            xc = null,
            Error(r(185));
        for (var e = t.return; e !== null; )
            t = e,
            e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var $l = {};
    function Vd(t, e, l, a) {
        this.tag = t,
        this.key = l,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = e,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = a,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function ee(t, e, l, a) {
        return new Vd(t,e,l,a)
    }
    function Ai(t) {
        return t = t.prototype,
        !(!t || !t.isReactComponent)
    }
    function Ue(t, e) {
        var l = t.alternate;
        return l === null ? (l = ee(t.tag, e, t.key, t.mode),
        l.elementType = t.elementType,
        l.type = t.type,
        l.stateNode = t.stateNode,
        l.alternate = t,
        t.alternate = l) : (l.pendingProps = e,
        l.type = t.type,
        l.flags = 0,
        l.subtreeFlags = 0,
        l.deletions = null),
        l.flags = t.flags & 65011712,
        l.childLanes = t.childLanes,
        l.lanes = t.lanes,
        l.child = t.child,
        l.memoizedProps = t.memoizedProps,
        l.memoizedState = t.memoizedState,
        l.updateQueue = t.updateQueue,
        e = t.dependencies,
        l.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        },
        l.sibling = t.sibling,
        l.index = t.index,
        l.ref = t.ref,
        l.refCleanup = t.refCleanup,
        l
    }
    function Ss(t, e) {
        t.flags &= 65011714;
        var l = t.alternate;
        return l === null ? (t.childLanes = 0,
        t.lanes = e,
        t.child = null,
        t.subtreeFlags = 0,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.updateQueue = null,
        t.dependencies = null,
        t.stateNode = null) : (t.childLanes = l.childLanes,
        t.lanes = l.lanes,
        t.child = l.child,
        t.subtreeFlags = 0,
        t.deletions = null,
        t.memoizedProps = l.memoizedProps,
        t.memoizedState = l.memoizedState,
        t.updateQueue = l.updateQueue,
        t.type = l.type,
        e = l.dependencies,
        t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }),
        t
    }
    function Xu(t, e, l, a, u, n) {
        var c = 0;
        if (a = t,
        typeof t == "function")
            Ai(t) && (c = 1);
        else if (typeof t == "string")
            c = w0(t, l, Q.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else
            t: switch (t) {
            case pe:
                return t = ee(31, l, e, u),
                t.elementType = pe,
                t.lanes = n,
                t;
            case F:
                return Al(l.children, u, n, e);
            case $:
                c = 8,
                u |= 24;
                break;
            case Z:
                return t = ee(12, l, e, u | 2),
                t.elementType = Z,
                t.lanes = n,
                t;
            case P:
                return t = ee(13, l, e, u),
                t.elementType = P,
                t.lanes = n,
                t;
            case Ct:
                return t = ee(19, l, e, u),
                t.elementType = Ct,
                t.lanes = n,
                t;
            default:
                if (typeof t == "object" && t !== null)
                    switch (t.$$typeof) {
                    case yt:
                    case mt:
                        c = 10;
                        break t;
                    case it:
                        c = 9;
                        break t;
                    case Dt:
                        c = 11;
                        break t;
                    case Wt:
                        c = 14;
                        break t;
                    case Ft:
                        c = 16,
                        a = null;
                        break t
                    }
                c = 29,
                l = Error(r(130, t === null ? "null" : typeof t, "")),
                a = null
            }
        return e = ee(c, l, e, u),
        e.elementType = t,
        e.type = a,
        e.lanes = n,
        e
    }
    function Al(t, e, l, a) {
        return t = ee(7, t, a, e),
        t.lanes = l,
        t
    }
    function Ei(t, e, l) {
        return t = ee(6, t, null, e),
        t.lanes = l,
        t
    }
    function Oi(t, e, l) {
        return e = ee(4, t.children !== null ? t.children : [], t.key, e),
        e.lanes = l,
        e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        },
        e
    }
    var Pl = []
      , Il = 0
      , Zu = null
      , Lu = 0
      , oe = []
      , he = 0
      , El = null
      , Re = 1
      , Ne = "";
    function Ol(t, e) {
        Pl[Il++] = Lu,
        Pl[Il++] = Zu,
        Zu = t,
        Lu = e
    }
    function ps(t, e, l) {
        oe[he++] = Re,
        oe[he++] = Ne,
        oe[he++] = El,
        El = t;
        var a = Re;
        t = Ne;
        var u = 32 - It(a) - 1;
        a &= ~(1 << u),
        l += 1;
        var n = 32 - It(e) + u;
        if (30 < n) {
            var c = u - u % 5;
            n = (a & (1 << c) - 1).toString(32),
            a >>= c,
            u -= c,
            Re = 1 << 32 - It(e) + u | l << u | a,
            Ne = n + t
        } else
            Re = 1 << n | l << u | a,
            Ne = t
    }
    function Mi(t) {
        t.return !== null && (Ol(t, 1),
        ps(t, 1, 0))
    }
    function zi(t) {
        for (; t === Zu; )
            Zu = Pl[--Il],
            Pl[Il] = null,
            Lu = Pl[--Il],
            Pl[Il] = null;
        for (; t === El; )
            El = oe[--he],
            oe[he] = null,
            Ne = oe[--he],
            oe[he] = null,
            Re = oe[--he],
            oe[he] = null
    }
    var Zt = null
      , pt = null
      , ut = !1
      , Ml = null
      , Ae = !1
      , xi = Error(r(519));
    function zl(t) {
        var e = Error(r(418, ""));
        throw Ba(se(e, t)),
        xi
    }
    function Ts(t) {
        var e = t.stateNode
          , l = t.type
          , a = t.memoizedProps;
        switch (e[Yt] = t,
        e[Vt] = a,
        l) {
        case "dialog":
            tt("cancel", e),
            tt("close", e);
            break;
        case "iframe":
        case "object":
        case "embed":
            tt("load", e);
            break;
        case "video":
        case "audio":
            for (l = 0; l < cu.length; l++)
                tt(cu[l], e);
            break;
        case "source":
            tt("error", e);
            break;
        case "img":
        case "image":
        case "link":
            tt("error", e),
            tt("load", e);
            break;
        case "details":
            tt("toggle", e);
            break;
        case "input":
            tt("invalid", e),
            Cf(e, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0),
            _u(e);
            break;
        case "select":
            tt("invalid", e);
            break;
        case "textarea":
            tt("invalid", e),
            Qf(e, a.value, a.defaultValue, a.children),
            _u(e)
        }
        l = a.children,
        typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Yo(e.textContent, l) ? (a.popover != null && (tt("beforetoggle", e),
        tt("toggle", e)),
        a.onScroll != null && tt("scroll", e),
        a.onScrollEnd != null && tt("scrollend", e),
        a.onClick != null && (e.onclick = On),
        e = !0) : e = !1,
        e || zl(t)
    }
    function As(t) {
        for (Zt = t.return; Zt; )
            switch (Zt.tag) {
            case 5:
            case 13:
                Ae = !1;
                return;
            case 27:
            case 3:
                Ae = !0;
                return;
            default:
                Zt = Zt.return
            }
    }
    function ja(t) {
        if (t !== Zt)
            return !1;
        if (!ut)
            return As(t),
            ut = !0,
            !1;
        var e = t.tag, l;
        if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type,
        l = !(l !== "form" && l !== "button") || Lc(t.type, t.memoizedProps)),
        l = !l),
        l && pt && zl(t),
        As(t),
        e === 13) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(r(317));
            t: {
                for (t = t.nextSibling,
                e = 0; t; ) {
                    if (t.nodeType === 8)
                        if (l = t.data,
                        l === "/$") {
                            if (e === 0) {
                                pt = be(t.nextSibling);
                                break t
                            }
                            e--
                        } else
                            l !== "$" && l !== "$!" && l !== "$?" || e++;
                    t = t.nextSibling
                }
                pt = null
            }
        } else
            e === 27 ? (e = pt,
            sl(t.type) ? (t = Jc,
            Jc = null,
            pt = t) : pt = e) : pt = Zt ? be(t.stateNode.nextSibling) : null;
        return !0
    }
    function Ca() {
        pt = Zt = null,
        ut = !1
    }
    function Es() {
        var t = Ml;
        return t !== null && (kt === null ? kt = t : kt.push.apply(kt, t),
        Ml = null),
        t
    }
    function Ba(t) {
        Ml === null ? Ml = [t] : Ml.push(t)
    }
    var Di = z(null)
      , xl = null
      , qe = null;
    function ke(t, e, l) {
        N(Di, e._currentValue),
        e._currentValue = l
    }
    function He(t) {
        t._currentValue = Di.current,
        H(Di)
    }
    function _i(t, e, l) {
        for (; t !== null; ) {
            var a = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e,
            a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
            t === l)
                break;
            t = t.return
        }
    }
    function Ui(t, e, l, a) {
        var u = t.child;
        for (u !== null && (u.return = t); u !== null; ) {
            var n = u.dependencies;
            if (n !== null) {
                var c = u.child;
                n = n.firstContext;
                t: for (; n !== null; ) {
                    var f = n;
                    n = u;
                    for (var o = 0; o < e.length; o++)
                        if (f.context === e[o]) {
                            n.lanes |= l,
                            f = n.alternate,
                            f !== null && (f.lanes |= l),
                            _i(n.return, l, t),
                            a || (c = null);
                            break t
                        }
                    n = f.next
                }
            } else if (u.tag === 18) {
                if (c = u.return,
                c === null)
                    throw Error(r(341));
                c.lanes |= l,
                n = c.alternate,
                n !== null && (n.lanes |= l),
                _i(c, l, t),
                c = null
            } else
                c = u.child;
            if (c !== null)
                c.return = u;
            else
                for (c = u; c !== null; ) {
                    if (c === t) {
                        c = null;
                        break
                    }
                    if (u = c.sibling,
                    u !== null) {
                        u.return = c.return,
                        c = u;
                        break
                    }
                    c = c.return
                }
            u = c
        }
    }
    function Qa(t, e, l, a) {
        t = null;
        for (var u = e, n = !1; u !== null; ) {
            if (!n) {
                if ((u.flags & 524288) !== 0)
                    n = !0;
                else if ((u.flags & 262144) !== 0)
                    break
            }
            if (u.tag === 10) {
                var c = u.alternate;
                if (c === null)
                    throw Error(r(387));
                if (c = c.memoizedProps,
                c !== null) {
                    var f = u.type;
                    te(u.pendingProps.value, c.value) || (t !== null ? t.push(f) : t = [f])
                }
            } else if (u === $t.current) {
                if (c = u.alternate,
                c === null)
                    throw Error(r(387));
                c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(du) : t = [du])
            }
            u = u.return
        }
        t !== null && Ui(e, t, l, a),
        e.flags |= 262144
    }
    function Vu(t) {
        for (t = t.firstContext; t !== null; ) {
            if (!te(t.context._currentValue, t.memoizedValue))
                return !0;
            t = t.next
        }
        return !1
    }
    function Dl(t) {
        xl = t,
        qe = null,
        t = t.dependencies,
        t !== null && (t.firstContext = null)
    }
    function Gt(t) {
        return Os(xl, t)
    }
    function Ku(t, e) {
        return xl === null && Dl(t),
        Os(t, e)
    }
    function Os(t, e) {
        var l = e._currentValue;
        if (e = {
            context: e,
            memoizedValue: l,
            next: null
        },
        qe === null) {
            if (t === null)
                throw Error(r(308));
            qe = e,
            t.dependencies = {
                lanes: 0,
                firstContext: e
            },
            t.flags |= 524288
        } else
            qe = qe.next = e;
        return l
    }
    var Kd = typeof AbortController < "u" ? AbortController : function() {
        var t = []
          , e = this.signal = {
            aborted: !1,
            addEventListener: function(l, a) {
                t.push(a)
            }
        };
        this.abort = function() {
            e.aborted = !0,
            t.forEach(function(l) {
                return l()
            })
        }
    }
      , wd = i.unstable_scheduleCallback
      , Jd = i.unstable_NormalPriority
      , zt = {
        $$typeof: mt,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Ri() {
        return {
            controller: new Kd,
            data: new Map,
            refCount: 0
        }
    }
    function Ya(t) {
        t.refCount--,
        t.refCount === 0 && wd(Jd, function() {
            t.controller.abort()
        })
    }
    var Ga = null
      , Ni = 0
      , ta = 0
      , ea = null;
    function kd(t, e) {
        if (Ga === null) {
            var l = Ga = [];
            Ni = 0,
            ta = Hc(),
            ea = {
                status: "pending",
                value: void 0,
                then: function(a) {
                    l.push(a)
                }
            }
        }
        return Ni++,
        e.then(Ms, Ms),
        e
    }
    function Ms() {
        if (--Ni === 0 && Ga !== null) {
            ea !== null && (ea.status = "fulfilled");
            var t = Ga;
            Ga = null,
            ta = 0,
            ea = null;
            for (var e = 0; e < t.length; e++)
                (0,
                t[e])()
        }
    }
    function Wd(t, e) {
        var l = []
          , a = {
            status: "pending",
            value: null,
            reason: null,
            then: function(u) {
                l.push(u)
            }
        };
        return t.then(function() {
            a.status = "fulfilled",
            a.value = e;
            for (var u = 0; u < l.length; u++)
                (0,
                l[u])(e)
        }, function(u) {
            for (a.status = "rejected",
            a.reason = u,
            u = 0; u < l.length; u++)
                (0,
                l[u])(void 0)
        }),
        a
    }
    var zs = T.S;
    T.S = function(t, e) {
        typeof e == "object" && e !== null && typeof e.then == "function" && kd(t, e),
        zs !== null && zs(t, e)
    }
    ;
    var _l = z(null);
    function qi() {
        var t = _l.current;
        return t !== null ? t : vt.pooledCache
    }
    function wu(t, e) {
        e === null ? N(_l, _l.current) : N(_l, e.pool)
    }
    function xs() {
        var t = qi();
        return t === null ? null : {
            parent: zt._currentValue,
            pool: t
        }
    }
    var Xa = Error(r(460))
      , Ds = Error(r(474))
      , Ju = Error(r(542))
      , Hi = {
        then: function() {}
    };
    function _s(t) {
        return t = t.status,
        t === "fulfilled" || t === "rejected"
    }
    function ku() {}
    function Us(t, e, l) {
        switch (l = t[l],
        l === void 0 ? t.push(e) : l !== e && (e.then(ku, ku),
        e = l),
        e.status) {
        case "fulfilled":
            return e.value;
        case "rejected":
            throw t = e.reason,
            Ns(t),
            t;
        default:
            if (typeof e.status == "string")
                e.then(ku, ku);
            else {
                if (t = vt,
                t !== null && 100 < t.shellSuspendCounter)
                    throw Error(r(482));
                t = e,
                t.status = "pending",
                t.then(function(a) {
                    if (e.status === "pending") {
                        var u = e;
                        u.status = "fulfilled",
                        u.value = a
                    }
                }, function(a) {
                    if (e.status === "pending") {
                        var u = e;
                        u.status = "rejected",
                        u.reason = a
                    }
                })
            }
            switch (e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason,
                Ns(t),
                t
            }
            throw Za = e,
            Xa
        }
    }
    var Za = null;
    function Rs() {
        if (Za === null)
            throw Error(r(459));
        var t = Za;
        return Za = null,
        t
    }
    function Ns(t) {
        if (t === Xa || t === Ju)
            throw Error(r(483))
    }
    var We = !1;
    function ji(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Ci(t, e) {
        t = t.updateQueue,
        e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }
    function Fe(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function $e(t, e, l) {
        var a = t.updateQueue;
        if (a === null)
            return null;
        if (a = a.shared,
        (ct & 2) !== 0) {
            var u = a.pending;
            return u === null ? e.next = e : (e.next = u.next,
            u.next = e),
            a.pending = e,
            e = Gu(t),
            bs(t, null, l),
            e
        }
        return Yu(t, a, e, l),
        Gu(t)
    }
    function La(t, e, l) {
        if (e = e.updateQueue,
        e !== null && (e = e.shared,
        (l & 4194048) !== 0)) {
            var a = e.lanes;
            a &= t.pendingLanes,
            l |= a,
            e.lanes = l,
            Mf(t, l)
        }
    }
    function Bi(t, e) {
        var l = t.updateQueue
          , a = t.alternate;
        if (a !== null && (a = a.updateQueue,
        l === a)) {
            var u = null
              , n = null;
            if (l = l.firstBaseUpdate,
            l !== null) {
                do {
                    var c = {
                        lane: l.lane,
                        tag: l.tag,
                        payload: l.payload,
                        callback: null,
                        next: null
                    };
                    n === null ? u = n = c : n = n.next = c,
                    l = l.next
                } while (l !== null);
                n === null ? u = n = e : n = n.next = e
            } else
                u = n = e;
            l = {
                baseState: a.baseState,
                firstBaseUpdate: u,
                lastBaseUpdate: n,
                shared: a.shared,
                callbacks: a.callbacks
            },
            t.updateQueue = l;
            return
        }
        t = l.lastBaseUpdate,
        t === null ? l.firstBaseUpdate = e : t.next = e,
        l.lastBaseUpdate = e
    }
    var Qi = !1;
    function Va() {
        if (Qi) {
            var t = ea;
            if (t !== null)
                throw t
        }
    }
    function Ka(t, e, l, a) {
        Qi = !1;
        var u = t.updateQueue;
        We = !1;
        var n = u.firstBaseUpdate
          , c = u.lastBaseUpdate
          , f = u.shared.pending;
        if (f !== null) {
            u.shared.pending = null;
            var o = f
              , g = o.next;
            o.next = null,
            c === null ? n = g : c.next = g,
            c = o;
            var p = t.alternate;
            p !== null && (p = p.updateQueue,
            f = p.lastBaseUpdate,
            f !== c && (f === null ? p.firstBaseUpdate = g : f.next = g,
            p.lastBaseUpdate = o))
        }
        if (n !== null) {
            var O = u.baseState;
            c = 0,
            p = g = o = null,
            f = n;
            do {
                var b = f.lane & -536870913
                  , S = b !== f.lane;
                if (S ? (et & b) === b : (a & b) === b) {
                    b !== 0 && b === ta && (Qi = !0),
                    p !== null && (p = p.next = {
                        lane: 0,
                        tag: f.tag,
                        payload: f.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var L = t
                          , Y = f;
                        b = e;
                        var ot = l;
                        switch (Y.tag) {
                        case 1:
                            if (L = Y.payload,
                            typeof L == "function") {
                                O = L.call(ot, O, b);
                                break t
                            }
                            O = L;
                            break t;
                        case 3:
                            L.flags = L.flags & -65537 | 128;
                        case 0:
                            if (L = Y.payload,
                            b = typeof L == "function" ? L.call(ot, O, b) : L,
                            b == null)
                                break t;
                            O = R({}, O, b);
                            break t;
                        case 2:
                            We = !0
                        }
                    }
                    b = f.callback,
                    b !== null && (t.flags |= 64,
                    S && (t.flags |= 8192),
                    S = u.callbacks,
                    S === null ? u.callbacks = [b] : S.push(b))
                } else
                    S = {
                        lane: b,
                        tag: f.tag,
                        payload: f.payload,
                        callback: f.callback,
                        next: null
                    },
                    p === null ? (g = p = S,
                    o = O) : p = p.next = S,
                    c |= b;
                if (f = f.next,
                f === null) {
                    if (f = u.shared.pending,
                    f === null)
                        break;
                    S = f,
                    f = S.next,
                    S.next = null,
                    u.lastBaseUpdate = S,
                    u.shared.pending = null
                }
            } while (!0);
            p === null && (o = O),
            u.baseState = o,
            u.firstBaseUpdate = g,
            u.lastBaseUpdate = p,
            n === null && (u.shared.lanes = 0),
            nl |= c,
            t.lanes = c,
            t.memoizedState = O
        }
    }
    function qs(t, e) {
        if (typeof t != "function")
            throw Error(r(191, t));
        t.call(e)
    }
    function Hs(t, e) {
        var l = t.callbacks;
        if (l !== null)
            for (t.callbacks = null,
            t = 0; t < l.length; t++)
                qs(l[t], e)
    }
    var la = z(null)
      , Wu = z(0);
    function js(t, e) {
        t = Xe,
        N(Wu, t),
        N(la, e),
        Xe = t | e.baseLanes
    }
    function Yi() {
        N(Wu, Xe),
        N(la, la.current)
    }
    function Gi() {
        Xe = Wu.current,
        H(la),
        H(Wu)
    }
    var Pe = 0
      , k = null
      , st = null
      , Ot = null
      , Fu = !1
      , aa = !1
      , Ul = !1
      , $u = 0
      , wa = 0
      , ua = null
      , Fd = 0;
    function At() {
        throw Error(r(321))
    }
    function Xi(t, e) {
        if (e === null)
            return !1;
        for (var l = 0; l < e.length && l < t.length; l++)
            if (!te(t[l], e[l]))
                return !1;
        return !0
    }
    function Zi(t, e, l, a, u, n) {
        return Pe = n,
        k = e,
        e.memoizedState = null,
        e.updateQueue = null,
        e.lanes = 0,
        T.H = t === null || t.memoizedState === null ? br : Sr,
        Ul = !1,
        n = l(a, u),
        Ul = !1,
        aa && (n = Bs(e, l, a, u)),
        Cs(t),
        n
    }
    function Cs(t) {
        T.H = an;
        var e = st !== null && st.next !== null;
        if (Pe = 0,
        Ot = st = k = null,
        Fu = !1,
        wa = 0,
        ua = null,
        e)
            throw Error(r(300));
        t === null || Ut || (t = t.dependencies,
        t !== null && Vu(t) && (Ut = !0))
    }
    function Bs(t, e, l, a) {
        k = t;
        var u = 0;
        do {
            if (aa && (ua = null),
            wa = 0,
            aa = !1,
            25 <= u)
                throw Error(r(301));
            if (u += 1,
            Ot = st = null,
            t.updateQueue != null) {
                var n = t.updateQueue;
                n.lastEffect = null,
                n.events = null,
                n.stores = null,
                n.memoCache != null && (n.memoCache.index = 0)
            }
            T.H = a0,
            n = e(l, a)
        } while (aa);
        return n
    }
    function $d() {
        var t = T.H
          , e = t.useState()[0];
        return e = typeof e.then == "function" ? Ja(e) : e,
        t = t.useState()[0],
        (st !== null ? st.memoizedState : null) !== t && (k.flags |= 1024),
        e
    }
    function Li() {
        var t = $u !== 0;
        return $u = 0,
        t
    }
    function Vi(t, e, l) {
        e.updateQueue = t.updateQueue,
        e.flags &= -2053,
        t.lanes &= ~l
    }
    function Ki(t) {
        if (Fu) {
            for (t = t.memoizedState; t !== null; ) {
                var e = t.queue;
                e !== null && (e.pending = null),
                t = t.next
            }
            Fu = !1
        }
        Pe = 0,
        Ot = st = k = null,
        aa = !1,
        wa = $u = 0,
        ua = null
    }
    function wt() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ot === null ? k.memoizedState = Ot = t : Ot = Ot.next = t,
        Ot
    }
    function Mt() {
        if (st === null) {
            var t = k.alternate;
            t = t !== null ? t.memoizedState : null
        } else
            t = st.next;
        var e = Ot === null ? k.memoizedState : Ot.next;
        if (e !== null)
            Ot = e,
            st = t;
        else {
            if (t === null)
                throw k.alternate === null ? Error(r(467)) : Error(r(310));
            st = t,
            t = {
                memoizedState: st.memoizedState,
                baseState: st.baseState,
                baseQueue: st.baseQueue,
                queue: st.queue,
                next: null
            },
            Ot === null ? k.memoizedState = Ot = t : Ot = Ot.next = t
        }
        return Ot
    }
    function wi() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function Ja(t) {
        var e = wa;
        return wa += 1,
        ua === null && (ua = []),
        t = Us(ua, t, e),
        e = k,
        (Ot === null ? e.memoizedState : Ot.next) === null && (e = e.alternate,
        T.H = e === null || e.memoizedState === null ? br : Sr),
        t
    }
    function Pu(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function")
                return Ja(t);
            if (t.$$typeof === mt)
                return Gt(t)
        }
        throw Error(r(438, String(t)))
    }
    function Ji(t) {
        var e = null
          , l = k.updateQueue;
        if (l !== null && (e = l.memoCache),
        e == null) {
            var a = k.alternate;
            a !== null && (a = a.updateQueue,
            a !== null && (a = a.memoCache,
            a != null && (e = {
                data: a.data.map(function(u) {
                    return u.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
            data: [],
            index: 0
        }),
        l === null && (l = wi(),
        k.updateQueue = l),
        l.memoCache = e,
        l = e.data[e.index],
        l === void 0)
            for (l = e.data[e.index] = Array(t),
            a = 0; a < t; a++)
                l[a] = jl;
        return e.index++,
        l
    }
    function je(t, e) {
        return typeof e == "function" ? e(t) : e
    }
    function Iu(t) {
        var e = Mt();
        return ki(e, st, t)
    }
    function ki(t, e, l) {
        var a = t.queue;
        if (a === null)
            throw Error(r(311));
        a.lastRenderedReducer = l;
        var u = t.baseQueue
          , n = a.pending;
        if (n !== null) {
            if (u !== null) {
                var c = u.next;
                u.next = n.next,
                n.next = c
            }
            e.baseQueue = u = n,
            a.pending = null
        }
        if (n = t.baseState,
        u === null)
            t.memoizedState = n;
        else {
            e = u.next;
            var f = c = null
              , o = null
              , g = e
              , p = !1;
            do {
                var O = g.lane & -536870913;
                if (O !== g.lane ? (et & O) === O : (Pe & O) === O) {
                    var b = g.revertLane;
                    if (b === 0)
                        o !== null && (o = o.next = {
                            lane: 0,
                            revertLane: 0,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        }),
                        O === ta && (p = !0);
                    else if ((Pe & b) === b) {
                        g = g.next,
                        b === ta && (p = !0);
                        continue
                    } else
                        O = {
                            lane: 0,
                            revertLane: g.revertLane,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        },
                        o === null ? (f = o = O,
                        c = n) : o = o.next = O,
                        k.lanes |= b,
                        nl |= b;
                    O = g.action,
                    Ul && l(n, O),
                    n = g.hasEagerState ? g.eagerState : l(n, O)
                } else
                    b = {
                        lane: O,
                        revertLane: g.revertLane,
                        action: g.action,
                        hasEagerState: g.hasEagerState,
                        eagerState: g.eagerState,
                        next: null
                    },
                    o === null ? (f = o = b,
                    c = n) : o = o.next = b,
                    k.lanes |= O,
                    nl |= O;
                g = g.next
            } while (g !== null && g !== e);
            if (o === null ? c = n : o.next = f,
            !te(n, t.memoizedState) && (Ut = !0,
            p && (l = ea,
            l !== null)))
                throw l;
            t.memoizedState = n,
            t.baseState = c,
            t.baseQueue = o,
            a.lastRenderedState = n
        }
        return u === null && (a.lanes = 0),
        [t.memoizedState, a.dispatch]
    }
    function Wi(t) {
        var e = Mt()
          , l = e.queue;
        if (l === null)
            throw Error(r(311));
        l.lastRenderedReducer = t;
        var a = l.dispatch
          , u = l.pending
          , n = e.memoizedState;
        if (u !== null) {
            l.pending = null;
            var c = u = u.next;
            do
                n = t(n, c.action),
                c = c.next;
            while (c !== u);
            te(n, e.memoizedState) || (Ut = !0),
            e.memoizedState = n,
            e.baseQueue === null && (e.baseState = n),
            l.lastRenderedState = n
        }
        return [n, a]
    }
    function Qs(t, e, l) {
        var a = k
          , u = Mt()
          , n = ut;
        if (n) {
            if (l === void 0)
                throw Error(r(407));
            l = l()
        } else
            l = e();
        var c = !te((st || u).memoizedState, l);
        c && (u.memoizedState = l,
        Ut = !0),
        u = u.queue;
        var f = Xs.bind(null, a, u, t);
        if (ka(2048, 8, f, [t]),
        u.getSnapshot !== e || c || Ot !== null && Ot.memoizedState.tag & 1) {
            if (a.flags |= 2048,
            na(9, tn(), Gs.bind(null, a, u, l, e), null),
            vt === null)
                throw Error(r(349));
            n || (Pe & 124) !== 0 || Ys(a, e, l)
        }
        return l
    }
    function Ys(t, e, l) {
        t.flags |= 16384,
        t = {
            getSnapshot: e,
            value: l
        },
        e = k.updateQueue,
        e === null ? (e = wi(),
        k.updateQueue = e,
        e.stores = [t]) : (l = e.stores,
        l === null ? e.stores = [t] : l.push(t))
    }
    function Gs(t, e, l, a) {
        e.value = l,
        e.getSnapshot = a,
        Zs(e) && Ls(t)
    }
    function Xs(t, e, l) {
        return l(function() {
            Zs(e) && Ls(t)
        })
    }
    function Zs(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var l = e();
            return !te(t, l)
        } catch {
            return !0
        }
    }
    function Ls(t) {
        var e = Fl(t, 2);
        e !== null && ie(e, t, 2)
    }
    function Fi(t) {
        var e = wt();
        if (typeof t == "function") {
            var l = t;
            if (t = l(),
            Ul) {
                Ke(!0);
                try {
                    l()
                } finally {
                    Ke(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t,
        e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: je,
            lastRenderedState: t
        },
        e
    }
    function Vs(t, e, l, a) {
        return t.baseState = l,
        ki(t, st, typeof a == "function" ? a : je)
    }
    function Pd(t, e, l, a, u) {
        if (ln(t))
            throw Error(r(485));
        if (t = e.action,
        t !== null) {
            var n = {
                payload: u,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(c) {
                    n.listeners.push(c)
                }
            };
            T.T !== null ? l(!0) : n.isTransition = !1,
            a(n),
            l = e.pending,
            l === null ? (n.next = e.pending = n,
            Ks(e, n)) : (n.next = l.next,
            e.pending = l.next = n)
        }
    }
    function Ks(t, e) {
        var l = e.action
          , a = e.payload
          , u = t.state;
        if (e.isTransition) {
            var n = T.T
              , c = {};
            T.T = c;
            try {
                var f = l(u, a)
                  , o = T.S;
                o !== null && o(c, f),
                ws(t, e, f)
            } catch (g) {
                $i(t, e, g)
            } finally {
                T.T = n
            }
        } else
            try {
                n = l(u, a),
                ws(t, e, n)
            } catch (g) {
                $i(t, e, g)
            }
    }
    function ws(t, e, l) {
        l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function(a) {
            Js(t, e, a)
        }, function(a) {
            return $i(t, e, a)
        }) : Js(t, e, l)
    }
    function Js(t, e, l) {
        e.status = "fulfilled",
        e.value = l,
        ks(e),
        t.state = l,
        e = t.pending,
        e !== null && (l = e.next,
        l === e ? t.pending = null : (l = l.next,
        e.next = l,
        Ks(t, l)))
    }
    function $i(t, e, l) {
        var a = t.pending;
        if (t.pending = null,
        a !== null) {
            a = a.next;
            do
                e.status = "rejected",
                e.reason = l,
                ks(e),
                e = e.next;
            while (e !== a)
        }
        t.action = null
    }
    function ks(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)
            (0,
            t[e])()
    }
    function Ws(t, e) {
        return e
    }
    function Fs(t, e) {
        if (ut) {
            var l = vt.formState;
            if (l !== null) {
                t: {
                    var a = k;
                    if (ut) {
                        if (pt) {
                            e: {
                                for (var u = pt, n = Ae; u.nodeType !== 8; ) {
                                    if (!n) {
                                        u = null;
                                        break e
                                    }
                                    if (u = be(u.nextSibling),
                                    u === null) {
                                        u = null;
                                        break e
                                    }
                                }
                                n = u.data,
                                u = n === "F!" || n === "F" ? u : null
                            }
                            if (u) {
                                pt = be(u.nextSibling),
                                a = u.data === "F!";
                                break t
                            }
                        }
                        zl(a)
                    }
                    a = !1
                }
                a && (e = l[0])
            }
        }
        return l = wt(),
        l.memoizedState = l.baseState = e,
        a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ws,
            lastRenderedState: e
        },
        l.queue = a,
        l = vr.bind(null, k, a),
        a.dispatch = l,
        a = Fi(!1),
        n = lc.bind(null, k, !1, a.queue),
        a = wt(),
        u = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        },
        a.queue = u,
        l = Pd.bind(null, k, u, n, l),
        u.dispatch = l,
        a.memoizedState = t,
        [e, l, !1]
    }
    function $s(t) {
        var e = Mt();
        return Ps(e, st, t)
    }
    function Ps(t, e, l) {
        if (e = ki(t, e, Ws)[0],
        t = Iu(je)[0],
        typeof e == "object" && e !== null && typeof e.then == "function")
            try {
                var a = Ja(e)
            } catch (c) {
                throw c === Xa ? Ju : c
            }
        else
            a = e;
        e = Mt();
        var u = e.queue
          , n = u.dispatch;
        return l !== e.memoizedState && (k.flags |= 2048,
        na(9, tn(), Id.bind(null, u, l), null)),
        [a, n, t]
    }
    function Id(t, e) {
        t.action = e
    }
    function Is(t) {
        var e = Mt()
          , l = st;
        if (l !== null)
            return Ps(e, l, t);
        Mt(),
        e = e.memoizedState,
        l = Mt();
        var a = l.queue.dispatch;
        return l.memoizedState = t,
        [e, a, !1]
    }
    function na(t, e, l, a) {
        return t = {
            tag: t,
            create: l,
            deps: a,
            inst: e,
            next: null
        },
        e = k.updateQueue,
        e === null && (e = wi(),
        k.updateQueue = e),
        l = e.lastEffect,
        l === null ? e.lastEffect = t.next = t : (a = l.next,
        l.next = t,
        t.next = a,
        e.lastEffect = t),
        t
    }
    function tn() {
        return {
            destroy: void 0,
            resource: void 0
        }
    }
    function tr() {
        return Mt().memoizedState
    }
    function en(t, e, l, a) {
        var u = wt();
        a = a === void 0 ? null : a,
        k.flags |= t,
        u.memoizedState = na(1 | e, tn(), l, a)
    }
    function ka(t, e, l, a) {
        var u = Mt();
        a = a === void 0 ? null : a;
        var n = u.memoizedState.inst;
        st !== null && a !== null && Xi(a, st.memoizedState.deps) ? u.memoizedState = na(e, n, l, a) : (k.flags |= t,
        u.memoizedState = na(1 | e, n, l, a))
    }
    function er(t, e) {
        en(8390656, 8, t, e)
    }
    function lr(t, e) {
        ka(2048, 8, t, e)
    }
    function ar(t, e) {
        return ka(4, 2, t, e)
    }
    function ur(t, e) {
        return ka(4, 4, t, e)
    }
    function nr(t, e) {
        if (typeof e == "function") {
            t = t();
            var l = e(t);
            return function() {
                typeof l == "function" ? l() : e(null)
            }
        }
        if (e != null)
            return t = t(),
            e.current = t,
            function() {
                e.current = null
            }
    }
    function ir(t, e, l) {
        l = l != null ? l.concat([t]) : null,
        ka(4, 4, nr.bind(null, e, t), l)
    }
    function Pi() {}
    function cr(t, e) {
        var l = Mt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        return e !== null && Xi(e, a[1]) ? a[0] : (l.memoizedState = [t, e],
        t)
    }
    function fr(t, e) {
        var l = Mt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        if (e !== null && Xi(e, a[1]))
            return a[0];
        if (a = t(),
        Ul) {
            Ke(!0);
            try {
                t()
            } finally {
                Ke(!1)
            }
        }
        return l.memoizedState = [a, e],
        a
    }
    function Ii(t, e, l) {
        return l === void 0 || (Pe & 1073741824) !== 0 ? t.memoizedState = e : (t.memoizedState = l,
        t = oo(),
        k.lanes |= t,
        nl |= t,
        l)
    }
    function sr(t, e, l, a) {
        return te(l, e) ? l : la.current !== null ? (t = Ii(t, l, a),
        te(t, e) || (Ut = !0),
        t) : (Pe & 42) === 0 ? (Ut = !0,
        t.memoizedState = l) : (t = oo(),
        k.lanes |= t,
        nl |= t,
        e)
    }
    function rr(t, e, l, a, u) {
        var n = q.p;
        q.p = n !== 0 && 8 > n ? n : 8;
        var c = T.T
          , f = {};
        T.T = f,
        lc(t, !1, e, l);
        try {
            var o = u()
              , g = T.S;
            if (g !== null && g(f, o),
            o !== null && typeof o == "object" && typeof o.then == "function") {
                var p = Wd(o, a);
                Wa(t, e, p, ne(t))
            } else
                Wa(t, e, a, ne(t))
        } catch (O) {
            Wa(t, e, {
                then: function() {},
                status: "rejected",
                reason: O
            }, ne())
        } finally {
            q.p = n,
            T.T = c
        }
    }
    function t0() {}
    function tc(t, e, l, a) {
        if (t.tag !== 5)
            throw Error(r(476));
        var u = or(t).queue;
        rr(t, u, e, X, l === null ? t0 : function() {
            return hr(t),
            l(a)
        }
        )
    }
    function or(t) {
        var e = t.memoizedState;
        if (e !== null)
            return e;
        e = {
            memoizedState: X,
            baseState: X,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: je,
                lastRenderedState: X
            },
            next: null
        };
        var l = {};
        return e.next = {
            memoizedState: l,
            baseState: l,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: je,
                lastRenderedState: l
            },
            next: null
        },
        t.memoizedState = e,
        t = t.alternate,
        t !== null && (t.memoizedState = e),
        e
    }
    function hr(t) {
        var e = or(t).next.queue;
        Wa(t, e, {}, ne())
    }
    function ec() {
        return Gt(du)
    }
    function dr() {
        return Mt().memoizedState
    }
    function yr() {
        return Mt().memoizedState
    }
    function e0(t) {
        for (var e = t.return; e !== null; ) {
            switch (e.tag) {
            case 24:
            case 3:
                var l = ne();
                t = Fe(l);
                var a = $e(e, t, l);
                a !== null && (ie(a, e, l),
                La(a, e, l)),
                e = {
                    cache: Ri()
                },
                t.payload = e;
                return
            }
            e = e.return
        }
    }
    function l0(t, e, l) {
        var a = ne();
        l = {
            lane: a,
            revertLane: 0,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        ln(t) ? mr(e, l) : (l = Ti(t, e, l, a),
        l !== null && (ie(l, t, a),
        gr(l, e, a)))
    }
    function vr(t, e, l) {
        var a = ne();
        Wa(t, e, l, a)
    }
    function Wa(t, e, l, a) {
        var u = {
            lane: a,
            revertLane: 0,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (ln(t))
            mr(e, u);
        else {
            var n = t.alternate;
            if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = e.lastRenderedReducer,
            n !== null))
                try {
                    var c = e.lastRenderedState
                      , f = n(c, l);
                    if (u.hasEagerState = !0,
                    u.eagerState = f,
                    te(f, c))
                        return Yu(t, e, u, 0),
                        vt === null && Qu(),
                        !1
                } catch {}
            if (l = Ti(t, e, u, a),
            l !== null)
                return ie(l, t, a),
                gr(l, e, a),
                !0
        }
        return !1
    }
    function lc(t, e, l, a) {
        if (a = {
            lane: 2,
            revertLane: Hc(),
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        ln(t)) {
            if (e)
                throw Error(r(479))
        } else
            e = Ti(t, l, a, 2),
            e !== null && ie(e, t, 2)
    }
    function ln(t) {
        var e = t.alternate;
        return t === k || e !== null && e === k
    }
    function mr(t, e) {
        aa = Fu = !0;
        var l = t.pending;
        l === null ? e.next = e : (e.next = l.next,
        l.next = e),
        t.pending = e
    }
    function gr(t, e, l) {
        if ((l & 4194048) !== 0) {
            var a = e.lanes;
            a &= t.pendingLanes,
            l |= a,
            e.lanes = l,
            Mf(t, l)
        }
    }
    var an = {
        readContext: Gt,
        use: Pu,
        useCallback: At,
        useContext: At,
        useEffect: At,
        useImperativeHandle: At,
        useLayoutEffect: At,
        useInsertionEffect: At,
        useMemo: At,
        useReducer: At,
        useRef: At,
        useState: At,
        useDebugValue: At,
        useDeferredValue: At,
        useTransition: At,
        useSyncExternalStore: At,
        useId: At,
        useHostTransitionStatus: At,
        useFormState: At,
        useActionState: At,
        useOptimistic: At,
        useMemoCache: At,
        useCacheRefresh: At
    }
      , br = {
        readContext: Gt,
        use: Pu,
        useCallback: function(t, e) {
            return wt().memoizedState = [t, e === void 0 ? null : e],
            t
        },
        useContext: Gt,
        useEffect: er,
        useImperativeHandle: function(t, e, l) {
            l = l != null ? l.concat([t]) : null,
            en(4194308, 4, nr.bind(null, e, t), l)
        },
        useLayoutEffect: function(t, e) {
            return en(4194308, 4, t, e)
        },
        useInsertionEffect: function(t, e) {
            en(4, 2, t, e)
        },
        useMemo: function(t, e) {
            var l = wt();
            e = e === void 0 ? null : e;
            var a = t();
            if (Ul) {
                Ke(!0);
                try {
                    t()
                } finally {
                    Ke(!1)
                }
            }
            return l.memoizedState = [a, e],
            a
        },
        useReducer: function(t, e, l) {
            var a = wt();
            if (l !== void 0) {
                var u = l(e);
                if (Ul) {
                    Ke(!0);
                    try {
                        l(e)
                    } finally {
                        Ke(!1)
                    }
                }
            } else
                u = e;
            return a.memoizedState = a.baseState = u,
            t = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: t,
                lastRenderedState: u
            },
            a.queue = t,
            t = t.dispatch = l0.bind(null, k, t),
            [a.memoizedState, t]
        },
        useRef: function(t) {
            var e = wt();
            return t = {
                current: t
            },
            e.memoizedState = t
        },
        useState: function(t) {
            t = Fi(t);
            var e = t.queue
              , l = vr.bind(null, k, e);
            return e.dispatch = l,
            [t.memoizedState, l]
        },
        useDebugValue: Pi,
        useDeferredValue: function(t, e) {
            var l = wt();
            return Ii(l, t, e)
        },
        useTransition: function() {
            var t = Fi(!1);
            return t = rr.bind(null, k, t.queue, !0, !1),
            wt().memoizedState = t,
            [!1, t]
        },
        useSyncExternalStore: function(t, e, l) {
            var a = k
              , u = wt();
            if (ut) {
                if (l === void 0)
                    throw Error(r(407));
                l = l()
            } else {
                if (l = e(),
                vt === null)
                    throw Error(r(349));
                (et & 124) !== 0 || Ys(a, e, l)
            }
            u.memoizedState = l;
            var n = {
                value: l,
                getSnapshot: e
            };
            return u.queue = n,
            er(Xs.bind(null, a, n, t), [t]),
            a.flags |= 2048,
            na(9, tn(), Gs.bind(null, a, n, l, e), null),
            l
        },
        useId: function() {
            var t = wt()
              , e = vt.identifierPrefix;
            if (ut) {
                var l = Ne
                  , a = Re;
                l = (a & ~(1 << 32 - It(a) - 1)).toString(32) + l,
                e = "«" + e + "R" + l,
                l = $u++,
                0 < l && (e += "H" + l.toString(32)),
                e += "»"
            } else
                l = Fd++,
                e = "«" + e + "r" + l.toString(32) + "»";
            return t.memoizedState = e
        },
        useHostTransitionStatus: ec,
        useFormState: Fs,
        useActionState: Fs,
        useOptimistic: function(t) {
            var e = wt();
            e.memoizedState = e.baseState = t;
            var l = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return e.queue = l,
            e = lc.bind(null, k, !0, l),
            l.dispatch = e,
            [t, e]
        },
        useMemoCache: Ji,
        useCacheRefresh: function() {
            return wt().memoizedState = e0.bind(null, k)
        }
    }
      , Sr = {
        readContext: Gt,
        use: Pu,
        useCallback: cr,
        useContext: Gt,
        useEffect: lr,
        useImperativeHandle: ir,
        useInsertionEffect: ar,
        useLayoutEffect: ur,
        useMemo: fr,
        useReducer: Iu,
        useRef: tr,
        useState: function() {
            return Iu(je)
        },
        useDebugValue: Pi,
        useDeferredValue: function(t, e) {
            var l = Mt();
            return sr(l, st.memoizedState, t, e)
        },
        useTransition: function() {
            var t = Iu(je)[0]
              , e = Mt().memoizedState;
            return [typeof t == "boolean" ? t : Ja(t), e]
        },
        useSyncExternalStore: Qs,
        useId: dr,
        useHostTransitionStatus: ec,
        useFormState: $s,
        useActionState: $s,
        useOptimistic: function(t, e) {
            var l = Mt();
            return Vs(l, st, t, e)
        },
        useMemoCache: Ji,
        useCacheRefresh: yr
    }
      , a0 = {
        readContext: Gt,
        use: Pu,
        useCallback: cr,
        useContext: Gt,
        useEffect: lr,
        useImperativeHandle: ir,
        useInsertionEffect: ar,
        useLayoutEffect: ur,
        useMemo: fr,
        useReducer: Wi,
        useRef: tr,
        useState: function() {
            return Wi(je)
        },
        useDebugValue: Pi,
        useDeferredValue: function(t, e) {
            var l = Mt();
            return st === null ? Ii(l, t, e) : sr(l, st.memoizedState, t, e)
        },
        useTransition: function() {
            var t = Wi(je)[0]
              , e = Mt().memoizedState;
            return [typeof t == "boolean" ? t : Ja(t), e]
        },
        useSyncExternalStore: Qs,
        useId: dr,
        useHostTransitionStatus: ec,
        useFormState: Is,
        useActionState: Is,
        useOptimistic: function(t, e) {
            var l = Mt();
            return st !== null ? Vs(l, st, t, e) : (l.baseState = t,
            [t, l.queue.dispatch])
        },
        useMemoCache: Ji,
        useCacheRefresh: yr
    }
      , ia = null
      , Fa = 0;
    function un(t) {
        var e = Fa;
        return Fa += 1,
        ia === null && (ia = []),
        Us(ia, t, e)
    }
    function $a(t, e) {
        e = e.props.ref,
        t.ref = e !== void 0 ? e : null
    }
    function nn(t, e) {
        throw e.$$typeof === J ? Error(r(525)) : (t = Object.prototype.toString.call(e),
        Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }
    function pr(t) {
        var e = t._init;
        return e(t._payload)
    }
    function Tr(t) {
        function e(v, y) {
            if (t) {
                var m = v.deletions;
                m === null ? (v.deletions = [y],
                v.flags |= 16) : m.push(y)
            }
        }
        function l(v, y) {
            if (!t)
                return null;
            for (; y !== null; )
                e(v, y),
                y = y.sibling;
            return null
        }
        function a(v) {
            for (var y = new Map; v !== null; )
                v.key !== null ? y.set(v.key, v) : y.set(v.index, v),
                v = v.sibling;
            return y
        }
        function u(v, y) {
            return v = Ue(v, y),
            v.index = 0,
            v.sibling = null,
            v
        }
        function n(v, y, m) {
            return v.index = m,
            t ? (m = v.alternate,
            m !== null ? (m = m.index,
            m < y ? (v.flags |= 67108866,
            y) : m) : (v.flags |= 67108866,
            y)) : (v.flags |= 1048576,
            y)
        }
        function c(v) {
            return t && v.alternate === null && (v.flags |= 67108866),
            v
        }
        function f(v, y, m, A) {
            return y === null || y.tag !== 6 ? (y = Ei(m, v.mode, A),
            y.return = v,
            y) : (y = u(y, m),
            y.return = v,
            y)
        }
        function o(v, y, m, A) {
            var C = m.type;
            return C === F ? p(v, y, m.props.children, A, m.key) : y !== null && (y.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Ft && pr(C) === y.type) ? (y = u(y, m.props),
            $a(y, m),
            y.return = v,
            y) : (y = Xu(m.type, m.key, m.props, null, v.mode, A),
            $a(y, m),
            y.return = v,
            y)
        }
        function g(v, y, m, A) {
            return y === null || y.tag !== 4 || y.stateNode.containerInfo !== m.containerInfo || y.stateNode.implementation !== m.implementation ? (y = Oi(m, v.mode, A),
            y.return = v,
            y) : (y = u(y, m.children || []),
            y.return = v,
            y)
        }
        function p(v, y, m, A, C) {
            return y === null || y.tag !== 7 ? (y = Al(m, v.mode, A, C),
            y.return = v,
            y) : (y = u(y, m),
            y.return = v,
            y)
        }
        function O(v, y, m) {
            if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
                return y = Ei("" + y, v.mode, m),
                y.return = v,
                y;
            if (typeof y == "object" && y !== null) {
                switch (y.$$typeof) {
                case V:
                    return m = Xu(y.type, y.key, y.props, null, v.mode, m),
                    $a(m, y),
                    m.return = v,
                    m;
                case nt:
                    return y = Oi(y, v.mode, m),
                    y.return = v,
                    y;
                case Ft:
                    var A = y._init;
                    return y = A(y._payload),
                    O(v, y, m)
                }
                if (Qt(y) || Bt(y))
                    return y = Al(y, v.mode, m, null),
                    y.return = v,
                    y;
                if (typeof y.then == "function")
                    return O(v, un(y), m);
                if (y.$$typeof === mt)
                    return O(v, Ku(v, y), m);
                nn(v, y)
            }
            return null
        }
        function b(v, y, m, A) {
            var C = y !== null ? y.key : null;
            if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
                return C !== null ? null : f(v, y, "" + m, A);
            if (typeof m == "object" && m !== null) {
                switch (m.$$typeof) {
                case V:
                    return m.key === C ? o(v, y, m, A) : null;
                case nt:
                    return m.key === C ? g(v, y, m, A) : null;
                case Ft:
                    return C = m._init,
                    m = C(m._payload),
                    b(v, y, m, A)
                }
                if (Qt(m) || Bt(m))
                    return C !== null ? null : p(v, y, m, A, null);
                if (typeof m.then == "function")
                    return b(v, y, un(m), A);
                if (m.$$typeof === mt)
                    return b(v, y, Ku(v, m), A);
                nn(v, m)
            }
            return null
        }
        function S(v, y, m, A, C) {
            if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
                return v = v.get(m) || null,
                f(y, v, "" + A, C);
            if (typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                case V:
                    return v = v.get(A.key === null ? m : A.key) || null,
                    o(y, v, A, C);
                case nt:
                    return v = v.get(A.key === null ? m : A.key) || null,
                    g(y, v, A, C);
                case Ft:
                    var W = A._init;
                    return A = W(A._payload),
                    S(v, y, m, A, C)
                }
                if (Qt(A) || Bt(A))
                    return v = v.get(m) || null,
                    p(y, v, A, C, null);
                if (typeof A.then == "function")
                    return S(v, y, m, un(A), C);
                if (A.$$typeof === mt)
                    return S(v, y, m, Ku(y, A), C);
                nn(y, A)
            }
            return null
        }
        function L(v, y, m, A) {
            for (var C = null, W = null, B = y, G = y = 0, Nt = null; B !== null && G < m.length; G++) {
                B.index > G ? (Nt = B,
                B = null) : Nt = B.sibling;
                var at = b(v, B, m[G], A);
                if (at === null) {
                    B === null && (B = Nt);
                    break
                }
                t && B && at.alternate === null && e(v, B),
                y = n(at, y, G),
                W === null ? C = at : W.sibling = at,
                W = at,
                B = Nt
            }
            if (G === m.length)
                return l(v, B),
                ut && Ol(v, G),
                C;
            if (B === null) {
                for (; G < m.length; G++)
                    B = O(v, m[G], A),
                    B !== null && (y = n(B, y, G),
                    W === null ? C = B : W.sibling = B,
                    W = B);
                return ut && Ol(v, G),
                C
            }
            for (B = a(B); G < m.length; G++)
                Nt = S(B, v, G, m[G], A),
                Nt !== null && (t && Nt.alternate !== null && B.delete(Nt.key === null ? G : Nt.key),
                y = n(Nt, y, G),
                W === null ? C = Nt : W.sibling = Nt,
                W = Nt);
            return t && B.forEach(function(yl) {
                return e(v, yl)
            }),
            ut && Ol(v, G),
            C
        }
        function Y(v, y, m, A) {
            if (m == null)
                throw Error(r(151));
            for (var C = null, W = null, B = y, G = y = 0, Nt = null, at = m.next(); B !== null && !at.done; G++,
            at = m.next()) {
                B.index > G ? (Nt = B,
                B = null) : Nt = B.sibling;
                var yl = b(v, B, at.value, A);
                if (yl === null) {
                    B === null && (B = Nt);
                    break
                }
                t && B && yl.alternate === null && e(v, B),
                y = n(yl, y, G),
                W === null ? C = yl : W.sibling = yl,
                W = yl,
                B = Nt
            }
            if (at.done)
                return l(v, B),
                ut && Ol(v, G),
                C;
            if (B === null) {
                for (; !at.done; G++,
                at = m.next())
                    at = O(v, at.value, A),
                    at !== null && (y = n(at, y, G),
                    W === null ? C = at : W.sibling = at,
                    W = at);
                return ut && Ol(v, G),
                C
            }
            for (B = a(B); !at.done; G++,
            at = m.next())
                at = S(B, v, G, at.value, A),
                at !== null && (t && at.alternate !== null && B.delete(at.key === null ? G : at.key),
                y = n(at, y, G),
                W === null ? C = at : W.sibling = at,
                W = at);
            return t && B.forEach(function(uy) {
                return e(v, uy)
            }),
            ut && Ol(v, G),
            C
        }
        function ot(v, y, m, A) {
            if (typeof m == "object" && m !== null && m.type === F && m.key === null && (m = m.props.children),
            typeof m == "object" && m !== null) {
                switch (m.$$typeof) {
                case V:
                    t: {
                        for (var C = m.key; y !== null; ) {
                            if (y.key === C) {
                                if (C = m.type,
                                C === F) {
                                    if (y.tag === 7) {
                                        l(v, y.sibling),
                                        A = u(y, m.props.children),
                                        A.return = v,
                                        v = A;
                                        break t
                                    }
                                } else if (y.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Ft && pr(C) === y.type) {
                                    l(v, y.sibling),
                                    A = u(y, m.props),
                                    $a(A, m),
                                    A.return = v,
                                    v = A;
                                    break t
                                }
                                l(v, y);
                                break
                            } else
                                e(v, y);
                            y = y.sibling
                        }
                        m.type === F ? (A = Al(m.props.children, v.mode, A, m.key),
                        A.return = v,
                        v = A) : (A = Xu(m.type, m.key, m.props, null, v.mode, A),
                        $a(A, m),
                        A.return = v,
                        v = A)
                    }
                    return c(v);
                case nt:
                    t: {
                        for (C = m.key; y !== null; ) {
                            if (y.key === C)
                                if (y.tag === 4 && y.stateNode.containerInfo === m.containerInfo && y.stateNode.implementation === m.implementation) {
                                    l(v, y.sibling),
                                    A = u(y, m.children || []),
                                    A.return = v,
                                    v = A;
                                    break t
                                } else {
                                    l(v, y);
                                    break
                                }
                            else
                                e(v, y);
                            y = y.sibling
                        }
                        A = Oi(m, v.mode, A),
                        A.return = v,
                        v = A
                    }
                    return c(v);
                case Ft:
                    return C = m._init,
                    m = C(m._payload),
                    ot(v, y, m, A)
                }
                if (Qt(m))
                    return L(v, y, m, A);
                if (Bt(m)) {
                    if (C = Bt(m),
                    typeof C != "function")
                        throw Error(r(150));
                    return m = C.call(m),
                    Y(v, y, m, A)
                }
                if (typeof m.then == "function")
                    return ot(v, y, un(m), A);
                if (m.$$typeof === mt)
                    return ot(v, y, Ku(v, m), A);
                nn(v, m)
            }
            return typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint" ? (m = "" + m,
            y !== null && y.tag === 6 ? (l(v, y.sibling),
            A = u(y, m),
            A.return = v,
            v = A) : (l(v, y),
            A = Ei(m, v.mode, A),
            A.return = v,
            v = A),
            c(v)) : l(v, y)
        }
        return function(v, y, m, A) {
            try {
                Fa = 0;
                var C = ot(v, y, m, A);
                return ia = null,
                C
            } catch (B) {
                if (B === Xa || B === Ju)
                    throw B;
                var W = ee(29, B, null, v.mode);
                return W.lanes = A,
                W.return = v,
                W
            }
        }
    }
    var ca = Tr(!0)
      , Ar = Tr(!1)
      , de = z(null)
      , Ee = null;
    function Ie(t) {
        var e = t.alternate;
        N(xt, xt.current & 1),
        N(de, t),
        Ee === null && (e === null || la.current !== null || e.memoizedState !== null) && (Ee = t)
    }
    function Er(t) {
        if (t.tag === 22) {
            if (N(xt, xt.current),
            N(de, t),
            Ee === null) {
                var e = t.alternate;
                e !== null && e.memoizedState !== null && (Ee = t)
            }
        } else
            tl()
    }
    function tl() {
        N(xt, xt.current),
        N(de, de.current)
    }
    function Ce(t) {
        H(de),
        Ee === t && (Ee = null),
        H(xt)
    }
    var xt = z(0);
    function cn(t) {
        for (var e = t; e !== null; ) {
            if (e.tag === 13) {
                var l = e.memoizedState;
                if (l !== null && (l = l.dehydrated,
                l === null || l.data === "$?" || wc(l)))
                    return e
            } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
                if ((e.flags & 128) !== 0)
                    return e
            } else if (e.child !== null) {
                e.child.return = e,
                e = e.child;
                continue
            }
            if (e === t)
                break;
            for (; e.sibling === null; ) {
                if (e.return === null || e.return === t)
                    return null;
                e = e.return
            }
            e.sibling.return = e.return,
            e = e.sibling
        }
        return null
    }
    function ac(t, e, l, a) {
        e = t.memoizedState,
        l = l(a, e),
        l = l == null ? e : R({}, e, l),
        t.memoizedState = l,
        t.lanes === 0 && (t.updateQueue.baseState = l)
    }
    var uc = {
        enqueueSetState: function(t, e, l) {
            t = t._reactInternals;
            var a = ne()
              , u = Fe(a);
            u.payload = e,
            l != null && (u.callback = l),
            e = $e(t, u, a),
            e !== null && (ie(e, t, a),
            La(e, t, a))
        },
        enqueueReplaceState: function(t, e, l) {
            t = t._reactInternals;
            var a = ne()
              , u = Fe(a);
            u.tag = 1,
            u.payload = e,
            l != null && (u.callback = l),
            e = $e(t, u, a),
            e !== null && (ie(e, t, a),
            La(e, t, a))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var l = ne()
              , a = Fe(l);
            a.tag = 2,
            e != null && (a.callback = e),
            e = $e(t, a, l),
            e !== null && (ie(e, t, l),
            La(e, t, l))
        }
    };
    function Or(t, e, l, a, u, n, c) {
        return t = t.stateNode,
        typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, c) : e.prototype && e.prototype.isPureReactComponent ? !qa(l, a) || !qa(u, n) : !0
    }
    function Mr(t, e, l, a) {
        t = e.state,
        typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a),
        typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a),
        e.state !== t && uc.enqueueReplaceState(e, e.state, null)
    }
    function Rl(t, e) {
        var l = e;
        if ("ref"in e) {
            l = {};
            for (var a in e)
                a !== "ref" && (l[a] = e[a])
        }
        if (t = t.defaultProps) {
            l === e && (l = R({}, l));
            for (var u in t)
                l[u] === void 0 && (l[u] = t[u])
        }
        return l
    }
    var fn = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var e = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(e))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    }
    ;
    function zr(t) {
        fn(t)
    }
    function xr(t) {
        console.error(t)
    }
    function Dr(t) {
        fn(t)
    }
    function sn(t, e) {
        try {
            var l = t.onUncaughtError;
            l(e.value, {
                componentStack: e.stack
            })
        } catch (a) {
            setTimeout(function() {
                throw a
            })
        }
    }
    function _r(t, e, l) {
        try {
            var a = t.onCaughtError;
            a(l.value, {
                componentStack: l.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (u) {
            setTimeout(function() {
                throw u
            })
        }
    }
    function nc(t, e, l) {
        return l = Fe(l),
        l.tag = 3,
        l.payload = {
            element: null
        },
        l.callback = function() {
            sn(t, e)
        }
        ,
        l
    }
    function Ur(t) {
        return t = Fe(t),
        t.tag = 3,
        t
    }
    function Rr(t, e, l, a) {
        var u = l.type.getDerivedStateFromError;
        if (typeof u == "function") {
            var n = a.value;
            t.payload = function() {
                return u(n)
            }
            ,
            t.callback = function() {
                _r(e, l, a)
            }
        }
        var c = l.stateNode;
        c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
            _r(e, l, a),
            typeof u != "function" && (il === null ? il = new Set([this]) : il.add(this));
            var f = a.stack;
            this.componentDidCatch(a.value, {
                componentStack: f !== null ? f : ""
            })
        }
        )
    }
    function u0(t, e, l, a, u) {
        if (l.flags |= 32768,
        a !== null && typeof a == "object" && typeof a.then == "function") {
            if (e = l.alternate,
            e !== null && Qa(e, l, u, !0),
            l = de.current,
            l !== null) {
                switch (l.tag) {
                case 13:
                    return Ee === null ? _c() : l.alternate === null && Tt === 0 && (Tt = 3),
                    l.flags &= -257,
                    l.flags |= 65536,
                    l.lanes = u,
                    a === Hi ? l.flags |= 16384 : (e = l.updateQueue,
                    e === null ? l.updateQueue = new Set([a]) : e.add(a),
                    Rc(t, a, u)),
                    !1;
                case 22:
                    return l.flags |= 65536,
                    a === Hi ? l.flags |= 16384 : (e = l.updateQueue,
                    e === null ? (e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a])
                    },
                    l.updateQueue = e) : (l = e.retryQueue,
                    l === null ? e.retryQueue = new Set([a]) : l.add(a)),
                    Rc(t, a, u)),
                    !1
                }
                throw Error(r(435, l.tag))
            }
            return Rc(t, a, u),
            _c(),
            !1
        }
        if (ut)
            return e = de.current,
            e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            e.flags |= 65536,
            e.lanes = u,
            a !== xi && (t = Error(r(422), {
                cause: a
            }),
            Ba(se(t, l)))) : (a !== xi && (e = Error(r(423), {
                cause: a
            }),
            Ba(se(e, l))),
            t = t.current.alternate,
            t.flags |= 65536,
            u &= -u,
            t.lanes |= u,
            a = se(a, l),
            u = nc(t.stateNode, a, u),
            Bi(t, u),
            Tt !== 4 && (Tt = 2)),
            !1;
        var n = Error(r(520), {
            cause: a
        });
        if (n = se(n, l),
        uu === null ? uu = [n] : uu.push(n),
        Tt !== 4 && (Tt = 2),
        e === null)
            return !0;
        a = se(a, l),
        l = e;
        do {
            switch (l.tag) {
            case 3:
                return l.flags |= 65536,
                t = u & -u,
                l.lanes |= t,
                t = nc(l.stateNode, a, t),
                Bi(l, t),
                !1;
            case 1:
                if (e = l.type,
                n = l.stateNode,
                (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (il === null || !il.has(n))))
                    return l.flags |= 65536,
                    u &= -u,
                    l.lanes |= u,
                    u = Ur(u),
                    Rr(u, t, l, a),
                    Bi(l, u),
                    !1
            }
            l = l.return
        } while (l !== null);
        return !1
    }
    var Nr = Error(r(461))
      , Ut = !1;
    function qt(t, e, l, a) {
        e.child = t === null ? Ar(e, null, l, a) : ca(e, t.child, l, a)
    }
    function qr(t, e, l, a, u) {
        l = l.render;
        var n = e.ref;
        if ("ref"in a) {
            var c = {};
            for (var f in a)
                f !== "ref" && (c[f] = a[f])
        } else
            c = a;
        return Dl(e),
        a = Zi(t, e, l, c, n, u),
        f = Li(),
        t !== null && !Ut ? (Vi(t, e, u),
        Be(t, e, u)) : (ut && f && Mi(e),
        e.flags |= 1,
        qt(t, e, a, u),
        e.child)
    }
    function Hr(t, e, l, a, u) {
        if (t === null) {
            var n = l.type;
            return typeof n == "function" && !Ai(n) && n.defaultProps === void 0 && l.compare === null ? (e.tag = 15,
            e.type = n,
            jr(t, e, n, a, u)) : (t = Xu(l.type, null, a, e, e.mode, u),
            t.ref = e.ref,
            t.return = e,
            e.child = t)
        }
        if (n = t.child,
        !dc(t, u)) {
            var c = n.memoizedProps;
            if (l = l.compare,
            l = l !== null ? l : qa,
            l(c, a) && t.ref === e.ref)
                return Be(t, e, u)
        }
        return e.flags |= 1,
        t = Ue(n, a),
        t.ref = e.ref,
        t.return = e,
        e.child = t
    }
    function jr(t, e, l, a, u) {
        if (t !== null) {
            var n = t.memoizedProps;
            if (qa(n, a) && t.ref === e.ref)
                if (Ut = !1,
                e.pendingProps = a = n,
                dc(t, u))
                    (t.flags & 131072) !== 0 && (Ut = !0);
                else
                    return e.lanes = t.lanes,
                    Be(t, e, u)
        }
        return ic(t, e, l, a, u)
    }
    function Cr(t, e, l) {
        var a = e.pendingProps
          , u = a.children
          , n = t !== null ? t.memoizedState : null;
        if (a.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (a = n !== null ? n.baseLanes | l : l,
                t !== null) {
                    for (u = e.child = t.child,
                    n = 0; u !== null; )
                        n = n | u.lanes | u.childLanes,
                        u = u.sibling;
                    e.childLanes = n & ~a
                } else
                    e.childLanes = 0,
                    e.child = null;
                return Br(t, e, a, l)
            }
            if ((l & 536870912) !== 0)
                e.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                t !== null && wu(e, n !== null ? n.cachePool : null),
                n !== null ? js(e, n) : Yi(),
                Er(e);
            else
                return e.lanes = e.childLanes = 536870912,
                Br(t, e, n !== null ? n.baseLanes | l : l, l)
        } else
            n !== null ? (wu(e, n.cachePool),
            js(e, n),
            tl(),
            e.memoizedState = null) : (t !== null && wu(e, null),
            Yi(),
            tl());
        return qt(t, e, u, l),
        e.child
    }
    function Br(t, e, l, a) {
        var u = qi();
        return u = u === null ? null : {
            parent: zt._currentValue,
            pool: u
        },
        e.memoizedState = {
            baseLanes: l,
            cachePool: u
        },
        t !== null && wu(e, null),
        Yi(),
        Er(e),
        t !== null && Qa(t, e, a, !0),
        null
    }
    function rn(t, e) {
        var l = e.ref;
        if (l === null)
            t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof l != "function" && typeof l != "object")
                throw Error(r(284));
            (t === null || t.ref !== l) && (e.flags |= 4194816)
        }
    }
    function ic(t, e, l, a, u) {
        return Dl(e),
        l = Zi(t, e, l, a, void 0, u),
        a = Li(),
        t !== null && !Ut ? (Vi(t, e, u),
        Be(t, e, u)) : (ut && a && Mi(e),
        e.flags |= 1,
        qt(t, e, l, u),
        e.child)
    }
    function Qr(t, e, l, a, u, n) {
        return Dl(e),
        e.updateQueue = null,
        l = Bs(e, a, l, u),
        Cs(t),
        a = Li(),
        t !== null && !Ut ? (Vi(t, e, n),
        Be(t, e, n)) : (ut && a && Mi(e),
        e.flags |= 1,
        qt(t, e, l, n),
        e.child)
    }
    function Yr(t, e, l, a, u) {
        if (Dl(e),
        e.stateNode === null) {
            var n = $l
              , c = l.contextType;
            typeof c == "object" && c !== null && (n = Gt(c)),
            n = new l(a,n),
            e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null,
            n.updater = uc,
            e.stateNode = n,
            n._reactInternals = e,
            n = e.stateNode,
            n.props = a,
            n.state = e.memoizedState,
            n.refs = {},
            ji(e),
            c = l.contextType,
            n.context = typeof c == "object" && c !== null ? Gt(c) : $l,
            n.state = e.memoizedState,
            c = l.getDerivedStateFromProps,
            typeof c == "function" && (ac(e, l, c, a),
            n.state = e.memoizedState),
            typeof l.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state,
            typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(),
            c !== n.state && uc.enqueueReplaceState(n, n.state, null),
            Ka(e, a, n, u),
            Va(),
            n.state = e.memoizedState),
            typeof n.componentDidMount == "function" && (e.flags |= 4194308),
            a = !0
        } else if (t === null) {
            n = e.stateNode;
            var f = e.memoizedProps
              , o = Rl(l, f);
            n.props = o;
            var g = n.context
              , p = l.contextType;
            c = $l,
            typeof p == "object" && p !== null && (c = Gt(p));
            var O = l.getDerivedStateFromProps;
            p = typeof O == "function" || typeof n.getSnapshotBeforeUpdate == "function",
            f = e.pendingProps !== f,
            p || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || g !== c) && Mr(e, n, a, c),
            We = !1;
            var b = e.memoizedState;
            n.state = b,
            Ka(e, a, n, u),
            Va(),
            g = e.memoizedState,
            f || b !== g || We ? (typeof O == "function" && (ac(e, l, O, a),
            g = e.memoizedState),
            (o = We || Or(e, l, o, a, b, g, c)) ? (p || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()),
            typeof n.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (e.flags |= 4194308),
            e.memoizedProps = a,
            e.memoizedState = g),
            n.props = a,
            n.state = g,
            n.context = c,
            a = o) : (typeof n.componentDidMount == "function" && (e.flags |= 4194308),
            a = !1)
        } else {
            n = e.stateNode,
            Ci(t, e),
            c = e.memoizedProps,
            p = Rl(l, c),
            n.props = p,
            O = e.pendingProps,
            b = n.context,
            g = l.contextType,
            o = $l,
            typeof g == "object" && g !== null && (o = Gt(g)),
            f = l.getDerivedStateFromProps,
            (g = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== O || b !== o) && Mr(e, n, a, o),
            We = !1,
            b = e.memoizedState,
            n.state = b,
            Ka(e, a, n, u),
            Va();
            var S = e.memoizedState;
            c !== O || b !== S || We || t !== null && t.dependencies !== null && Vu(t.dependencies) ? (typeof f == "function" && (ac(e, l, f, a),
            S = e.memoizedState),
            (p = We || Or(e, l, p, a, b, S, o) || t !== null && t.dependencies !== null && Vu(t.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, S, o),
            typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(a, S, o)),
            typeof n.componentDidUpdate == "function" && (e.flags |= 4),
            typeof n.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && b === t.memoizedState || (e.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024),
            e.memoizedProps = a,
            e.memoizedState = S),
            n.props = a,
            n.state = S,
            n.context = o,
            a = p) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && b === t.memoizedState || (e.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024),
            a = !1)
        }
        return n = a,
        rn(t, e),
        a = (e.flags & 128) !== 0,
        n || a ? (n = e.stateNode,
        l = a && typeof l.getDerivedStateFromError != "function" ? null : n.render(),
        e.flags |= 1,
        t !== null && a ? (e.child = ca(e, t.child, null, u),
        e.child = ca(e, null, l, u)) : qt(t, e, l, u),
        e.memoizedState = n.state,
        t = e.child) : t = Be(t, e, u),
        t
    }
    function Gr(t, e, l, a) {
        return Ca(),
        e.flags |= 256,
        qt(t, e, l, a),
        e.child
    }
    var cc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function fc(t) {
        return {
            baseLanes: t,
            cachePool: xs()
        }
    }
    function sc(t, e, l) {
        return t = t !== null ? t.childLanes & ~l : 0,
        e && (t |= ye),
        t
    }
    function Xr(t, e, l) {
        var a = e.pendingProps, u = !1, n = (e.flags & 128) !== 0, c;
        if ((c = n) || (c = t !== null && t.memoizedState === null ? !1 : (xt.current & 2) !== 0),
        c && (u = !0,
        e.flags &= -129),
        c = (e.flags & 32) !== 0,
        e.flags &= -33,
        t === null) {
            if (ut) {
                if (u ? Ie(e) : tl(),
                ut) {
                    var f = pt, o;
                    if (o = f) {
                        t: {
                            for (o = f,
                            f = Ae; o.nodeType !== 8; ) {
                                if (!f) {
                                    f = null;
                                    break t
                                }
                                if (o = be(o.nextSibling),
                                o === null) {
                                    f = null;
                                    break t
                                }
                            }
                            f = o
                        }
                        f !== null ? (e.memoizedState = {
                            dehydrated: f,
                            treeContext: El !== null ? {
                                id: Re,
                                overflow: Ne
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        },
                        o = ee(18, null, null, 0),
                        o.stateNode = f,
                        o.return = e,
                        e.child = o,
                        Zt = e,
                        pt = null,
                        o = !0) : o = !1
                    }
                    o || zl(e)
                }
                if (f = e.memoizedState,
                f !== null && (f = f.dehydrated,
                f !== null))
                    return wc(f) ? e.lanes = 32 : e.lanes = 536870912,
                    null;
                Ce(e)
            }
            return f = a.children,
            a = a.fallback,
            u ? (tl(),
            u = e.mode,
            f = on({
                mode: "hidden",
                children: f
            }, u),
            a = Al(a, u, l, null),
            f.return = e,
            a.return = e,
            f.sibling = a,
            e.child = f,
            u = e.child,
            u.memoizedState = fc(l),
            u.childLanes = sc(t, c, l),
            e.memoizedState = cc,
            a) : (Ie(e),
            rc(e, f))
        }
        if (o = t.memoizedState,
        o !== null && (f = o.dehydrated,
        f !== null)) {
            if (n)
                e.flags & 256 ? (Ie(e),
                e.flags &= -257,
                e = oc(t, e, l)) : e.memoizedState !== null ? (tl(),
                e.child = t.child,
                e.flags |= 128,
                e = null) : (tl(),
                u = a.fallback,
                f = e.mode,
                a = on({
                    mode: "visible",
                    children: a.children
                }, f),
                u = Al(u, f, l, null),
                u.flags |= 2,
                a.return = e,
                u.return = e,
                a.sibling = u,
                e.child = a,
                ca(e, t.child, null, l),
                a = e.child,
                a.memoizedState = fc(l),
                a.childLanes = sc(t, c, l),
                e.memoizedState = cc,
                e = u);
            else if (Ie(e),
            wc(f)) {
                if (c = f.nextSibling && f.nextSibling.dataset,
                c)
                    var g = c.dgst;
                c = g,
                a = Error(r(419)),
                a.stack = "",
                a.digest = c,
                Ba({
                    value: a,
                    source: null,
                    stack: null
                }),
                e = oc(t, e, l)
            } else if (Ut || Qa(t, e, l, !1),
            c = (l & t.childLanes) !== 0,
            Ut || c) {
                if (c = vt,
                c !== null && (a = l & -l,
                a = (a & 42) !== 0 ? 1 : Jn(a),
                a = (a & (c.suspendedLanes | l)) !== 0 ? 0 : a,
                a !== 0 && a !== o.retryLane))
                    throw o.retryLane = a,
                    Fl(t, a),
                    ie(c, t, a),
                    Nr;
                f.data === "$?" || _c(),
                e = oc(t, e, l)
            } else
                f.data === "$?" ? (e.flags |= 192,
                e.child = t.child,
                e = null) : (t = o.treeContext,
                pt = be(f.nextSibling),
                Zt = e,
                ut = !0,
                Ml = null,
                Ae = !1,
                t !== null && (oe[he++] = Re,
                oe[he++] = Ne,
                oe[he++] = El,
                Re = t.id,
                Ne = t.overflow,
                El = e),
                e = rc(e, a.children),
                e.flags |= 4096);
            return e
        }
        return u ? (tl(),
        u = a.fallback,
        f = e.mode,
        o = t.child,
        g = o.sibling,
        a = Ue(o, {
            mode: "hidden",
            children: a.children
        }),
        a.subtreeFlags = o.subtreeFlags & 65011712,
        g !== null ? u = Ue(g, u) : (u = Al(u, f, l, null),
        u.flags |= 2),
        u.return = e,
        a.return = e,
        a.sibling = u,
        e.child = a,
        a = u,
        u = e.child,
        f = t.child.memoizedState,
        f === null ? f = fc(l) : (o = f.cachePool,
        o !== null ? (g = zt._currentValue,
        o = o.parent !== g ? {
            parent: g,
            pool: g
        } : o) : o = xs(),
        f = {
            baseLanes: f.baseLanes | l,
            cachePool: o
        }),
        u.memoizedState = f,
        u.childLanes = sc(t, c, l),
        e.memoizedState = cc,
        a) : (Ie(e),
        l = t.child,
        t = l.sibling,
        l = Ue(l, {
            mode: "visible",
            children: a.children
        }),
        l.return = e,
        l.sibling = null,
        t !== null && (c = e.deletions,
        c === null ? (e.deletions = [t],
        e.flags |= 16) : c.push(t)),
        e.child = l,
        e.memoizedState = null,
        l)
    }
    function rc(t, e) {
        return e = on({
            mode: "visible",
            children: e
        }, t.mode),
        e.return = t,
        t.child = e
    }
    function on(t, e) {
        return t = ee(22, t, null, e),
        t.lanes = 0,
        t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        },
        t
    }
    function oc(t, e, l) {
        return ca(e, t.child, null, l),
        t = rc(e, e.pendingProps.children),
        t.flags |= 2,
        e.memoizedState = null,
        t
    }
    function Zr(t, e, l) {
        t.lanes |= e;
        var a = t.alternate;
        a !== null && (a.lanes |= e),
        _i(t.return, e, l)
    }
    function hc(t, e, l, a, u) {
        var n = t.memoizedState;
        n === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: l,
            tailMode: u
        } : (n.isBackwards = e,
        n.rendering = null,
        n.renderingStartTime = 0,
        n.last = a,
        n.tail = l,
        n.tailMode = u)
    }
    function Lr(t, e, l) {
        var a = e.pendingProps
          , u = a.revealOrder
          , n = a.tail;
        if (qt(t, e, a.children, l),
        a = xt.current,
        (a & 2) !== 0)
            a = a & 1 | 2,
            e.flags |= 128;
        else {
            if (t !== null && (t.flags & 128) !== 0)
                t: for (t = e.child; t !== null; ) {
                    if (t.tag === 13)
                        t.memoizedState !== null && Zr(t, l, e);
                    else if (t.tag === 19)
                        Zr(t, l, e);
                    else if (t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break t;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break t;
                        t = t.return
                    }
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            a &= 1
        }
        switch (N(xt, a),
        u) {
        case "forwards":
            for (l = e.child,
            u = null; l !== null; )
                t = l.alternate,
                t !== null && cn(t) === null && (u = l),
                l = l.sibling;
            l = u,
            l === null ? (u = e.child,
            e.child = null) : (u = l.sibling,
            l.sibling = null),
            hc(e, !1, u, l, n);
            break;
        case "backwards":
            for (l = null,
            u = e.child,
            e.child = null; u !== null; ) {
                if (t = u.alternate,
                t !== null && cn(t) === null) {
                    e.child = u;
                    break
                }
                t = u.sibling,
                u.sibling = l,
                l = u,
                u = t
            }
            hc(e, !0, l, null, n);
            break;
        case "together":
            hc(e, !1, null, null, void 0);
            break;
        default:
            e.memoizedState = null
        }
        return e.child
    }
    function Be(t, e, l) {
        if (t !== null && (e.dependencies = t.dependencies),
        nl |= e.lanes,
        (l & e.childLanes) === 0)
            if (t !== null) {
                if (Qa(t, e, l, !1),
                (l & e.childLanes) === 0)
                    return null
            } else
                return null;
        if (t !== null && e.child !== t.child)
            throw Error(r(153));
        if (e.child !== null) {
            for (t = e.child,
            l = Ue(t, t.pendingProps),
            e.child = l,
            l.return = e; t.sibling !== null; )
                t = t.sibling,
                l = l.sibling = Ue(t, t.pendingProps),
                l.return = e;
            l.sibling = null
        }
        return e.child
    }
    function dc(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies,
        !!(t !== null && Vu(t)))
    }
    function n0(t, e, l) {
        switch (e.tag) {
        case 3:
            gt(e, e.stateNode.containerInfo),
            ke(e, zt, t.memoizedState.cache),
            Ca();
            break;
        case 27:
        case 5:
            Zn(e);
            break;
        case 4:
            gt(e, e.stateNode.containerInfo);
            break;
        case 10:
            ke(e, e.type, e.memoizedProps.value);
            break;
        case 13:
            var a = e.memoizedState;
            if (a !== null)
                return a.dehydrated !== null ? (Ie(e),
                e.flags |= 128,
                null) : (l & e.child.childLanes) !== 0 ? Xr(t, e, l) : (Ie(e),
                t = Be(t, e, l),
                t !== null ? t.sibling : null);
            Ie(e);
            break;
        case 19:
            var u = (t.flags & 128) !== 0;
            if (a = (l & e.childLanes) !== 0,
            a || (Qa(t, e, l, !1),
            a = (l & e.childLanes) !== 0),
            u) {
                if (a)
                    return Lr(t, e, l);
                e.flags |= 128
            }
            if (u = e.memoizedState,
            u !== null && (u.rendering = null,
            u.tail = null,
            u.lastEffect = null),
            N(xt, xt.current),
            a)
                break;
            return null;
        case 22:
        case 23:
            return e.lanes = 0,
            Cr(t, e, l);
        case 24:
            ke(e, zt, t.memoizedState.cache)
        }
        return Be(t, e, l)
    }
    function Vr(t, e, l) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps)
                Ut = !0;
            else {
                if (!dc(t, l) && (e.flags & 128) === 0)
                    return Ut = !1,
                    n0(t, e, l);
                Ut = (t.flags & 131072) !== 0
            }
        else
            Ut = !1,
            ut && (e.flags & 1048576) !== 0 && ps(e, Lu, e.index);
        switch (e.lanes = 0,
        e.tag) {
        case 16:
            t: {
                t = e.pendingProps;
                var a = e.elementType
                  , u = a._init;
                if (a = u(a._payload),
                e.type = a,
                typeof a == "function")
                    Ai(a) ? (t = Rl(a, t),
                    e.tag = 1,
                    e = Yr(null, e, a, t, l)) : (e.tag = 0,
                    e = ic(null, e, a, t, l));
                else {
                    if (a != null) {
                        if (u = a.$$typeof,
                        u === Dt) {
                            e.tag = 11,
                            e = qr(null, e, a, t, l);
                            break t
                        } else if (u === Wt) {
                            e.tag = 14,
                            e = Hr(null, e, a, t, l);
                            break t
                        }
                    }
                    throw e = ml(a) || a,
                    Error(r(306, e, ""))
                }
            }
            return e;
        case 0:
            return ic(t, e, e.type, e.pendingProps, l);
        case 1:
            return a = e.type,
            u = Rl(a, e.pendingProps),
            Yr(t, e, a, u, l);
        case 3:
            t: {
                if (gt(e, e.stateNode.containerInfo),
                t === null)
                    throw Error(r(387));
                a = e.pendingProps;
                var n = e.memoizedState;
                u = n.element,
                Ci(t, e),
                Ka(e, a, null, l);
                var c = e.memoizedState;
                if (a = c.cache,
                ke(e, zt, a),
                a !== n.cache && Ui(e, [zt], l, !0),
                Va(),
                a = c.element,
                n.isDehydrated)
                    if (n = {
                        element: a,
                        isDehydrated: !1,
                        cache: c.cache
                    },
                    e.updateQueue.baseState = n,
                    e.memoizedState = n,
                    e.flags & 256) {
                        e = Gr(t, e, a, l);
                        break t
                    } else if (a !== u) {
                        u = se(Error(r(424)), e),
                        Ba(u),
                        e = Gr(t, e, a, l);
                        break t
                    } else
                        for (t = e.stateNode.containerInfo,
                        t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t,
                        pt = be(t.firstChild),
                        Zt = e,
                        ut = !0,
                        Ml = null,
                        Ae = !0,
                        l = Ar(e, null, a, l),
                        e.child = l; l; )
                            l.flags = l.flags & -3 | 4096,
                            l = l.sibling;
                else {
                    if (Ca(),
                    a === u) {
                        e = Be(t, e, l);
                        break t
                    }
                    qt(t, e, a, l)
                }
                e = e.child
            }
            return e;
        case 26:
            return rn(t, e),
            t === null ? (l = Wo(e.type, null, e.pendingProps, null)) ? e.memoizedState = l : ut || (l = e.type,
            t = e.pendingProps,
            a = Mn(K.current).createElement(l),
            a[Yt] = e,
            a[Vt] = t,
            jt(a, l, t),
            _t(a),
            e.stateNode = a) : e.memoizedState = Wo(e.type, t.memoizedProps, e.pendingProps, t.memoizedState),
            null;
        case 27:
            return Zn(e),
            t === null && ut && (a = e.stateNode = wo(e.type, e.pendingProps, K.current),
            Zt = e,
            Ae = !0,
            u = pt,
            sl(e.type) ? (Jc = u,
            pt = be(a.firstChild)) : pt = u),
            qt(t, e, e.pendingProps.children, l),
            rn(t, e),
            t === null && (e.flags |= 4194304),
            e.child;
        case 5:
            return t === null && ut && ((u = a = pt) && (a = q0(a, e.type, e.pendingProps, Ae),
            a !== null ? (e.stateNode = a,
            Zt = e,
            pt = be(a.firstChild),
            Ae = !1,
            u = !0) : u = !1),
            u || zl(e)),
            Zn(e),
            u = e.type,
            n = e.pendingProps,
            c = t !== null ? t.memoizedProps : null,
            a = n.children,
            Lc(u, n) ? a = null : c !== null && Lc(u, c) && (e.flags |= 32),
            e.memoizedState !== null && (u = Zi(t, e, $d, null, null, l),
            du._currentValue = u),
            rn(t, e),
            qt(t, e, a, l),
            e.child;
        case 6:
            return t === null && ut && ((t = l = pt) && (l = H0(l, e.pendingProps, Ae),
            l !== null ? (e.stateNode = l,
            Zt = e,
            pt = null,
            t = !0) : t = !1),
            t || zl(e)),
            null;
        case 13:
            return Xr(t, e, l);
        case 4:
            return gt(e, e.stateNode.containerInfo),
            a = e.pendingProps,
            t === null ? e.child = ca(e, null, a, l) : qt(t, e, a, l),
            e.child;
        case 11:
            return qr(t, e, e.type, e.pendingProps, l);
        case 7:
            return qt(t, e, e.pendingProps, l),
            e.child;
        case 8:
            return qt(t, e, e.pendingProps.children, l),
            e.child;
        case 12:
            return qt(t, e, e.pendingProps.children, l),
            e.child;
        case 10:
            return a = e.pendingProps,
            ke(e, e.type, a.value),
            qt(t, e, a.children, l),
            e.child;
        case 9:
            return u = e.type._context,
            a = e.pendingProps.children,
            Dl(e),
            u = Gt(u),
            a = a(u),
            e.flags |= 1,
            qt(t, e, a, l),
            e.child;
        case 14:
            return Hr(t, e, e.type, e.pendingProps, l);
        case 15:
            return jr(t, e, e.type, e.pendingProps, l);
        case 19:
            return Lr(t, e, l);
        case 31:
            return a = e.pendingProps,
            l = e.mode,
            a = {
                mode: a.mode,
                children: a.children
            },
            t === null ? (l = on(a, l),
            l.ref = e.ref,
            e.child = l,
            l.return = e,
            e = l) : (l = Ue(t.child, a),
            l.ref = e.ref,
            e.child = l,
            l.return = e,
            e = l),
            e;
        case 22:
            return Cr(t, e, l);
        case 24:
            return Dl(e),
            a = Gt(zt),
            t === null ? (u = qi(),
            u === null && (u = vt,
            n = Ri(),
            u.pooledCache = n,
            n.refCount++,
            n !== null && (u.pooledCacheLanes |= l),
            u = n),
            e.memoizedState = {
                parent: a,
                cache: u
            },
            ji(e),
            ke(e, zt, u)) : ((t.lanes & l) !== 0 && (Ci(t, e),
            Ka(e, null, null, l),
            Va()),
            u = t.memoizedState,
            n = e.memoizedState,
            u.parent !== a ? (u = {
                parent: a,
                cache: a
            },
            e.memoizedState = u,
            e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u),
            ke(e, zt, a)) : (a = n.cache,
            ke(e, zt, a),
            a !== u.cache && Ui(e, [zt], l, !0))),
            qt(t, e, e.pendingProps.children, l),
            e.child;
        case 29:
            throw e.pendingProps
        }
        throw Error(r(156, e.tag))
    }
    function Qe(t) {
        t.flags |= 4
    }
    function Kr(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
            t.flags &= -16777217;
        else if (t.flags |= 16777216,
        !th(e)) {
            if (e = de.current,
            e !== null && ((et & 4194048) === et ? Ee !== null : (et & 62914560) !== et && (et & 536870912) === 0 || e !== Ee))
                throw Za = Hi,
                Ds;
            t.flags |= 8192
        }
    }
    function hn(t, e) {
        e !== null && (t.flags |= 4),
        t.flags & 16384 && (e = t.tag !== 22 ? Ef() : 536870912,
        t.lanes |= e,
        oa |= e)
    }
    function Pa(t, e) {
        if (!ut)
            switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var l = null; e !== null; )
                    e.alternate !== null && (l = e),
                    e = e.sibling;
                l === null ? t.tail = null : l.sibling = null;
                break;
            case "collapsed":
                l = t.tail;
                for (var a = null; l !== null; )
                    l.alternate !== null && (a = l),
                    l = l.sibling;
                a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null
            }
    }
    function St(t) {
        var e = t.alternate !== null && t.alternate.child === t.child
          , l = 0
          , a = 0;
        if (e)
            for (var u = t.child; u !== null; )
                l |= u.lanes | u.childLanes,
                a |= u.subtreeFlags & 65011712,
                a |= u.flags & 65011712,
                u.return = t,
                u = u.sibling;
        else
            for (u = t.child; u !== null; )
                l |= u.lanes | u.childLanes,
                a |= u.subtreeFlags,
                a |= u.flags,
                u.return = t,
                u = u.sibling;
        return t.subtreeFlags |= a,
        t.childLanes = l,
        e
    }
    function i0(t, e, l) {
        var a = e.pendingProps;
        switch (zi(e),
        e.tag) {
        case 31:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return St(e),
            null;
        case 1:
            return St(e),
            null;
        case 3:
            return l = e.stateNode,
            a = null,
            t !== null && (a = t.memoizedState.cache),
            e.memoizedState.cache !== a && (e.flags |= 2048),
            He(zt),
            Ve(),
            l.pendingContext && (l.context = l.pendingContext,
            l.pendingContext = null),
            (t === null || t.child === null) && (ja(e) ? Qe(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024,
            Es())),
            St(e),
            null;
        case 26:
            return l = e.memoizedState,
            t === null ? (Qe(e),
            l !== null ? (St(e),
            Kr(e, l)) : (St(e),
            e.flags &= -16777217)) : l ? l !== t.memoizedState ? (Qe(e),
            St(e),
            Kr(e, l)) : (St(e),
            e.flags &= -16777217) : (t.memoizedProps !== a && Qe(e),
            St(e),
            e.flags &= -16777217),
            null;
        case 27:
            Au(e),
            l = K.current;
            var u = e.type;
            if (t !== null && e.stateNode != null)
                t.memoizedProps !== a && Qe(e);
            else {
                if (!a) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return St(e),
                    null
                }
                t = Q.current,
                ja(e) ? Ts(e) : (t = wo(u, a, l),
                e.stateNode = t,
                Qe(e))
            }
            return St(e),
            null;
        case 5:
            if (Au(e),
            l = e.type,
            t !== null && e.stateNode != null)
                t.memoizedProps !== a && Qe(e);
            else {
                if (!a) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return St(e),
                    null
                }
                if (t = Q.current,
                ja(e))
                    Ts(e);
                else {
                    switch (u = Mn(K.current),
                    t) {
                    case 1:
                        t = u.createElementNS("http://www.w3.org/2000/svg", l);
                        break;
                    case 2:
                        t = u.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                        break;
                    default:
                        switch (l) {
                        case "svg":
                            t = u.createElementNS("http://www.w3.org/2000/svg", l);
                            break;
                        case "math":
                            t = u.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                            break;
                        case "script":
                            t = u.createElement("div"),
                            t.innerHTML = "<script><\/script>",
                            t = t.removeChild(t.firstChild);
                            break;
                        case "select":
                            t = typeof a.is == "string" ? u.createElement("select", {
                                is: a.is
                            }) : u.createElement("select"),
                            a.multiple ? t.multiple = !0 : a.size && (t.size = a.size);
                            break;
                        default:
                            t = typeof a.is == "string" ? u.createElement(l, {
                                is: a.is
                            }) : u.createElement(l)
                        }
                    }
                    t[Yt] = e,
                    t[Vt] = a;
                    t: for (u = e.child; u !== null; ) {
                        if (u.tag === 5 || u.tag === 6)
                            t.appendChild(u.stateNode);
                        else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                            u.child.return = u,
                            u = u.child;
                            continue
                        }
                        if (u === e)
                            break t;
                        for (; u.sibling === null; ) {
                            if (u.return === null || u.return === e)
                                break t;
                            u = u.return
                        }
                        u.sibling.return = u.return,
                        u = u.sibling
                    }
                    e.stateNode = t;
                    t: switch (jt(t, l, a),
                    l) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        t = !!a.autoFocus;
                        break t;
                    case "img":
                        t = !0;
                        break t;
                    default:
                        t = !1
                    }
                    t && Qe(e)
                }
            }
            return St(e),
            e.flags &= -16777217,
            null;
        case 6:
            if (t && e.stateNode != null)
                t.memoizedProps !== a && Qe(e);
            else {
                if (typeof a != "string" && e.stateNode === null)
                    throw Error(r(166));
                if (t = K.current,
                ja(e)) {
                    if (t = e.stateNode,
                    l = e.memoizedProps,
                    a = null,
                    u = Zt,
                    u !== null)
                        switch (u.tag) {
                        case 27:
                        case 5:
                            a = u.memoizedProps
                        }
                    t[Yt] = e,
                    t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Yo(t.nodeValue, l)),
                    t || zl(e)
                } else
                    t = Mn(t).createTextNode(a),
                    t[Yt] = e,
                    e.stateNode = t
            }
            return St(e),
            null;
        case 13:
            if (a = e.memoizedState,
            t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                if (u = ja(e),
                a !== null && a.dehydrated !== null) {
                    if (t === null) {
                        if (!u)
                            throw Error(r(318));
                        if (u = e.memoizedState,
                        u = u !== null ? u.dehydrated : null,
                        !u)
                            throw Error(r(317));
                        u[Yt] = e
                    } else
                        Ca(),
                        (e.flags & 128) === 0 && (e.memoizedState = null),
                        e.flags |= 4;
                    St(e),
                    u = !1
                } else
                    u = Es(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u),
                    u = !0;
                if (!u)
                    return e.flags & 256 ? (Ce(e),
                    e) : (Ce(e),
                    null)
            }
            if (Ce(e),
            (e.flags & 128) !== 0)
                return e.lanes = l,
                e;
            if (l = a !== null,
            t = t !== null && t.memoizedState !== null,
            l) {
                a = e.child,
                u = null,
                a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool);
                var n = null;
                a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool),
                n !== u && (a.flags |= 2048)
            }
            return l !== t && l && (e.child.flags |= 8192),
            hn(e, e.updateQueue),
            St(e),
            null;
        case 4:
            return Ve(),
            t === null && Qc(e.stateNode.containerInfo),
            St(e),
            null;
        case 10:
            return He(e.type),
            St(e),
            null;
        case 19:
            if (H(xt),
            u = e.memoizedState,
            u === null)
                return St(e),
                null;
            if (a = (e.flags & 128) !== 0,
            n = u.rendering,
            n === null)
                if (a)
                    Pa(u, !1);
                else {
                    if (Tt !== 0 || t !== null && (t.flags & 128) !== 0)
                        for (t = e.child; t !== null; ) {
                            if (n = cn(t),
                            n !== null) {
                                for (e.flags |= 128,
                                Pa(u, !1),
                                t = n.updateQueue,
                                e.updateQueue = t,
                                hn(e, t),
                                e.subtreeFlags = 0,
                                t = l,
                                l = e.child; l !== null; )
                                    Ss(l, t),
                                    l = l.sibling;
                                return N(xt, xt.current & 1 | 2),
                                e.child
                            }
                            t = t.sibling
                        }
                    u.tail !== null && Te() > vn && (e.flags |= 128,
                    a = !0,
                    Pa(u, !1),
                    e.lanes = 4194304)
                }
            else {
                if (!a)
                    if (t = cn(n),
                    t !== null) {
                        if (e.flags |= 128,
                        a = !0,
                        t = t.updateQueue,
                        e.updateQueue = t,
                        hn(e, t),
                        Pa(u, !0),
                        u.tail === null && u.tailMode === "hidden" && !n.alternate && !ut)
                            return St(e),
                            null
                    } else
                        2 * Te() - u.renderingStartTime > vn && l !== 536870912 && (e.flags |= 128,
                        a = !0,
                        Pa(u, !1),
                        e.lanes = 4194304);
                u.isBackwards ? (n.sibling = e.child,
                e.child = n) : (t = u.last,
                t !== null ? t.sibling = n : e.child = n,
                u.last = n)
            }
            return u.tail !== null ? (e = u.tail,
            u.rendering = e,
            u.tail = e.sibling,
            u.renderingStartTime = Te(),
            e.sibling = null,
            t = xt.current,
            N(xt, a ? t & 1 | 2 : t & 1),
            e) : (St(e),
            null);
        case 22:
        case 23:
            return Ce(e),
            Gi(),
            a = e.memoizedState !== null,
            t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192),
            a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (St(e),
            e.subtreeFlags & 6 && (e.flags |= 8192)) : St(e),
            l = e.updateQueue,
            l !== null && hn(e, l.retryQueue),
            l = null,
            t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            a = null,
            e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool),
            a !== l && (e.flags |= 2048),
            t !== null && H(_l),
            null;
        case 24:
            return l = null,
            t !== null && (l = t.memoizedState.cache),
            e.memoizedState.cache !== l && (e.flags |= 2048),
            He(zt),
            St(e),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(r(156, e.tag))
    }
    function c0(t, e) {
        switch (zi(e),
        e.tag) {
        case 1:
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 3:
            return He(zt),
            Ve(),
            t = e.flags,
            (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 26:
        case 27:
        case 5:
            return Au(e),
            null;
        case 13:
            if (Ce(e),
            t = e.memoizedState,
            t !== null && t.dehydrated !== null) {
                if (e.alternate === null)
                    throw Error(r(340));
                Ca()
            }
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 19:
            return H(xt),
            null;
        case 4:
            return Ve(),
            null;
        case 10:
            return He(e.type),
            null;
        case 22:
        case 23:
            return Ce(e),
            Gi(),
            t !== null && H(_l),
            t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 24:
            return He(zt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function wr(t, e) {
        switch (zi(e),
        e.tag) {
        case 3:
            He(zt),
            Ve();
            break;
        case 26:
        case 27:
        case 5:
            Au(e);
            break;
        case 4:
            Ve();
            break;
        case 13:
            Ce(e);
            break;
        case 19:
            H(xt);
            break;
        case 10:
            He(e.type);
            break;
        case 22:
        case 23:
            Ce(e),
            Gi(),
            t !== null && H(_l);
            break;
        case 24:
            He(zt)
        }
    }
    function Ia(t, e) {
        try {
            var l = e.updateQueue
              , a = l !== null ? l.lastEffect : null;
            if (a !== null) {
                var u = a.next;
                l = u;
                do {
                    if ((l.tag & t) === t) {
                        a = void 0;
                        var n = l.create
                          , c = l.inst;
                        a = n(),
                        c.destroy = a
                    }
                    l = l.next
                } while (l !== u)
            }
        } catch (f) {
            dt(e, e.return, f)
        }
    }
    function el(t, e, l) {
        try {
            var a = e.updateQueue
              , u = a !== null ? a.lastEffect : null;
            if (u !== null) {
                var n = u.next;
                a = n;
                do {
                    if ((a.tag & t) === t) {
                        var c = a.inst
                          , f = c.destroy;
                        if (f !== void 0) {
                            c.destroy = void 0,
                            u = e;
                            var o = l
                              , g = f;
                            try {
                                g()
                            } catch (p) {
                                dt(u, o, p)
                            }
                        }
                    }
                    a = a.next
                } while (a !== n)
            }
        } catch (p) {
            dt(e, e.return, p)
        }
    }
    function Jr(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var l = t.stateNode;
            try {
                Hs(e, l)
            } catch (a) {
                dt(t, t.return, a)
            }
        }
    }
    function kr(t, e, l) {
        l.props = Rl(t.type, t.memoizedProps),
        l.state = t.memoizedState;
        try {
            l.componentWillUnmount()
        } catch (a) {
            dt(t, e, a)
        }
    }
    function tu(t, e) {
        try {
            var l = t.ref;
            if (l !== null) {
                switch (t.tag) {
                case 26:
                case 27:
                case 5:
                    var a = t.stateNode;
                    break;
                case 30:
                    a = t.stateNode;
                    break;
                default:
                    a = t.stateNode
                }
                typeof l == "function" ? t.refCleanup = l(a) : l.current = a
            }
        } catch (u) {
            dt(t, e, u)
        }
    }
    function Oe(t, e) {
        var l = t.ref
          , a = t.refCleanup;
        if (l !== null)
            if (typeof a == "function")
                try {
                    a()
                } catch (u) {
                    dt(t, e, u)
                } finally {
                    t.refCleanup = null,
                    t = t.alternate,
                    t != null && (t.refCleanup = null)
                }
            else if (typeof l == "function")
                try {
                    l(null)
                } catch (u) {
                    dt(t, e, u)
                }
            else
                l.current = null
    }
    function Wr(t) {
        var e = t.type
          , l = t.memoizedProps
          , a = t.stateNode;
        try {
            t: switch (e) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                l.autoFocus && a.focus();
                break t;
            case "img":
                l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet)
            }
        } catch (u) {
            dt(t, t.return, u)
        }
    }
    function yc(t, e, l) {
        try {
            var a = t.stateNode;
            D0(a, t.type, l, e),
            a[Vt] = e
        } catch (u) {
            dt(t, t.return, u)
        }
    }
    function Fr(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && sl(t.type) || t.tag === 4
    }
    function vc(t) {
        t: for (; ; ) {
            for (; t.sibling === null; ) {
                if (t.return === null || Fr(t.return))
                    return null;
                t = t.return
            }
            for (t.sibling.return = t.return,
            t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
                if (t.tag === 27 && sl(t.type) || t.flags & 2 || t.child === null || t.tag === 4)
                    continue t;
                t.child.return = t,
                t = t.child
            }
            if (!(t.flags & 2))
                return t.stateNode
        }
    }
    function mc(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6)
            t = t.stateNode,
            e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
            e.appendChild(t),
            l = l._reactRootContainer,
            l != null || e.onclick !== null || (e.onclick = On));
        else if (a !== 4 && (a === 27 && sl(t.type) && (l = t.stateNode,
        e = null),
        t = t.child,
        t !== null))
            for (mc(t, e, l),
            t = t.sibling; t !== null; )
                mc(t, e, l),
                t = t.sibling
    }
    function dn(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6)
            t = t.stateNode,
            e ? l.insertBefore(t, e) : l.appendChild(t);
        else if (a !== 4 && (a === 27 && sl(t.type) && (l = t.stateNode),
        t = t.child,
        t !== null))
            for (dn(t, e, l),
            t = t.sibling; t !== null; )
                dn(t, e, l),
                t = t.sibling
    }
    function $r(t) {
        var e = t.stateNode
          , l = t.memoizedProps;
        try {
            for (var a = t.type, u = e.attributes; u.length; )
                e.removeAttributeNode(u[0]);
            jt(e, a, l),
            e[Yt] = t,
            e[Vt] = l
        } catch (n) {
            dt(t, t.return, n)
        }
    }
    var Ye = !1
      , Et = !1
      , gc = !1
      , Pr = typeof WeakSet == "function" ? WeakSet : Set
      , Rt = null;
    function f0(t, e) {
        if (t = t.containerInfo,
        Xc = Rn,
        t = ss(t),
        vi(t)) {
            if ("selectionStart"in t)
                var l = {
                    start: t.selectionStart,
                    end: t.selectionEnd
                };
            else
                t: {
                    l = (l = t.ownerDocument) && l.defaultView || window;
                    var a = l.getSelection && l.getSelection();
                    if (a && a.rangeCount !== 0) {
                        l = a.anchorNode;
                        var u = a.anchorOffset
                          , n = a.focusNode;
                        a = a.focusOffset;
                        try {
                            l.nodeType,
                            n.nodeType
                        } catch {
                            l = null;
                            break t
                        }
                        var c = 0
                          , f = -1
                          , o = -1
                          , g = 0
                          , p = 0
                          , O = t
                          , b = null;
                        e: for (; ; ) {
                            for (var S; O !== l || u !== 0 && O.nodeType !== 3 || (f = c + u),
                            O !== n || a !== 0 && O.nodeType !== 3 || (o = c + a),
                            O.nodeType === 3 && (c += O.nodeValue.length),
                            (S = O.firstChild) !== null; )
                                b = O,
                                O = S;
                            for (; ; ) {
                                if (O === t)
                                    break e;
                                if (b === l && ++g === u && (f = c),
                                b === n && ++p === a && (o = c),
                                (S = O.nextSibling) !== null)
                                    break;
                                O = b,
                                b = O.parentNode
                            }
                            O = S
                        }
                        l = f === -1 || o === -1 ? null : {
                            start: f,
                            end: o
                        }
                    } else
                        l = null
                }
            l = l || {
                start: 0,
                end: 0
            }
        } else
            l = null;
        for (Zc = {
            focusedElem: t,
            selectionRange: l
        },
        Rn = !1,
        Rt = e; Rt !== null; )
            if (e = Rt,
            t = e.child,
            (e.subtreeFlags & 1024) !== 0 && t !== null)
                t.return = e,
                Rt = t;
            else
                for (; Rt !== null; ) {
                    switch (e = Rt,
                    n = e.alternate,
                    t = e.flags,
                    e.tag) {
                    case 0:
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((t & 1024) !== 0 && n !== null) {
                            t = void 0,
                            l = e,
                            u = n.memoizedProps,
                            n = n.memoizedState,
                            a = l.stateNode;
                            try {
                                var L = Rl(l.type, u, l.elementType === l.type);
                                t = a.getSnapshotBeforeUpdate(L, n),
                                a.__reactInternalSnapshotBeforeUpdate = t
                            } catch (Y) {
                                dt(l, l.return, Y)
                            }
                        }
                        break;
                    case 3:
                        if ((t & 1024) !== 0) {
                            if (t = e.stateNode.containerInfo,
                            l = t.nodeType,
                            l === 9)
                                Kc(t);
                            else if (l === 1)
                                switch (t.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Kc(t);
                                    break;
                                default:
                                    t.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((t & 1024) !== 0)
                            throw Error(r(163))
                    }
                    if (t = e.sibling,
                    t !== null) {
                        t.return = e.return,
                        Rt = t;
                        break
                    }
                    Rt = e.return
                }
    }
    function Ir(t, e, l) {
        var a = l.flags;
        switch (l.tag) {
        case 0:
        case 11:
        case 15:
            ll(t, l),
            a & 4 && Ia(5, l);
            break;
        case 1:
            if (ll(t, l),
            a & 4)
                if (t = l.stateNode,
                e === null)
                    try {
                        t.componentDidMount()
                    } catch (c) {
                        dt(l, l.return, c)
                    }
                else {
                    var u = Rl(l.type, e.memoizedProps);
                    e = e.memoizedState;
                    try {
                        t.componentDidUpdate(u, e, t.__reactInternalSnapshotBeforeUpdate)
                    } catch (c) {
                        dt(l, l.return, c)
                    }
                }
            a & 64 && Jr(l),
            a & 512 && tu(l, l.return);
            break;
        case 3:
            if (ll(t, l),
            a & 64 && (t = l.updateQueue,
            t !== null)) {
                if (e = null,
                l.child !== null)
                    switch (l.child.tag) {
                    case 27:
                    case 5:
                        e = l.child.stateNode;
                        break;
                    case 1:
                        e = l.child.stateNode
                    }
                try {
                    Hs(t, e)
                } catch (c) {
                    dt(l, l.return, c)
                }
            }
            break;
        case 27:
            e === null && a & 4 && $r(l);
        case 26:
        case 5:
            ll(t, l),
            e === null && a & 4 && Wr(l),
            a & 512 && tu(l, l.return);
            break;
        case 12:
            ll(t, l);
            break;
        case 13:
            ll(t, l),
            a & 4 && lo(t, l),
            a & 64 && (t = l.memoizedState,
            t !== null && (t = t.dehydrated,
            t !== null && (l = g0.bind(null, l),
            j0(t, l))));
            break;
        case 22:
            if (a = l.memoizedState !== null || Ye,
            !a) {
                e = e !== null && e.memoizedState !== null || Et,
                u = Ye;
                var n = Et;
                Ye = a,
                (Et = e) && !n ? al(t, l, (l.subtreeFlags & 8772) !== 0) : ll(t, l),
                Ye = u,
                Et = n
            }
            break;
        case 30:
            break;
        default:
            ll(t, l)
        }
    }
    function to(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null,
        to(e)),
        t.child = null,
        t.deletions = null,
        t.sibling = null,
        t.tag === 5 && (e = t.stateNode,
        e !== null && Fn(e)),
        t.stateNode = null,
        t.return = null,
        t.dependencies = null,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.pendingProps = null,
        t.stateNode = null,
        t.updateQueue = null
    }
    var bt = null
      , Jt = !1;
    function Ge(t, e, l) {
        for (l = l.child; l !== null; )
            eo(t, e, l),
            l = l.sibling
    }
    function eo(t, e, l) {
        if (Pt && typeof Pt.onCommitFiberUnmount == "function")
            try {
                Pt.onCommitFiberUnmount(Ta, l)
            } catch {}
        switch (l.tag) {
        case 26:
            Et || Oe(l, e),
            Ge(t, e, l),
            l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode,
            l.parentNode.removeChild(l));
            break;
        case 27:
            Et || Oe(l, e);
            var a = bt
              , u = Jt;
            sl(l.type) && (bt = l.stateNode,
            Jt = !1),
            Ge(t, e, l),
            su(l.stateNode),
            bt = a,
            Jt = u;
            break;
        case 5:
            Et || Oe(l, e);
        case 6:
            if (a = bt,
            u = Jt,
            bt = null,
            Ge(t, e, l),
            bt = a,
            Jt = u,
            bt !== null)
                if (Jt)
                    try {
                        (bt.nodeType === 9 ? bt.body : bt.nodeName === "HTML" ? bt.ownerDocument.body : bt).removeChild(l.stateNode)
                    } catch (n) {
                        dt(l, e, n)
                    }
                else
                    try {
                        bt.removeChild(l.stateNode)
                    } catch (n) {
                        dt(l, e, n)
                    }
            break;
        case 18:
            bt !== null && (Jt ? (t = bt,
            Vo(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, l.stateNode),
            gu(t)) : Vo(bt, l.stateNode));
            break;
        case 4:
            a = bt,
            u = Jt,
            bt = l.stateNode.containerInfo,
            Jt = !0,
            Ge(t, e, l),
            bt = a,
            Jt = u;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Et || el(2, l, e),
            Et || el(4, l, e),
            Ge(t, e, l);
            break;
        case 1:
            Et || (Oe(l, e),
            a = l.stateNode,
            typeof a.componentWillUnmount == "function" && kr(l, e, a)),
            Ge(t, e, l);
            break;
        case 21:
            Ge(t, e, l);
            break;
        case 22:
            Et = (a = Et) || l.memoizedState !== null,
            Ge(t, e, l),
            Et = a;
            break;
        default:
            Ge(t, e, l)
        }
    }
    function lo(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
        t !== null && (t = t.memoizedState,
        t !== null && (t = t.dehydrated,
        t !== null))))
            try {
                gu(t)
            } catch (l) {
                dt(e, e.return, l)
            }
    }
    function s0(t) {
        switch (t.tag) {
        case 13:
        case 19:
            var e = t.stateNode;
            return e === null && (e = t.stateNode = new Pr),
            e;
        case 22:
            return t = t.stateNode,
            e = t._retryCache,
            e === null && (e = t._retryCache = new Pr),
            e;
        default:
            throw Error(r(435, t.tag))
        }
    }
    function bc(t, e) {
        var l = s0(t);
        e.forEach(function(a) {
            var u = b0.bind(null, t, a);
            l.has(a) || (l.add(a),
            a.then(u, u))
        })
    }
    function le(t, e) {
        var l = e.deletions;
        if (l !== null)
            for (var a = 0; a < l.length; a++) {
                var u = l[a]
                  , n = t
                  , c = e
                  , f = c;
                t: for (; f !== null; ) {
                    switch (f.tag) {
                    case 27:
                        if (sl(f.type)) {
                            bt = f.stateNode,
                            Jt = !1;
                            break t
                        }
                        break;
                    case 5:
                        bt = f.stateNode,
                        Jt = !1;
                        break t;
                    case 3:
                    case 4:
                        bt = f.stateNode.containerInfo,
                        Jt = !0;
                        break t
                    }
                    f = f.return
                }
                if (bt === null)
                    throw Error(r(160));
                eo(n, c, u),
                bt = null,
                Jt = !1,
                n = u.alternate,
                n !== null && (n.return = null),
                u.return = null
            }
        if (e.subtreeFlags & 13878)
            for (e = e.child; e !== null; )
                ao(e, t),
                e = e.sibling
    }
    var ge = null;
    function ao(t, e) {
        var l = t.alternate
          , a = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            le(e, t),
            ae(t),
            a & 4 && (el(3, t, t.return),
            Ia(3, t),
            el(5, t, t.return));
            break;
        case 1:
            le(e, t),
            ae(t),
            a & 512 && (Et || l === null || Oe(l, l.return)),
            a & 64 && Ye && (t = t.updateQueue,
            t !== null && (a = t.callbacks,
            a !== null && (l = t.shared.hiddenCallbacks,
            t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
            break;
        case 26:
            var u = ge;
            if (le(e, t),
            ae(t),
            a & 512 && (Et || l === null || Oe(l, l.return)),
            a & 4) {
                var n = l !== null ? l.memoizedState : null;
                if (a = t.memoizedState,
                l === null)
                    if (a === null)
                        if (t.stateNode === null) {
                            t: {
                                a = t.type,
                                l = t.memoizedProps,
                                u = u.ownerDocument || u;
                                e: switch (a) {
                                case "title":
                                    n = u.getElementsByTagName("title")[0],
                                    (!n || n[Oa] || n[Yt] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(a),
                                    u.head.insertBefore(n, u.querySelector("head > title"))),
                                    jt(n, a, l),
                                    n[Yt] = t,
                                    _t(n),
                                    a = n;
                                    break t;
                                case "link":
                                    var c = Po("link", "href", u).get(a + (l.href || ""));
                                    if (c) {
                                        for (var f = 0; f < c.length; f++)
                                            if (n = c[f],
                                            n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                                                c.splice(f, 1);
                                                break e
                                            }
                                    }
                                    n = u.createElement(a),
                                    jt(n, a, l),
                                    u.head.appendChild(n);
                                    break;
                                case "meta":
                                    if (c = Po("meta", "content", u).get(a + (l.content || ""))) {
                                        for (f = 0; f < c.length; f++)
                                            if (n = c[f],
                                            n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                                                c.splice(f, 1);
                                                break e
                                            }
                                    }
                                    n = u.createElement(a),
                                    jt(n, a, l),
                                    u.head.appendChild(n);
                                    break;
                                default:
                                    throw Error(r(468, a))
                                }
                                n[Yt] = t,
                                _t(n),
                                a = n
                            }
                            t.stateNode = a
                        } else
                            Io(u, t.type, t.stateNode);
                    else
                        t.stateNode = $o(u, a, t.memoizedProps);
                else
                    n !== a ? (n === null ? l.stateNode !== null && (l = l.stateNode,
                    l.parentNode.removeChild(l)) : n.count--,
                    a === null ? Io(u, t.type, t.stateNode) : $o(u, a, t.memoizedProps)) : a === null && t.stateNode !== null && yc(t, t.memoizedProps, l.memoizedProps)
            }
            break;
        case 27:
            le(e, t),
            ae(t),
            a & 512 && (Et || l === null || Oe(l, l.return)),
            l !== null && a & 4 && yc(t, t.memoizedProps, l.memoizedProps);
            break;
        case 5:
            if (le(e, t),
            ae(t),
            a & 512 && (Et || l === null || Oe(l, l.return)),
            t.flags & 32) {
                u = t.stateNode;
                try {
                    Ll(u, "")
                } catch (S) {
                    dt(t, t.return, S)
                }
            }
            a & 4 && t.stateNode != null && (u = t.memoizedProps,
            yc(t, u, l !== null ? l.memoizedProps : u)),
            a & 1024 && (gc = !0);
            break;
        case 6:
            if (le(e, t),
            ae(t),
            a & 4) {
                if (t.stateNode === null)
                    throw Error(r(162));
                a = t.memoizedProps,
                l = t.stateNode;
                try {
                    l.nodeValue = a
                } catch (S) {
                    dt(t, t.return, S)
                }
            }
            break;
        case 3:
            if (Dn = null,
            u = ge,
            ge = zn(e.containerInfo),
            le(e, t),
            ge = u,
            ae(t),
            a & 4 && l !== null && l.memoizedState.isDehydrated)
                try {
                    gu(e.containerInfo)
                } catch (S) {
                    dt(t, t.return, S)
                }
            gc && (gc = !1,
            uo(t));
            break;
        case 4:
            a = ge,
            ge = zn(t.stateNode.containerInfo),
            le(e, t),
            ae(t),
            ge = a;
            break;
        case 12:
            le(e, t),
            ae(t);
            break;
        case 13:
            le(e, t),
            ae(t),
            t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Oc = Te()),
            a & 4 && (a = t.updateQueue,
            a !== null && (t.updateQueue = null,
            bc(t, a)));
            break;
        case 22:
            u = t.memoizedState !== null;
            var o = l !== null && l.memoizedState !== null
              , g = Ye
              , p = Et;
            if (Ye = g || u,
            Et = p || o,
            le(e, t),
            Et = p,
            Ye = g,
            ae(t),
            a & 8192)
                t: for (e = t.stateNode,
                e._visibility = u ? e._visibility & -2 : e._visibility | 1,
                u && (l === null || o || Ye || Et || Nl(t)),
                l = null,
                e = t; ; ) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (l === null) {
                            o = l = e;
                            try {
                                if (n = o.stateNode,
                                u)
                                    c = n.style,
                                    typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none";
                                else {
                                    f = o.stateNode;
                                    var O = o.memoizedProps.style
                                      , b = O != null && O.hasOwnProperty("display") ? O.display : null;
                                    f.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim()
                                }
                            } catch (S) {
                                dt(o, o.return, S)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (l === null) {
                            o = e;
                            try {
                                o.stateNode.nodeValue = u ? "" : o.memoizedProps
                            } catch (S) {
                                dt(o, o.return, S)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break t;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break t;
                        l === e && (l = null),
                        e = e.return
                    }
                    l === e && (l = null),
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            a & 4 && (a = t.updateQueue,
            a !== null && (l = a.retryQueue,
            l !== null && (a.retryQueue = null,
            bc(t, l))));
            break;
        case 19:
            le(e, t),
            ae(t),
            a & 4 && (a = t.updateQueue,
            a !== null && (t.updateQueue = null,
            bc(t, a)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            le(e, t),
            ae(t)
        }
    }
    function ae(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var l, a = t.return; a !== null; ) {
                    if (Fr(a)) {
                        l = a;
                        break
                    }
                    a = a.return
                }
                if (l == null)
                    throw Error(r(160));
                switch (l.tag) {
                case 27:
                    var u = l.stateNode
                      , n = vc(t);
                    dn(t, n, u);
                    break;
                case 5:
                    var c = l.stateNode;
                    l.flags & 32 && (Ll(c, ""),
                    l.flags &= -33);
                    var f = vc(t);
                    dn(t, f, c);
                    break;
                case 3:
                case 4:
                    var o = l.stateNode.containerInfo
                      , g = vc(t);
                    mc(t, g, o);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (p) {
                dt(t, t.return, p)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }
    function uo(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null; ) {
                var e = t;
                uo(e),
                e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
                t = t.sibling
            }
    }
    function ll(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null; )
                Ir(t, e.alternate, e),
                e = e.sibling
    }
    function Nl(t) {
        for (t = t.child; t !== null; ) {
            var e = t;
            switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                el(4, e, e.return),
                Nl(e);
                break;
            case 1:
                Oe(e, e.return);
                var l = e.stateNode;
                typeof l.componentWillUnmount == "function" && kr(e, e.return, l),
                Nl(e);
                break;
            case 27:
                su(e.stateNode);
            case 26:
            case 5:
                Oe(e, e.return),
                Nl(e);
                break;
            case 22:
                e.memoizedState === null && Nl(e);
                break;
            case 30:
                Nl(e);
                break;
            default:
                Nl(e)
            }
            t = t.sibling
        }
    }
    function al(t, e, l) {
        for (l = l && (e.subtreeFlags & 8772) !== 0,
        e = e.child; e !== null; ) {
            var a = e.alternate
              , u = t
              , n = e
              , c = n.flags;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                al(u, n, l),
                Ia(4, n);
                break;
            case 1:
                if (al(u, n, l),
                a = n,
                u = a.stateNode,
                typeof u.componentDidMount == "function")
                    try {
                        u.componentDidMount()
                    } catch (g) {
                        dt(a, a.return, g)
                    }
                if (a = n,
                u = a.updateQueue,
                u !== null) {
                    var f = a.stateNode;
                    try {
                        var o = u.shared.hiddenCallbacks;
                        if (o !== null)
                            for (u.shared.hiddenCallbacks = null,
                            u = 0; u < o.length; u++)
                                qs(o[u], f)
                    } catch (g) {
                        dt(a, a.return, g)
                    }
                }
                l && c & 64 && Jr(n),
                tu(n, n.return);
                break;
            case 27:
                $r(n);
            case 26:
            case 5:
                al(u, n, l),
                l && a === null && c & 4 && Wr(n),
                tu(n, n.return);
                break;
            case 12:
                al(u, n, l);
                break;
            case 13:
                al(u, n, l),
                l && c & 4 && lo(u, n);
                break;
            case 22:
                n.memoizedState === null && al(u, n, l),
                tu(n, n.return);
                break;
            case 30:
                break;
            default:
                al(u, n, l)
            }
            e = e.sibling
        }
    }
    function Sc(t, e) {
        var l = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
        t = null,
        e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool),
        t !== l && (t != null && t.refCount++,
        l != null && Ya(l))
    }
    function pc(t, e) {
        t = null,
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        e = e.memoizedState.cache,
        e !== t && (e.refCount++,
        t != null && Ya(t))
    }
    function Me(t, e, l, a) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                no(t, e, l, a),
                e = e.sibling
    }
    function no(t, e, l, a) {
        var u = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Me(t, e, l, a),
            u & 2048 && Ia(9, e);
            break;
        case 1:
            Me(t, e, l, a);
            break;
        case 3:
            Me(t, e, l, a),
            u & 2048 && (t = null,
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            e = e.memoizedState.cache,
            e !== t && (e.refCount++,
            t != null && Ya(t)));
            break;
        case 12:
            if (u & 2048) {
                Me(t, e, l, a),
                t = e.stateNode;
                try {
                    var n = e.memoizedProps
                      , c = n.id
                      , f = n.onPostCommit;
                    typeof f == "function" && f(c, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                } catch (o) {
                    dt(e, e.return, o)
                }
            } else
                Me(t, e, l, a);
            break;
        case 13:
            Me(t, e, l, a);
            break;
        case 23:
            break;
        case 22:
            n = e.stateNode,
            c = e.alternate,
            e.memoizedState !== null ? n._visibility & 2 ? Me(t, e, l, a) : eu(t, e) : n._visibility & 2 ? Me(t, e, l, a) : (n._visibility |= 2,
            fa(t, e, l, a, (e.subtreeFlags & 10256) !== 0)),
            u & 2048 && Sc(c, e);
            break;
        case 24:
            Me(t, e, l, a),
            u & 2048 && pc(e.alternate, e);
            break;
        default:
            Me(t, e, l, a)
        }
    }
    function fa(t, e, l, a, u) {
        for (u = u && (e.subtreeFlags & 10256) !== 0,
        e = e.child; e !== null; ) {
            var n = t
              , c = e
              , f = l
              , o = a
              , g = c.flags;
            switch (c.tag) {
            case 0:
            case 11:
            case 15:
                fa(n, c, f, o, u),
                Ia(8, c);
                break;
            case 23:
                break;
            case 22:
                var p = c.stateNode;
                c.memoizedState !== null ? p._visibility & 2 ? fa(n, c, f, o, u) : eu(n, c) : (p._visibility |= 2,
                fa(n, c, f, o, u)),
                u && g & 2048 && Sc(c.alternate, c);
                break;
            case 24:
                fa(n, c, f, o, u),
                u && g & 2048 && pc(c.alternate, c);
                break;
            default:
                fa(n, c, f, o, u)
            }
            e = e.sibling
        }
    }
    function eu(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; ) {
                var l = t
                  , a = e
                  , u = a.flags;
                switch (a.tag) {
                case 22:
                    eu(l, a),
                    u & 2048 && Sc(a.alternate, a);
                    break;
                case 24:
                    eu(l, a),
                    u & 2048 && pc(a.alternate, a);
                    break;
                default:
                    eu(l, a)
                }
                e = e.sibling
            }
    }
    var lu = 8192;
    function sa(t) {
        if (t.subtreeFlags & lu)
            for (t = t.child; t !== null; )
                io(t),
                t = t.sibling
    }
    function io(t) {
        switch (t.tag) {
        case 26:
            sa(t),
            t.flags & lu && t.memoizedState !== null && k0(ge, t.memoizedState, t.memoizedProps);
            break;
        case 5:
            sa(t);
            break;
        case 3:
        case 4:
            var e = ge;
            ge = zn(t.stateNode.containerInfo),
            sa(t),
            ge = e;
            break;
        case 22:
            t.memoizedState === null && (e = t.alternate,
            e !== null && e.memoizedState !== null ? (e = lu,
            lu = 16777216,
            sa(t),
            lu = e) : sa(t));
            break;
        default:
            sa(t)
        }
    }
    function co(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child,
        t !== null)) {
            e.child = null;
            do
                e = t.sibling,
                t.sibling = null,
                t = e;
            while (t !== null)
        }
    }
    function au(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var a = e[l];
                    Rt = a,
                    so(a, t)
                }
            co(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                fo(t),
                t = t.sibling
    }
    function fo(t) {
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            au(t),
            t.flags & 2048 && el(9, t, t.return);
            break;
        case 3:
            au(t);
            break;
        case 12:
            au(t);
            break;
        case 22:
            var e = t.stateNode;
            t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3,
            yn(t)) : au(t);
            break;
        default:
            au(t)
        }
    }
    function yn(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var a = e[l];
                    Rt = a,
                    so(a, t)
                }
            co(t)
        }
        for (t = t.child; t !== null; ) {
            switch (e = t,
            e.tag) {
            case 0:
            case 11:
            case 15:
                el(8, e, e.return),
                yn(e);
                break;
            case 22:
                l = e.stateNode,
                l._visibility & 2 && (l._visibility &= -3,
                yn(e));
                break;
            default:
                yn(e)
            }
            t = t.sibling
        }
    }
    function so(t, e) {
        for (; Rt !== null; ) {
            var l = Rt;
            switch (l.tag) {
            case 0:
            case 11:
            case 15:
                el(8, l, e);
                break;
            case 23:
            case 22:
                if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
                    var a = l.memoizedState.cachePool.pool;
                    a != null && a.refCount++
                }
                break;
            case 24:
                Ya(l.memoizedState.cache)
            }
            if (a = l.child,
            a !== null)
                a.return = l,
                Rt = a;
            else
                t: for (l = t; Rt !== null; ) {
                    a = Rt;
                    var u = a.sibling
                      , n = a.return;
                    if (to(a),
                    a === l) {
                        Rt = null;
                        break t
                    }
                    if (u !== null) {
                        u.return = n,
                        Rt = u;
                        break t
                    }
                    Rt = n
                }
        }
    }
    var r0 = {
        getCacheForType: function(t) {
            var e = Gt(zt)
              , l = e.data.get(t);
            return l === void 0 && (l = t(),
            e.data.set(t, l)),
            l
        }
    }
      , o0 = typeof WeakMap == "function" ? WeakMap : Map
      , ct = 0
      , vt = null
      , I = null
      , et = 0
      , ft = 0
      , ue = null
      , ul = !1
      , ra = !1
      , Tc = !1
      , Xe = 0
      , Tt = 0
      , nl = 0
      , ql = 0
      , Ac = 0
      , ye = 0
      , oa = 0
      , uu = null
      , kt = null
      , Ec = !1
      , Oc = 0
      , vn = 1 / 0
      , mn = null
      , il = null
      , Ht = 0
      , cl = null
      , ha = null
      , da = 0
      , Mc = 0
      , zc = null
      , ro = null
      , nu = 0
      , xc = null;
    function ne() {
        if ((ct & 2) !== 0 && et !== 0)
            return et & -et;
        if (T.T !== null) {
            var t = ta;
            return t !== 0 ? t : Hc()
        }
        return zf()
    }
    function oo() {
        ye === 0 && (ye = (et & 536870912) === 0 || ut ? Af() : 536870912);
        var t = de.current;
        return t !== null && (t.flags |= 32),
        ye
    }
    function ie(t, e, l) {
        (t === vt && (ft === 2 || ft === 9) || t.cancelPendingCommit !== null) && (ya(t, 0),
        fl(t, et, ye, !1)),
        Ea(t, l),
        ((ct & 2) === 0 || t !== vt) && (t === vt && ((ct & 2) === 0 && (ql |= l),
        Tt === 4 && fl(t, et, ye, !1)),
        ze(t))
    }
    function ho(t, e, l) {
        if ((ct & 6) !== 0)
            throw Error(r(327));
        var a = !l && (e & 124) === 0 && (e & t.expiredLanes) === 0 || Aa(t, e)
          , u = a ? y0(t, e) : Uc(t, e, !0)
          , n = a;
        do {
            if (u === 0) {
                ra && !a && fl(t, e, 0, !1);
                break
            } else {
                if (l = t.current.alternate,
                n && !h0(l)) {
                    u = Uc(t, e, !1),
                    n = !1;
                    continue
                }
                if (u === 2) {
                    if (n = e,
                    t.errorRecoveryDisabledLanes & n)
                        var c = 0;
                    else
                        c = t.pendingLanes & -536870913,
                        c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
                    if (c !== 0) {
                        e = c;
                        t: {
                            var f = t;
                            u = uu;
                            var o = f.current.memoizedState.isDehydrated;
                            if (o && (ya(f, c).flags |= 256),
                            c = Uc(f, c, !1),
                            c !== 2) {
                                if (Tc && !o) {
                                    f.errorRecoveryDisabledLanes |= n,
                                    ql |= n,
                                    u = 4;
                                    break t
                                }
                                n = kt,
                                kt = u,
                                n !== null && (kt === null ? kt = n : kt.push.apply(kt, n))
                            }
                            u = c
                        }
                        if (n = !1,
                        u !== 2)
                            continue
                    }
                }
                if (u === 1) {
                    ya(t, 0),
                    fl(t, e, 0, !0);
                    break
                }
                t: {
                    switch (a = t,
                    n = u,
                    n) {
                    case 0:
                    case 1:
                        throw Error(r(345));
                    case 4:
                        if ((e & 4194048) !== e)
                            break;
                    case 6:
                        fl(a, e, ye, !ul);
                        break t;
                    case 2:
                        kt = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(r(329))
                    }
                    if ((e & 62914560) === e && (u = Oc + 300 - Te(),
                    10 < u)) {
                        if (fl(a, e, ye, !ul),
                        zu(a, 0, !0) !== 0)
                            break t;
                        a.timeoutHandle = Zo(yo.bind(null, a, l, kt, mn, Ec, e, ye, ql, oa, ul, n, 2, -0, 0), u);
                        break t
                    }
                    yo(a, l, kt, mn, Ec, e, ye, ql, oa, ul, n, 0, -0, 0)
                }
            }
            break
        } while (!0);
        ze(t)
    }
    function yo(t, e, l, a, u, n, c, f, o, g, p, O, b, S) {
        if (t.timeoutHandle = -1,
        O = e.subtreeFlags,
        (O & 8192 || (O & 16785408) === 16785408) && (hu = {
            stylesheets: null,
            count: 0,
            unsuspend: J0
        },
        io(e),
        O = W0(),
        O !== null)) {
            t.cancelPendingCommit = O(To.bind(null, t, e, n, l, a, u, c, f, o, p, 1, b, S)),
            fl(t, n, c, !g);
            return
        }
        To(t, e, n, l, a, u, c, f, o)
    }
    function h0(t) {
        for (var e = t; ; ) {
            var l = e.tag;
            if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue,
            l !== null && (l = l.stores,
            l !== null)))
                for (var a = 0; a < l.length; a++) {
                    var u = l[a]
                      , n = u.getSnapshot;
                    u = u.value;
                    try {
                        if (!te(n(), u))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (l = e.child,
            e.subtreeFlags & 16384 && l !== null)
                l.return = e,
                e = l;
            else {
                if (e === t)
                    break;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        return !0;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        }
        return !0
    }
    function fl(t, e, l, a) {
        e &= ~Ac,
        e &= ~ql,
        t.suspendedLanes |= e,
        t.pingedLanes &= ~e,
        a && (t.warmLanes |= e),
        a = t.expirationTimes;
        for (var u = e; 0 < u; ) {
            var n = 31 - It(u)
              , c = 1 << n;
            a[n] = -1,
            u &= ~c
        }
        l !== 0 && Of(t, l, e)
    }
    function gn() {
        return (ct & 6) === 0 ? (iu(0),
        !1) : !0
    }
    function Dc() {
        if (I !== null) {
            if (ft === 0)
                var t = I.return;
            else
                t = I,
                qe = xl = null,
                Ki(t),
                ia = null,
                Fa = 0,
                t = I;
            for (; t !== null; )
                wr(t.alternate, t),
                t = t.return;
            I = null
        }
    }
    function ya(t, e) {
        var l = t.timeoutHandle;
        l !== -1 && (t.timeoutHandle = -1,
        U0(l)),
        l = t.cancelPendingCommit,
        l !== null && (t.cancelPendingCommit = null,
        l()),
        Dc(),
        vt = t,
        I = l = Ue(t.current, null),
        et = e,
        ft = 0,
        ue = null,
        ul = !1,
        ra = Aa(t, e),
        Tc = !1,
        oa = ye = Ac = ql = nl = Tt = 0,
        kt = uu = null,
        Ec = !1,
        (e & 8) !== 0 && (e |= e & 32);
        var a = t.entangledLanes;
        if (a !== 0)
            for (t = t.entanglements,
            a &= e; 0 < a; ) {
                var u = 31 - It(a)
                  , n = 1 << u;
                e |= t[u],
                a &= ~n
            }
        return Xe = e,
        Qu(),
        l
    }
    function vo(t, e) {
        k = null,
        T.H = an,
        e === Xa || e === Ju ? (e = Rs(),
        ft = 3) : e === Ds ? (e = Rs(),
        ft = 4) : ft = e === Nr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1,
        ue = e,
        I === null && (Tt = 1,
        sn(t, se(e, t.current)))
    }
    function mo() {
        var t = T.H;
        return T.H = an,
        t === null ? an : t
    }
    function go() {
        var t = T.A;
        return T.A = r0,
        t
    }
    function _c() {
        Tt = 4,
        ul || (et & 4194048) !== et && de.current !== null || (ra = !0),
        (nl & 134217727) === 0 && (ql & 134217727) === 0 || vt === null || fl(vt, et, ye, !1)
    }
    function Uc(t, e, l) {
        var a = ct;
        ct |= 2;
        var u = mo()
          , n = go();
        (vt !== t || et !== e) && (mn = null,
        ya(t, e)),
        e = !1;
        var c = Tt;
        t: do
            try {
                if (ft !== 0 && I !== null) {
                    var f = I
                      , o = ue;
                    switch (ft) {
                    case 8:
                        Dc(),
                        c = 6;
                        break t;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        de.current === null && (e = !0);
                        var g = ft;
                        if (ft = 0,
                        ue = null,
                        va(t, f, o, g),
                        l && ra) {
                            c = 0;
                            break t
                        }
                        break;
                    default:
                        g = ft,
                        ft = 0,
                        ue = null,
                        va(t, f, o, g)
                    }
                }
                d0(),
                c = Tt;
                break
            } catch (p) {
                vo(t, p)
            }
        while (!0);
        return e && t.shellSuspendCounter++,
        qe = xl = null,
        ct = a,
        T.H = u,
        T.A = n,
        I === null && (vt = null,
        et = 0,
        Qu()),
        c
    }
    function d0() {
        for (; I !== null; )
            bo(I)
    }
    function y0(t, e) {
        var l = ct;
        ct |= 2;
        var a = mo()
          , u = go();
        vt !== t || et !== e ? (mn = null,
        vn = Te() + 500,
        ya(t, e)) : ra = Aa(t, e);
        t: do
            try {
                if (ft !== 0 && I !== null) {
                    e = I;
                    var n = ue;
                    e: switch (ft) {
                    case 1:
                        ft = 0,
                        ue = null,
                        va(t, e, n, 1);
                        break;
                    case 2:
                    case 9:
                        if (_s(n)) {
                            ft = 0,
                            ue = null,
                            So(e);
                            break
                        }
                        e = function() {
                            ft !== 2 && ft !== 9 || vt !== t || (ft = 7),
                            ze(t)
                        }
                        ,
                        n.then(e, e);
                        break t;
                    case 3:
                        ft = 7;
                        break t;
                    case 4:
                        ft = 5;
                        break t;
                    case 7:
                        _s(n) ? (ft = 0,
                        ue = null,
                        So(e)) : (ft = 0,
                        ue = null,
                        va(t, e, n, 7));
                        break;
                    case 5:
                        var c = null;
                        switch (I.tag) {
                        case 26:
                            c = I.memoizedState;
                        case 5:
                        case 27:
                            var f = I;
                            if (!c || th(c)) {
                                ft = 0,
                                ue = null;
                                var o = f.sibling;
                                if (o !== null)
                                    I = o;
                                else {
                                    var g = f.return;
                                    g !== null ? (I = g,
                                    bn(g)) : I = null
                                }
                                break e
                            }
                        }
                        ft = 0,
                        ue = null,
                        va(t, e, n, 5);
                        break;
                    case 6:
                        ft = 0,
                        ue = null,
                        va(t, e, n, 6);
                        break;
                    case 8:
                        Dc(),
                        Tt = 6;
                        break t;
                    default:
                        throw Error(r(462))
                    }
                }
                v0();
                break
            } catch (p) {
                vo(t, p)
            }
        while (!0);
        return qe = xl = null,
        T.H = a,
        T.A = u,
        ct = l,
        I !== null ? 0 : (vt = null,
        et = 0,
        Qu(),
        Tt)
    }
    function v0() {
        for (; I !== null && !Bh(); )
            bo(I)
    }
    function bo(t) {
        var e = Vr(t.alternate, t, Xe);
        t.memoizedProps = t.pendingProps,
        e === null ? bn(t) : I = e
    }
    function So(t) {
        var e = t
          , l = e.alternate;
        switch (e.tag) {
        case 15:
        case 0:
            e = Qr(l, e, e.pendingProps, e.type, void 0, et);
            break;
        case 11:
            e = Qr(l, e, e.pendingProps, e.type.render, e.ref, et);
            break;
        case 5:
            Ki(e);
        default:
            wr(l, e),
            e = I = Ss(e, Xe),
            e = Vr(l, e, Xe)
        }
        t.memoizedProps = t.pendingProps,
        e === null ? bn(t) : I = e
    }
    function va(t, e, l, a) {
        qe = xl = null,
        Ki(e),
        ia = null,
        Fa = 0;
        var u = e.return;
        try {
            if (u0(t, u, e, l, et)) {
                Tt = 1,
                sn(t, se(l, t.current)),
                I = null;
                return
            }
        } catch (n) {
            if (u !== null)
                throw I = u,
                n;
            Tt = 1,
            sn(t, se(l, t.current)),
            I = null;
            return
        }
        e.flags & 32768 ? (ut || a === 1 ? t = !0 : ra || (et & 536870912) !== 0 ? t = !1 : (ul = t = !0,
        (a === 2 || a === 9 || a === 3 || a === 6) && (a = de.current,
        a !== null && a.tag === 13 && (a.flags |= 16384))),
        po(e, t)) : bn(e)
    }
    function bn(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                po(e, ul);
                return
            }
            t = e.return;
            var l = i0(e.alternate, e, Xe);
            if (l !== null) {
                I = l;
                return
            }
            if (e = e.sibling,
            e !== null) {
                I = e;
                return
            }
            I = e = t
        } while (e !== null);
        Tt === 0 && (Tt = 5)
    }
    function po(t, e) {
        do {
            var l = c0(t.alternate, t);
            if (l !== null) {
                l.flags &= 32767,
                I = l;
                return
            }
            if (l = t.return,
            l !== null && (l.flags |= 32768,
            l.subtreeFlags = 0,
            l.deletions = null),
            !e && (t = t.sibling,
            t !== null)) {
                I = t;
                return
            }
            I = t = l
        } while (t !== null);
        Tt = 6,
        I = null
    }
    function To(t, e, l, a, u, n, c, f, o) {
        t.cancelPendingCommit = null;
        do
            Sn();
        while (Ht !== 0);
        if ((ct & 6) !== 0)
            throw Error(r(327));
        if (e !== null) {
            if (e === t.current)
                throw Error(r(177));
            if (n = e.lanes | e.childLanes,
            n |= pi,
            Jh(t, l, n, c, f, o),
            t === vt && (I = vt = null,
            et = 0),
            ha = e,
            cl = t,
            da = l,
            Mc = n,
            zc = u,
            ro = a,
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null,
            t.callbackPriority = 0,
            S0(Eu, function() {
                return zo(),
                null
            })) : (t.callbackNode = null,
            t.callbackPriority = 0),
            a = (e.flags & 13878) !== 0,
            (e.subtreeFlags & 13878) !== 0 || a) {
                a = T.T,
                T.T = null,
                u = q.p,
                q.p = 2,
                c = ct,
                ct |= 4;
                try {
                    f0(t, e, l)
                } finally {
                    ct = c,
                    q.p = u,
                    T.T = a
                }
            }
            Ht = 1,
            Ao(),
            Eo(),
            Oo()
        }
    }
    function Ao() {
        if (Ht === 1) {
            Ht = 0;
            var t = cl
              , e = ha
              , l = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || l) {
                l = T.T,
                T.T = null;
                var a = q.p;
                q.p = 2;
                var u = ct;
                ct |= 4;
                try {
                    ao(e, t);
                    var n = Zc
                      , c = ss(t.containerInfo)
                      , f = n.focusedElem
                      , o = n.selectionRange;
                    if (c !== f && f && f.ownerDocument && fs(f.ownerDocument.documentElement, f)) {
                        if (o !== null && vi(f)) {
                            var g = o.start
                              , p = o.end;
                            if (p === void 0 && (p = g),
                            "selectionStart"in f)
                                f.selectionStart = g,
                                f.selectionEnd = Math.min(p, f.value.length);
                            else {
                                var O = f.ownerDocument || document
                                  , b = O && O.defaultView || window;
                                if (b.getSelection) {
                                    var S = b.getSelection()
                                      , L = f.textContent.length
                                      , Y = Math.min(o.start, L)
                                      , ot = o.end === void 0 ? Y : Math.min(o.end, L);
                                    !S.extend && Y > ot && (c = ot,
                                    ot = Y,
                                    Y = c);
                                    var v = cs(f, Y)
                                      , y = cs(f, ot);
                                    if (v && y && (S.rangeCount !== 1 || S.anchorNode !== v.node || S.anchorOffset !== v.offset || S.focusNode !== y.node || S.focusOffset !== y.offset)) {
                                        var m = O.createRange();
                                        m.setStart(v.node, v.offset),
                                        S.removeAllRanges(),
                                        Y > ot ? (S.addRange(m),
                                        S.extend(y.node, y.offset)) : (m.setEnd(y.node, y.offset),
                                        S.addRange(m))
                                    }
                                }
                            }
                        }
                        for (O = [],
                        S = f; S = S.parentNode; )
                            S.nodeType === 1 && O.push({
                                element: S,
                                left: S.scrollLeft,
                                top: S.scrollTop
                            });
                        for (typeof f.focus == "function" && f.focus(),
                        f = 0; f < O.length; f++) {
                            var A = O[f];
                            A.element.scrollLeft = A.left,
                            A.element.scrollTop = A.top
                        }
                    }
                    Rn = !!Xc,
                    Zc = Xc = null
                } finally {
                    ct = u,
                    q.p = a,
                    T.T = l
                }
            }
            t.current = e,
            Ht = 2
        }
    }
    function Eo() {
        if (Ht === 2) {
            Ht = 0;
            var t = cl
              , e = ha
              , l = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || l) {
                l = T.T,
                T.T = null;
                var a = q.p;
                q.p = 2;
                var u = ct;
                ct |= 4;
                try {
                    Ir(t, e.alternate, e)
                } finally {
                    ct = u,
                    q.p = a,
                    T.T = l
                }
            }
            Ht = 3
        }
    }
    function Oo() {
        if (Ht === 4 || Ht === 3) {
            Ht = 0,
            Qh();
            var t = cl
              , e = ha
              , l = da
              , a = ro;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Ht = 5 : (Ht = 0,
            ha = cl = null,
            Mo(t, t.pendingLanes));
            var u = t.pendingLanes;
            if (u === 0 && (il = null),
            kn(l),
            e = e.stateNode,
            Pt && typeof Pt.onCommitFiberRoot == "function")
                try {
                    Pt.onCommitFiberRoot(Ta, e, void 0, (e.current.flags & 128) === 128)
                } catch {}
            if (a !== null) {
                e = T.T,
                u = q.p,
                q.p = 2,
                T.T = null;
                try {
                    for (var n = t.onRecoverableError, c = 0; c < a.length; c++) {
                        var f = a[c];
                        n(f.value, {
                            componentStack: f.stack
                        })
                    }
                } finally {
                    T.T = e,
                    q.p = u
                }
            }
            (da & 3) !== 0 && Sn(),
            ze(t),
            u = t.pendingLanes,
            (l & 4194090) !== 0 && (u & 42) !== 0 ? t === xc ? nu++ : (nu = 0,
            xc = t) : nu = 0,
            iu(0)
        }
    }
    function Mo(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache,
        e != null && (t.pooledCache = null,
        Ya(e)))
    }
    function Sn(t) {
        return Ao(),
        Eo(),
        Oo(),
        zo()
    }
    function zo() {
        if (Ht !== 5)
            return !1;
        var t = cl
          , e = Mc;
        Mc = 0;
        var l = kn(da)
          , a = T.T
          , u = q.p;
        try {
            q.p = 32 > l ? 32 : l,
            T.T = null,
            l = zc,
            zc = null;
            var n = cl
              , c = da;
            if (Ht = 0,
            ha = cl = null,
            da = 0,
            (ct & 6) !== 0)
                throw Error(r(331));
            var f = ct;
            if (ct |= 4,
            fo(n.current),
            no(n, n.current, c, l),
            ct = f,
            iu(0, !1),
            Pt && typeof Pt.onPostCommitFiberRoot == "function")
                try {
                    Pt.onPostCommitFiberRoot(Ta, n)
                } catch {}
            return !0
        } finally {
            q.p = u,
            T.T = a,
            Mo(t, e)
        }
    }
    function xo(t, e, l) {
        e = se(l, e),
        e = nc(t.stateNode, e, 2),
        t = $e(t, e, 2),
        t !== null && (Ea(t, 2),
        ze(t))
    }
    function dt(t, e, l) {
        if (t.tag === 3)
            xo(t, t, l);
        else
            for (; e !== null; ) {
                if (e.tag === 3) {
                    xo(e, t, l);
                    break
                } else if (e.tag === 1) {
                    var a = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (il === null || !il.has(a))) {
                        t = se(l, t),
                        l = Ur(2),
                        a = $e(e, l, 2),
                        a !== null && (Rr(l, a, e, t),
                        Ea(a, 2),
                        ze(a));
                        break
                    }
                }
                e = e.return
            }
    }
    function Rc(t, e, l) {
        var a = t.pingCache;
        if (a === null) {
            a = t.pingCache = new o0;
            var u = new Set;
            a.set(e, u)
        } else
            u = a.get(e),
            u === void 0 && (u = new Set,
            a.set(e, u));
        u.has(l) || (Tc = !0,
        u.add(l),
        t = m0.bind(null, t, e, l),
        e.then(t, t))
    }
    function m0(t, e, l) {
        var a = t.pingCache;
        a !== null && a.delete(e),
        t.pingedLanes |= t.suspendedLanes & l,
        t.warmLanes &= ~l,
        vt === t && (et & l) === l && (Tt === 4 || Tt === 3 && (et & 62914560) === et && 300 > Te() - Oc ? (ct & 2) === 0 && ya(t, 0) : Ac |= l,
        oa === et && (oa = 0)),
        ze(t)
    }
    function Do(t, e) {
        e === 0 && (e = Ef()),
        t = Fl(t, e),
        t !== null && (Ea(t, e),
        ze(t))
    }
    function g0(t) {
        var e = t.memoizedState
          , l = 0;
        e !== null && (l = e.retryLane),
        Do(t, l)
    }
    function b0(t, e) {
        var l = 0;
        switch (t.tag) {
        case 13:
            var a = t.stateNode
              , u = t.memoizedState;
            u !== null && (l = u.retryLane);
            break;
        case 19:
            a = t.stateNode;
            break;
        case 22:
            a = t.stateNode._retryCache;
            break;
        default:
            throw Error(r(314))
        }
        a !== null && a.delete(e),
        Do(t, l)
    }
    function S0(t, e) {
        return Vn(t, e)
    }
    var pn = null
      , ma = null
      , Nc = !1
      , Tn = !1
      , qc = !1
      , Hl = 0;
    function ze(t) {
        t !== ma && t.next === null && (ma === null ? pn = ma = t : ma = ma.next = t),
        Tn = !0,
        Nc || (Nc = !0,
        T0())
    }
    function iu(t, e) {
        if (!qc && Tn) {
            qc = !0;
            do
                for (var l = !1, a = pn; a !== null; ) {
                    if (t !== 0) {
                        var u = a.pendingLanes;
                        if (u === 0)
                            var n = 0;
                        else {
                            var c = a.suspendedLanes
                              , f = a.pingedLanes;
                            n = (1 << 31 - It(42 | t) + 1) - 1,
                            n &= u & ~(c & ~f),
                            n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0
                        }
                        n !== 0 && (l = !0,
                        No(a, n))
                    } else
                        n = et,
                        n = zu(a, a === vt ? n : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1),
                        (n & 3) === 0 || Aa(a, n) || (l = !0,
                        No(a, n));
                    a = a.next
                }
            while (l);
            qc = !1
        }
    }
    function p0() {
        _o()
    }
    function _o() {
        Tn = Nc = !1;
        var t = 0;
        Hl !== 0 && (_0() && (t = Hl),
        Hl = 0);
        for (var e = Te(), l = null, a = pn; a !== null; ) {
            var u = a.next
              , n = Uo(a, e);
            n === 0 ? (a.next = null,
            l === null ? pn = u : l.next = u,
            u === null && (ma = l)) : (l = a,
            (t !== 0 || (n & 3) !== 0) && (Tn = !0)),
            a = u
        }
        iu(t)
    }
    function Uo(t, e) {
        for (var l = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
            var c = 31 - It(n)
              , f = 1 << c
              , o = u[c];
            o === -1 ? ((f & l) === 0 || (f & a) !== 0) && (u[c] = wh(f, e)) : o <= e && (t.expiredLanes |= f),
            n &= ~f
        }
        if (e = vt,
        l = et,
        l = zu(t, t === e ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a = t.callbackNode,
        l === 0 || t === e && (ft === 2 || ft === 9) || t.cancelPendingCommit !== null)
            return a !== null && a !== null && Kn(a),
            t.callbackNode = null,
            t.callbackPriority = 0;
        if ((l & 3) === 0 || Aa(t, l)) {
            if (e = l & -l,
            e === t.callbackPriority)
                return e;
            switch (a !== null && Kn(a),
            kn(l)) {
            case 2:
            case 8:
                l = pf;
                break;
            case 32:
                l = Eu;
                break;
            case 268435456:
                l = Tf;
                break;
            default:
                l = Eu
            }
            return a = Ro.bind(null, t),
            l = Vn(l, a),
            t.callbackPriority = e,
            t.callbackNode = l,
            e
        }
        return a !== null && a !== null && Kn(a),
        t.callbackPriority = 2,
        t.callbackNode = null,
        2
    }
    function Ro(t, e) {
        if (Ht !== 0 && Ht !== 5)
            return t.callbackNode = null,
            t.callbackPriority = 0,
            null;
        var l = t.callbackNode;
        if (Sn() && t.callbackNode !== l)
            return null;
        var a = et;
        return a = zu(t, t === vt ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a === 0 ? null : (ho(t, a, e),
        Uo(t, Te()),
        t.callbackNode != null && t.callbackNode === l ? Ro.bind(null, t) : null)
    }
    function No(t, e) {
        if (Sn())
            return null;
        ho(t, e, !0)
    }
    function T0() {
        R0(function() {
            (ct & 6) !== 0 ? Vn(Sf, p0) : _o()
        })
    }
    function Hc() {
        return Hl === 0 && (Hl = Af()),
        Hl
    }
    function qo(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ru("" + t)
    }
    function Ho(t, e) {
        var l = e.ownerDocument.createElement("input");
        return l.name = e.name,
        l.value = e.value,
        t.id && l.setAttribute("form", t.id),
        e.parentNode.insertBefore(l, e),
        t = new FormData(t),
        l.parentNode.removeChild(l),
        t
    }
    function A0(t, e, l, a, u) {
        if (e === "submit" && l && l.stateNode === u) {
            var n = qo((u[Vt] || null).action)
              , c = a.submitter;
            c && (e = (e = c[Vt] || null) ? qo(e.formAction) : c.getAttribute("formAction"),
            e !== null && (n = e,
            c = null));
            var f = new ju("action","action",null,a,u);
            t.push({
                event: f,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (a.defaultPrevented) {
                            if (Hl !== 0) {
                                var o = c ? Ho(u, c) : new FormData(u);
                                tc(l, {
                                    pending: !0,
                                    data: o,
                                    method: u.method,
                                    action: n
                                }, null, o)
                            }
                        } else
                            typeof n == "function" && (f.preventDefault(),
                            o = c ? Ho(u, c) : new FormData(u),
                            tc(l, {
                                pending: !0,
                                data: o,
                                method: u.method,
                                action: n
                            }, n, o))
                    },
                    currentTarget: u
                }]
            })
        }
    }
    for (var jc = 0; jc < Si.length; jc++) {
        var Cc = Si[jc]
          , E0 = Cc.toLowerCase()
          , O0 = Cc[0].toUpperCase() + Cc.slice(1);
        me(E0, "on" + O0)
    }
    me(hs, "onAnimationEnd"),
    me(ds, "onAnimationIteration"),
    me(ys, "onAnimationStart"),
    me("dblclick", "onDoubleClick"),
    me("focusin", "onFocus"),
    me("focusout", "onBlur"),
    me(Xd, "onTransitionRun"),
    me(Zd, "onTransitionStart"),
    me(Ld, "onTransitionCancel"),
    me(vs, "onTransitionEnd"),
    Gl("onMouseEnter", ["mouseout", "mouseover"]),
    Gl("onMouseLeave", ["mouseout", "mouseover"]),
    Gl("onPointerEnter", ["pointerout", "pointerover"]),
    Gl("onPointerLeave", ["pointerout", "pointerover"]),
    bl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    bl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    bl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    bl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    bl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    bl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var cu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , M0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cu));
    function jo(t, e) {
        e = (e & 4) !== 0;
        for (var l = 0; l < t.length; l++) {
            var a = t[l]
              , u = a.event;
            a = a.listeners;
            t: {
                var n = void 0;
                if (e)
                    for (var c = a.length - 1; 0 <= c; c--) {
                        var f = a[c]
                          , o = f.instance
                          , g = f.currentTarget;
                        if (f = f.listener,
                        o !== n && u.isPropagationStopped())
                            break t;
                        n = f,
                        u.currentTarget = g;
                        try {
                            n(u)
                        } catch (p) {
                            fn(p)
                        }
                        u.currentTarget = null,
                        n = o
                    }
                else
                    for (c = 0; c < a.length; c++) {
                        if (f = a[c],
                        o = f.instance,
                        g = f.currentTarget,
                        f = f.listener,
                        o !== n && u.isPropagationStopped())
                            break t;
                        n = f,
                        u.currentTarget = g;
                        try {
                            n(u)
                        } catch (p) {
                            fn(p)
                        }
                        u.currentTarget = null,
                        n = o
                    }
            }
        }
    }
    function tt(t, e) {
        var l = e[Wn];
        l === void 0 && (l = e[Wn] = new Set);
        var a = t + "__bubble";
        l.has(a) || (Co(e, t, 2, !1),
        l.add(a))
    }
    function Bc(t, e, l) {
        var a = 0;
        e && (a |= 4),
        Co(l, t, a, e)
    }
    var An = "_reactListening" + Math.random().toString(36).slice(2);
    function Qc(t) {
        if (!t[An]) {
            t[An] = !0,
            Df.forEach(function(l) {
                l !== "selectionchange" && (M0.has(l) || Bc(l, !1, t),
                Bc(l, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[An] || (e[An] = !0,
            Bc("selectionchange", !1, e))
        }
    }
    function Co(t, e, l, a) {
        switch (ih(e)) {
        case 2:
            var u = P0;
            break;
        case 8:
            u = I0;
            break;
        default:
            u = Pc
        }
        l = u.bind(null, e, l, t),
        u = void 0,
        !ii || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0),
        a ? u !== void 0 ? t.addEventListener(e, l, {
            capture: !0,
            passive: u
        }) : t.addEventListener(e, l, !0) : u !== void 0 ? t.addEventListener(e, l, {
            passive: u
        }) : t.addEventListener(e, l, !1)
    }
    function Yc(t, e, l, a, u) {
        var n = a;
        if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
            t: for (; ; ) {
                if (a === null)
                    return;
                var c = a.tag;
                if (c === 3 || c === 4) {
                    var f = a.stateNode.containerInfo;
                    if (f === u)
                        break;
                    if (c === 4)
                        for (c = a.return; c !== null; ) {
                            var o = c.tag;
                            if ((o === 3 || o === 4) && c.stateNode.containerInfo === u)
                                return;
                            c = c.return
                        }
                    for (; f !== null; ) {
                        if (c = Bl(f),
                        c === null)
                            return;
                        if (o = c.tag,
                        o === 5 || o === 6 || o === 26 || o === 27) {
                            a = n = c;
                            continue t
                        }
                        f = f.parentNode
                    }
                }
                a = a.return
            }
        Zf(function() {
            var g = n
              , p = ui(l)
              , O = [];
            t: {
                var b = ms.get(t);
                if (b !== void 0) {
                    var S = ju
                      , L = t;
                    switch (t) {
                    case "keypress":
                        if (qu(l) === 0)
                            break t;
                    case "keydown":
                    case "keyup":
                        S = Sd;
                        break;
                    case "focusin":
                        L = "focus",
                        S = ri;
                        break;
                    case "focusout":
                        L = "blur",
                        S = ri;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        S = ri;
                        break;
                    case "click":
                        if (l.button === 2)
                            break t;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        S = Kf;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        S = cd;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        S = Ad;
                        break;
                    case hs:
                    case ds:
                    case ys:
                        S = rd;
                        break;
                    case vs:
                        S = Od;
                        break;
                    case "scroll":
                    case "scrollend":
                        S = nd;
                        break;
                    case "wheel":
                        S = zd;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        S = hd;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        S = Jf;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        S = Dd
                    }
                    var Y = (e & 4) !== 0
                      , ot = !Y && (t === "scroll" || t === "scrollend")
                      , v = Y ? b !== null ? b + "Capture" : null : b;
                    Y = [];
                    for (var y = g, m; y !== null; ) {
                        var A = y;
                        if (m = A.stateNode,
                        A = A.tag,
                        A !== 5 && A !== 26 && A !== 27 || m === null || v === null || (A = za(y, v),
                        A != null && Y.push(fu(y, A, m))),
                        ot)
                            break;
                        y = y.return
                    }
                    0 < Y.length && (b = new S(b,L,null,l,p),
                    O.push({
                        event: b,
                        listeners: Y
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (b = t === "mouseover" || t === "pointerover",
                    S = t === "mouseout" || t === "pointerout",
                    b && l !== ai && (L = l.relatedTarget || l.fromElement) && (Bl(L) || L[Cl]))
                        break t;
                    if ((S || b) && (b = p.window === p ? p : (b = p.ownerDocument) ? b.defaultView || b.parentWindow : window,
                    S ? (L = l.relatedTarget || l.toElement,
                    S = g,
                    L = L ? Bl(L) : null,
                    L !== null && (ot = x(L),
                    Y = L.tag,
                    L !== ot || Y !== 5 && Y !== 27 && Y !== 6) && (L = null)) : (S = null,
                    L = g),
                    S !== L)) {
                        if (Y = Kf,
                        A = "onMouseLeave",
                        v = "onMouseEnter",
                        y = "mouse",
                        (t === "pointerout" || t === "pointerover") && (Y = Jf,
                        A = "onPointerLeave",
                        v = "onPointerEnter",
                        y = "pointer"),
                        ot = S == null ? b : Ma(S),
                        m = L == null ? b : Ma(L),
                        b = new Y(A,y + "leave",S,l,p),
                        b.target = ot,
                        b.relatedTarget = m,
                        A = null,
                        Bl(p) === g && (Y = new Y(v,y + "enter",L,l,p),
                        Y.target = m,
                        Y.relatedTarget = ot,
                        A = Y),
                        ot = A,
                        S && L)
                            e: {
                                for (Y = S,
                                v = L,
                                y = 0,
                                m = Y; m; m = ga(m))
                                    y++;
                                for (m = 0,
                                A = v; A; A = ga(A))
                                    m++;
                                for (; 0 < y - m; )
                                    Y = ga(Y),
                                    y--;
                                for (; 0 < m - y; )
                                    v = ga(v),
                                    m--;
                                for (; y--; ) {
                                    if (Y === v || v !== null && Y === v.alternate)
                                        break e;
                                    Y = ga(Y),
                                    v = ga(v)
                                }
                                Y = null
                            }
                        else
                            Y = null;
                        S !== null && Bo(O, b, S, Y, !1),
                        L !== null && ot !== null && Bo(O, ot, L, Y, !0)
                    }
                }
                t: {
                    if (b = g ? Ma(g) : window,
                    S = b.nodeName && b.nodeName.toLowerCase(),
                    S === "select" || S === "input" && b.type === "file")
                        var C = es;
                    else if (If(b))
                        if (ls)
                            C = Qd;
                        else {
                            C = Cd;
                            var W = jd
                        }
                    else
                        S = b.nodeName,
                        !S || S.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? g && li(g.elementType) && (C = es) : C = Bd;
                    if (C && (C = C(t, g))) {
                        ts(O, C, l, p);
                        break t
                    }
                    W && W(t, b, g),
                    t === "focusout" && g && b.type === "number" && g.memoizedProps.value != null && ei(b, "number", b.value)
                }
                switch (W = g ? Ma(g) : window,
                t) {
                case "focusin":
                    (If(W) || W.contentEditable === "true") && (Jl = W,
                    mi = g,
                    Ha = null);
                    break;
                case "focusout":
                    Ha = mi = Jl = null;
                    break;
                case "mousedown":
                    gi = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    gi = !1,
                    rs(O, l, p);
                    break;
                case "selectionchange":
                    if (Gd)
                        break;
                case "keydown":
                case "keyup":
                    rs(O, l, p)
                }
                var B;
                if (hi)
                    t: {
                        switch (t) {
                        case "compositionstart":
                            var G = "onCompositionStart";
                            break t;
                        case "compositionend":
                            G = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            G = "onCompositionUpdate";
                            break t
                        }
                        G = void 0
                    }
                else
                    wl ? $f(t, l) && (G = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (G = "onCompositionStart");
                G && (kf && l.locale !== "ko" && (wl || G !== "onCompositionStart" ? G === "onCompositionEnd" && wl && (B = Lf()) : (Je = p,
                ci = "value"in Je ? Je.value : Je.textContent,
                wl = !0)),
                W = En(g, G),
                0 < W.length && (G = new wf(G,t,null,l,p),
                O.push({
                    event: G,
                    listeners: W
                }),
                B ? G.data = B : (B = Pf(l),
                B !== null && (G.data = B)))),
                (B = Ud ? Rd(t, l) : Nd(t, l)) && (G = En(g, "onBeforeInput"),
                0 < G.length && (W = new wf("onBeforeInput","beforeinput",null,l,p),
                O.push({
                    event: W,
                    listeners: G
                }),
                W.data = B)),
                A0(O, t, g, l, p)
            }
            jo(O, e)
        })
    }
    function fu(t, e, l) {
        return {
            instance: t,
            listener: e,
            currentTarget: l
        }
    }
    function En(t, e) {
        for (var l = e + "Capture", a = []; t !== null; ) {
            var u = t
              , n = u.stateNode;
            if (u = u.tag,
            u !== 5 && u !== 26 && u !== 27 || n === null || (u = za(t, l),
            u != null && a.unshift(fu(t, u, n)),
            u = za(t, e),
            u != null && a.push(fu(t, u, n))),
            t.tag === 3)
                return a;
            t = t.return
        }
        return []
    }
    function ga(t) {
        if (t === null)
            return null;
        do
            t = t.return;
        while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }
    function Bo(t, e, l, a, u) {
        for (var n = e._reactName, c = []; l !== null && l !== a; ) {
            var f = l
              , o = f.alternate
              , g = f.stateNode;
            if (f = f.tag,
            o !== null && o === a)
                break;
            f !== 5 && f !== 26 && f !== 27 || g === null || (o = g,
            u ? (g = za(l, n),
            g != null && c.unshift(fu(l, g, o))) : u || (g = za(l, n),
            g != null && c.push(fu(l, g, o)))),
            l = l.return
        }
        c.length !== 0 && t.push({
            event: e,
            listeners: c
        })
    }
    var z0 = /\r\n?/g
      , x0 = /\u0000|\uFFFD/g;
    function Qo(t) {
        return (typeof t == "string" ? t : "" + t).replace(z0, `
`).replace(x0, "")
    }
    function Yo(t, e) {
        return e = Qo(e),
        Qo(t) === e
    }
    function On() {}
    function rt(t, e, l, a, u, n) {
        switch (l) {
        case "children":
            typeof a == "string" ? e === "body" || e === "textarea" && a === "" || Ll(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && Ll(t, "" + a);
            break;
        case "className":
            Du(t, "class", a);
            break;
        case "tabIndex":
            Du(t, "tabindex", a);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            Du(t, l, a);
            break;
        case "style":
            Gf(t, a, n);
            break;
        case "data":
            if (e !== "object") {
                Du(t, "data", a);
                break
            }
        case "src":
        case "href":
            if (a === "" && (e !== "a" || l !== "href")) {
                t.removeAttribute(l);
                break
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(l);
                break
            }
            a = Ru("" + a),
            t.setAttribute(l, a);
            break;
        case "action":
        case "formAction":
            if (typeof a == "function") {
                t.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof n == "function" && (l === "formAction" ? (e !== "input" && rt(t, e, "name", u.name, u, null),
                rt(t, e, "formEncType", u.formEncType, u, null),
                rt(t, e, "formMethod", u.formMethod, u, null),
                rt(t, e, "formTarget", u.formTarget, u, null)) : (rt(t, e, "encType", u.encType, u, null),
                rt(t, e, "method", u.method, u, null),
                rt(t, e, "target", u.target, u, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(l);
                break
            }
            a = Ru("" + a),
            t.setAttribute(l, a);
            break;
        case "onClick":
            a != null && (t.onclick = On);
            break;
        case "onScroll":
            a != null && tt("scroll", t);
            break;
        case "onScrollEnd":
            a != null && tt("scrollend", t);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(r(61));
                if (l = a.__html,
                l != null) {
                    if (u.children != null)
                        throw Error(r(60));
                    t.innerHTML = l
                }
            }
            break;
        case "multiple":
            t.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "muted":
            t.muted = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                t.removeAttribute("xlink:href");
                break
            }
            l = Ru("" + a),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "" + a) : t.removeAttribute(l);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
            break;
        case "capture":
        case "download":
            a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
            break;
        case "rowSpan":
        case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
            break;
        case "popover":
            tt("beforetoggle", t),
            tt("toggle", t),
            xu(t, "popover", a);
            break;
        case "xlinkActuate":
            De(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
        case "xlinkArcrole":
            De(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
        case "xlinkRole":
            De(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
        case "xlinkShow":
            De(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
        case "xlinkTitle":
            De(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
        case "xlinkType":
            De(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
        case "xmlBase":
            De(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
        case "xmlLang":
            De(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
        case "xmlSpace":
            De(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
        case "is":
            xu(t, "is", a);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = ad.get(l) || l,
            xu(t, l, a))
        }
    }
    function Gc(t, e, l, a, u, n) {
        switch (l) {
        case "style":
            Gf(t, a, n);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(r(61));
                if (l = a.__html,
                l != null) {
                    if (u.children != null)
                        throw Error(r(60));
                    t.innerHTML = l
                }
            }
            break;
        case "children":
            typeof a == "string" ? Ll(t, a) : (typeof a == "number" || typeof a == "bigint") && Ll(t, "" + a);
            break;
        case "onScroll":
            a != null && tt("scroll", t);
            break;
        case "onScrollEnd":
            a != null && tt("scrollend", t);
            break;
        case "onClick":
            a != null && (t.onclick = On);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!_f.hasOwnProperty(l))
                t: {
                    if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"),
                    e = l.slice(2, u ? l.length - 7 : void 0),
                    n = t[Vt] || null,
                    n = n != null ? n[l] : null,
                    typeof n == "function" && t.removeEventListener(e, n, u),
                    typeof a == "function")) {
                        typeof n != "function" && n !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)),
                        t.addEventListener(e, a, u);
                        break t
                    }
                    l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : xu(t, l, a)
                }
        }
    }
    function jt(t, e, l) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            tt("error", t),
            tt("load", t);
            var a = !1, u = !1, n;
            for (n in l)
                if (l.hasOwnProperty(n)) {
                    var c = l[n];
                    if (c != null)
                        switch (n) {
                        case "src":
                            a = !0;
                            break;
                        case "srcSet":
                            u = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, e));
                        default:
                            rt(t, e, n, c, l, null)
                        }
                }
            u && rt(t, e, "srcSet", l.srcSet, l, null),
            a && rt(t, e, "src", l.src, l, null);
            return;
        case "input":
            tt("invalid", t);
            var f = n = c = u = null
              , o = null
              , g = null;
            for (a in l)
                if (l.hasOwnProperty(a)) {
                    var p = l[a];
                    if (p != null)
                        switch (a) {
                        case "name":
                            u = p;
                            break;
                        case "type":
                            c = p;
                            break;
                        case "checked":
                            o = p;
                            break;
                        case "defaultChecked":
                            g = p;
                            break;
                        case "value":
                            n = p;
                            break;
                        case "defaultValue":
                            f = p;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (p != null)
                                throw Error(r(137, e));
                            break;
                        default:
                            rt(t, e, a, p, l, null)
                        }
                }
            Cf(t, n, f, o, g, c, u, !1),
            _u(t);
            return;
        case "select":
            tt("invalid", t),
            a = c = n = null;
            for (u in l)
                if (l.hasOwnProperty(u) && (f = l[u],
                f != null))
                    switch (u) {
                    case "value":
                        n = f;
                        break;
                    case "defaultValue":
                        c = f;
                        break;
                    case "multiple":
                        a = f;
                    default:
                        rt(t, e, u, f, l, null)
                    }
            e = n,
            l = c,
            t.multiple = !!a,
            e != null ? Zl(t, !!a, e, !1) : l != null && Zl(t, !!a, l, !0);
            return;
        case "textarea":
            tt("invalid", t),
            n = u = a = null;
            for (c in l)
                if (l.hasOwnProperty(c) && (f = l[c],
                f != null))
                    switch (c) {
                    case "value":
                        a = f;
                        break;
                    case "defaultValue":
                        u = f;
                        break;
                    case "children":
                        n = f;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (f != null)
                            throw Error(r(91));
                        break;
                    default:
                        rt(t, e, c, f, l, null)
                    }
            Qf(t, a, u, n),
            _u(t);
            return;
        case "option":
            for (o in l)
                l.hasOwnProperty(o) && (a = l[o],
                a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : rt(t, e, o, a, l, null));
            return;
        case "dialog":
            tt("beforetoggle", t),
            tt("toggle", t),
            tt("cancel", t),
            tt("close", t);
            break;
        case "iframe":
        case "object":
            tt("load", t);
            break;
        case "video":
        case "audio":
            for (a = 0; a < cu.length; a++)
                tt(cu[a], t);
            break;
        case "image":
            tt("error", t),
            tt("load", t);
            break;
        case "details":
            tt("toggle", t);
            break;
        case "embed":
        case "source":
        case "link":
            tt("error", t),
            tt("load", t);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (g in l)
                if (l.hasOwnProperty(g) && (a = l[g],
                a != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(r(137, e));
                    default:
                        rt(t, e, g, a, l, null)
                    }
            return;
        default:
            if (li(e)) {
                for (p in l)
                    l.hasOwnProperty(p) && (a = l[p],
                    a !== void 0 && Gc(t, e, p, a, l, void 0));
                return
            }
        }
        for (f in l)
            l.hasOwnProperty(f) && (a = l[f],
            a != null && rt(t, e, f, a, l, null))
    }
    function D0(t, e, l, a) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var u = null
              , n = null
              , c = null
              , f = null
              , o = null
              , g = null
              , p = null;
            for (S in l) {
                var O = l[S];
                if (l.hasOwnProperty(S) && O != null)
                    switch (S) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        o = O;
                    default:
                        a.hasOwnProperty(S) || rt(t, e, S, null, a, O)
                    }
            }
            for (var b in a) {
                var S = a[b];
                if (O = l[b],
                a.hasOwnProperty(b) && (S != null || O != null))
                    switch (b) {
                    case "type":
                        n = S;
                        break;
                    case "name":
                        u = S;
                        break;
                    case "checked":
                        g = S;
                        break;
                    case "defaultChecked":
                        p = S;
                        break;
                    case "value":
                        c = S;
                        break;
                    case "defaultValue":
                        f = S;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (S != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        S !== O && rt(t, e, b, S, a, O)
                    }
            }
            ti(t, c, f, o, g, p, n, u);
            return;
        case "select":
            S = c = f = b = null;
            for (n in l)
                if (o = l[n],
                l.hasOwnProperty(n) && o != null)
                    switch (n) {
                    case "value":
                        break;
                    case "multiple":
                        S = o;
                    default:
                        a.hasOwnProperty(n) || rt(t, e, n, null, a, o)
                    }
            for (u in a)
                if (n = a[u],
                o = l[u],
                a.hasOwnProperty(u) && (n != null || o != null))
                    switch (u) {
                    case "value":
                        b = n;
                        break;
                    case "defaultValue":
                        f = n;
                        break;
                    case "multiple":
                        c = n;
                    default:
                        n !== o && rt(t, e, u, n, a, o)
                    }
            e = f,
            l = c,
            a = S,
            b != null ? Zl(t, !!l, b, !1) : !!a != !!l && (e != null ? Zl(t, !!l, e, !0) : Zl(t, !!l, l ? [] : "", !1));
            return;
        case "textarea":
            S = b = null;
            for (f in l)
                if (u = l[f],
                l.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
                    switch (f) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        rt(t, e, f, null, a, u)
                    }
            for (c in a)
                if (u = a[c],
                n = l[c],
                a.hasOwnProperty(c) && (u != null || n != null))
                    switch (c) {
                    case "value":
                        b = u;
                        break;
                    case "defaultValue":
                        S = u;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (u != null)
                            throw Error(r(91));
                        break;
                    default:
                        u !== n && rt(t, e, c, u, a, n)
                    }
            Bf(t, b, S);
            return;
        case "option":
            for (var L in l)
                b = l[L],
                l.hasOwnProperty(L) && b != null && !a.hasOwnProperty(L) && (L === "selected" ? t.selected = !1 : rt(t, e, L, null, a, b));
            for (o in a)
                b = a[o],
                S = l[o],
                a.hasOwnProperty(o) && b !== S && (b != null || S != null) && (o === "selected" ? t.selected = b && typeof b != "function" && typeof b != "symbol" : rt(t, e, o, b, a, S));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var Y in l)
                b = l[Y],
                l.hasOwnProperty(Y) && b != null && !a.hasOwnProperty(Y) && rt(t, e, Y, null, a, b);
            for (g in a)
                if (b = a[g],
                S = l[g],
                a.hasOwnProperty(g) && b !== S && (b != null || S != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (b != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        rt(t, e, g, b, a, S)
                    }
            return;
        default:
            if (li(e)) {
                for (var ot in l)
                    b = l[ot],
                    l.hasOwnProperty(ot) && b !== void 0 && !a.hasOwnProperty(ot) && Gc(t, e, ot, void 0, a, b);
                for (p in a)
                    b = a[p],
                    S = l[p],
                    !a.hasOwnProperty(p) || b === S || b === void 0 && S === void 0 || Gc(t, e, p, b, a, S);
                return
            }
        }
        for (var v in l)
            b = l[v],
            l.hasOwnProperty(v) && b != null && !a.hasOwnProperty(v) && rt(t, e, v, null, a, b);
        for (O in a)
            b = a[O],
            S = l[O],
            !a.hasOwnProperty(O) || b === S || b == null && S == null || rt(t, e, O, b, a, S)
    }
    var Xc = null
      , Zc = null;
    function Mn(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    function Go(t) {
        switch (t) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function Xo(t, e) {
        if (t === 0)
            switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return t === 1 && e === "foreignObject" ? 0 : t
    }
    function Lc(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Vc = null;
    function _0() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Vc ? !1 : (Vc = t,
        !0) : (Vc = null,
        !1)
    }
    var Zo = typeof setTimeout == "function" ? setTimeout : void 0
      , U0 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Lo = typeof Promise == "function" ? Promise : void 0
      , R0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lo < "u" ? function(t) {
        return Lo.resolve(null).then(t).catch(N0)
    }
    : Zo;
    function N0(t) {
        setTimeout(function() {
            throw t
        })
    }
    function sl(t) {
        return t === "head"
    }
    function Vo(t, e) {
        var l = e
          , a = 0
          , u = 0;
        do {
            var n = l.nextSibling;
            if (t.removeChild(l),
            n && n.nodeType === 8)
                if (l = n.data,
                l === "/$") {
                    if (0 < a && 8 > a) {
                        l = a;
                        var c = t.ownerDocument;
                        if (l & 1 && su(c.documentElement),
                        l & 2 && su(c.body),
                        l & 4)
                            for (l = c.head,
                            su(l),
                            c = l.firstChild; c; ) {
                                var f = c.nextSibling
                                  , o = c.nodeName;
                                c[Oa] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c),
                                c = f
                            }
                    }
                    if (u === 0) {
                        t.removeChild(n),
                        gu(e);
                        return
                    }
                    u--
                } else
                    l === "$" || l === "$?" || l === "$!" ? u++ : a = l.charCodeAt(0) - 48;
            else
                a = 0;
            l = n
        } while (l);
        gu(e)
    }
    function Kc(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
            var l = e;
            switch (e = e.nextSibling,
            l.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Kc(l),
                Fn(l);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (l.rel.toLowerCase() === "stylesheet")
                    continue
            }
            t.removeChild(l)
        }
    }
    function q0(t, e, l, a) {
        for (; t.nodeType === 1; ) {
            var u = l;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
                    break
            } else if (a) {
                if (!t[Oa])
                    switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop"))
                            break;
                        return t;
                    case "link":
                        if (n = t.getAttribute("rel"),
                        n === "stylesheet" && t.hasAttribute("data-precedence"))
                            break;
                        if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                            break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence"))
                            break;
                        return t;
                    case "script":
                        if (n = t.getAttribute("src"),
                        (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                            break;
                        return t;
                    default:
                        return t
                    }
            } else if (e === "input" && t.type === "hidden") {
                var n = u.name == null ? null : "" + u.name;
                if (u.type === "hidden" && t.getAttribute("name") === n)
                    return t
            } else
                return t;
            if (t = be(t.nextSibling),
            t === null)
                break
        }
        return null
    }
    function H0(t, e, l) {
        if (e === "")
            return null;
        for (; t.nodeType !== 3; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = be(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function wc(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete"
    }
    function j0(t, e) {
        var l = t.ownerDocument;
        if (t.data !== "$?" || l.readyState === "complete")
            e();
        else {
            var a = function() {
                e(),
                l.removeEventListener("DOMContentLoaded", a)
            };
            l.addEventListener("DOMContentLoaded", a),
            t._reactRetry = a
        }
    }
    function be(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3)
                break;
            if (e === 8) {
                if (e = t.data,
                e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F")
                    break;
                if (e === "/$")
                    return null
            }
        }
        return t
    }
    var Jc = null;
    function Ko(t) {
        t = t.previousSibling;
        for (var e = 0; t; ) {
            if (t.nodeType === 8) {
                var l = t.data;
                if (l === "$" || l === "$!" || l === "$?") {
                    if (e === 0)
                        return t;
                    e--
                } else
                    l === "/$" && e++
            }
            t = t.previousSibling
        }
        return null
    }
    function wo(t, e, l) {
        switch (e = Mn(l),
        t) {
        case "html":
            if (t = e.documentElement,
            !t)
                throw Error(r(452));
            return t;
        case "head":
            if (t = e.head,
            !t)
                throw Error(r(453));
            return t;
        case "body":
            if (t = e.body,
            !t)
                throw Error(r(454));
            return t;
        default:
            throw Error(r(451))
        }
    }
    function su(t) {
        for (var e = t.attributes; e.length; )
            t.removeAttributeNode(e[0]);
        Fn(t)
    }
    var ve = new Map
      , Jo = new Set;
    function zn(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var Ze = q.d;
    q.d = {
        f: C0,
        r: B0,
        D: Q0,
        C: Y0,
        L: G0,
        m: X0,
        X: L0,
        S: Z0,
        M: V0
    };
    function C0() {
        var t = Ze.f()
          , e = gn();
        return t || e
    }
    function B0(t) {
        var e = Ql(t);
        e !== null && e.tag === 5 && e.type === "form" ? hr(e) : Ze.r(t)
    }
    var ba = typeof document > "u" ? null : document;
    function ko(t, e, l) {
        var a = ba;
        if (a && typeof e == "string" && e) {
            var u = fe(e);
            u = 'link[rel="' + t + '"][href="' + u + '"]',
            typeof l == "string" && (u += '[crossorigin="' + l + '"]'),
            Jo.has(u) || (Jo.add(u),
            t = {
                rel: t,
                crossOrigin: l,
                href: e
            },
            a.querySelector(u) === null && (e = a.createElement("link"),
            jt(e, "link", t),
            _t(e),
            a.head.appendChild(e)))
        }
    }
    function Q0(t) {
        Ze.D(t),
        ko("dns-prefetch", t, null)
    }
    function Y0(t, e) {
        Ze.C(t, e),
        ko("preconnect", t, e)
    }
    function G0(t, e, l) {
        Ze.L(t, e, l);
        var a = ba;
        if (a && t && e) {
            var u = 'link[rel="preload"][as="' + fe(e) + '"]';
            e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + fe(l.imageSrcSet) + '"]',
            typeof l.imageSizes == "string" && (u += '[imagesizes="' + fe(l.imageSizes) + '"]')) : u += '[href="' + fe(t) + '"]';
            var n = u;
            switch (e) {
            case "style":
                n = Sa(t);
                break;
            case "script":
                n = pa(t)
            }
            ve.has(n) || (t = R({
                rel: "preload",
                href: e === "image" && l && l.imageSrcSet ? void 0 : t,
                as: e
            }, l),
            ve.set(n, t),
            a.querySelector(u) !== null || e === "style" && a.querySelector(ru(n)) || e === "script" && a.querySelector(ou(n)) || (e = a.createElement("link"),
            jt(e, "link", t),
            _t(e),
            a.head.appendChild(e)))
        }
    }
    function X0(t, e) {
        Ze.m(t, e);
        var l = ba;
        if (l && t) {
            var a = e && typeof e.as == "string" ? e.as : "script"
              , u = 'link[rel="modulepreload"][as="' + fe(a) + '"][href="' + fe(t) + '"]'
              , n = u;
            switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                n = pa(t)
            }
            if (!ve.has(n) && (t = R({
                rel: "modulepreload",
                href: t
            }, e),
            ve.set(n, t),
            l.querySelector(u) === null)) {
                switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (l.querySelector(ou(n)))
                        return
                }
                a = l.createElement("link"),
                jt(a, "link", t),
                _t(a),
                l.head.appendChild(a)
            }
        }
    }
    function Z0(t, e, l) {
        Ze.S(t, e, l);
        var a = ba;
        if (a && t) {
            var u = Yl(a).hoistableStyles
              , n = Sa(t);
            e = e || "default";
            var c = u.get(n);
            if (!c) {
                var f = {
                    loading: 0,
                    preload: null
                };
                if (c = a.querySelector(ru(n)))
                    f.loading = 5;
                else {
                    t = R({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, l),
                    (l = ve.get(n)) && kc(t, l);
                    var o = c = a.createElement("link");
                    _t(o),
                    jt(o, "link", t),
                    o._p = new Promise(function(g, p) {
                        o.onload = g,
                        o.onerror = p
                    }
                    ),
                    o.addEventListener("load", function() {
                        f.loading |= 1
                    }),
                    o.addEventListener("error", function() {
                        f.loading |= 2
                    }),
                    f.loading |= 4,
                    xn(c, e, a)
                }
                c = {
                    type: "stylesheet",
                    instance: c,
                    count: 1,
                    state: f
                },
                u.set(n, c)
            }
        }
    }
    function L0(t, e) {
        Ze.X(t, e);
        var l = ba;
        if (l && t) {
            var a = Yl(l).hoistableScripts
              , u = pa(t)
              , n = a.get(u);
            n || (n = l.querySelector(ou(u)),
            n || (t = R({
                src: t,
                async: !0
            }, e),
            (e = ve.get(u)) && Wc(t, e),
            n = l.createElement("script"),
            _t(n),
            jt(n, "link", t),
            l.head.appendChild(n)),
            n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            },
            a.set(u, n))
        }
    }
    function V0(t, e) {
        Ze.M(t, e);
        var l = ba;
        if (l && t) {
            var a = Yl(l).hoistableScripts
              , u = pa(t)
              , n = a.get(u);
            n || (n = l.querySelector(ou(u)),
            n || (t = R({
                src: t,
                async: !0,
                type: "module"
            }, e),
            (e = ve.get(u)) && Wc(t, e),
            n = l.createElement("script"),
            _t(n),
            jt(n, "link", t),
            l.head.appendChild(n)),
            n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            },
            a.set(u, n))
        }
    }
    function Wo(t, e, l, a) {
        var u = (u = K.current) ? zn(u) : null;
        if (!u)
            throw Error(r(446));
        switch (t) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof l.precedence == "string" && typeof l.href == "string" ? (e = Sa(l.href),
            l = Yl(u).hoistableStyles,
            a = l.get(e),
            a || (a = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            l.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
                t = Sa(l.href);
                var n = Yl(u).hoistableStyles
                  , c = n.get(t);
                if (c || (u = u.ownerDocument || u,
                c = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                n.set(t, c),
                (n = u.querySelector(ru(t))) && !n._p && (c.instance = n,
                c.state.loading = 5),
                ve.has(t) || (l = {
                    rel: "preload",
                    as: "style",
                    href: l.href,
                    crossOrigin: l.crossOrigin,
                    integrity: l.integrity,
                    media: l.media,
                    hrefLang: l.hrefLang,
                    referrerPolicy: l.referrerPolicy
                },
                ve.set(t, l),
                n || K0(u, t, l, c.state))),
                e && a === null)
                    throw Error(r(528, ""));
                return c
            }
            if (e && a !== null)
                throw Error(r(529, ""));
            return null;
        case "script":
            return e = l.async,
            l = l.src,
            typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = pa(l),
            l = Yl(u).hoistableScripts,
            a = l.get(e),
            a || (a = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            l.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(r(444, t))
        }
    }
    function Sa(t) {
        return 'href="' + fe(t) + '"'
    }
    function ru(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }
    function Fo(t) {
        return R({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }
    function K0(t, e, l, a) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"),
        a.preload = e,
        e.addEventListener("load", function() {
            return a.loading |= 1
        }),
        e.addEventListener("error", function() {
            return a.loading |= 2
        }),
        jt(e, "link", l),
        _t(e),
        t.head.appendChild(e))
    }
    function pa(t) {
        return '[src="' + fe(t) + '"]'
    }
    function ou(t) {
        return "script[async]" + t
    }
    function $o(t, e, l) {
        if (e.count++,
        e.instance === null)
            switch (e.type) {
            case "style":
                var a = t.querySelector('style[data-href~="' + fe(l.href) + '"]');
                if (a)
                    return e.instance = a,
                    _t(a),
                    a;
                var u = R({}, l, {
                    "data-href": l.href,
                    "data-precedence": l.precedence,
                    href: null,
                    precedence: null
                });
                return a = (t.ownerDocument || t).createElement("style"),
                _t(a),
                jt(a, "style", u),
                xn(a, l.precedence, t),
                e.instance = a;
            case "stylesheet":
                u = Sa(l.href);
                var n = t.querySelector(ru(u));
                if (n)
                    return e.state.loading |= 4,
                    e.instance = n,
                    _t(n),
                    n;
                a = Fo(l),
                (u = ve.get(u)) && kc(a, u),
                n = (t.ownerDocument || t).createElement("link"),
                _t(n);
                var c = n;
                return c._p = new Promise(function(f, o) {
                    c.onload = f,
                    c.onerror = o
                }
                ),
                jt(n, "link", a),
                e.state.loading |= 4,
                xn(n, l.precedence, t),
                e.instance = n;
            case "script":
                return n = pa(l.src),
                (u = t.querySelector(ou(n))) ? (e.instance = u,
                _t(u),
                u) : (a = l,
                (u = ve.get(n)) && (a = R({}, l),
                Wc(a, u)),
                t = t.ownerDocument || t,
                u = t.createElement("script"),
                _t(u),
                jt(u, "link", a),
                t.head.appendChild(u),
                e.instance = u);
            case "void":
                return null;
            default:
                throw Error(r(443, e.type))
            }
        else
            e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance,
            e.state.loading |= 4,
            xn(a, l.precedence, t));
        return e.instance
    }
    function xn(t, e, l) {
        for (var a = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
            var f = a[c];
            if (f.dataset.precedence === e)
                n = f;
            else if (n !== u)
                break
        }
        n ? n.parentNode.insertBefore(t, n.nextSibling) : (e = l.nodeType === 9 ? l.head : l,
        e.insertBefore(t, e.firstChild))
    }
    function kc(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title)
    }
    function Wc(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity)
    }
    var Dn = null;
    function Po(t, e, l) {
        if (Dn === null) {
            var a = new Map
              , u = Dn = new Map;
            u.set(l, a)
        } else
            u = Dn,
            a = u.get(l),
            a || (a = new Map,
            u.set(l, a));
        if (a.has(t))
            return a;
        for (a.set(t, null),
        l = l.getElementsByTagName(t),
        u = 0; u < l.length; u++) {
            var n = l[u];
            if (!(n[Oa] || n[Yt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
                var c = n.getAttribute(e) || "";
                c = t + c;
                var f = a.get(c);
                f ? f.push(n) : a.set(c, [n])
            }
        }
        return a
    }
    function Io(t, e, l) {
        t = t.ownerDocument || t,
        t.head.insertBefore(l, e === "title" ? t.querySelector("head > title") : null)
    }
    function w0(t, e, l) {
        if (l === 1 || e.itemProp != null)
            return !1;
        switch (t) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
                break;
            return !0;
        case "link":
            if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
                break;
            return e.rel === "stylesheet" ? (t = e.disabled,
            typeof e.precedence == "string" && t == null) : !0;
        case "script":
            if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
                return !0
        }
        return !1
    }
    function th(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    var hu = null;
    function J0() {}
    function k0(t, e, l) {
        if (hu === null)
            throw Error(r(475));
        var a = hu;
        if (e.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (e.state.loading & 4) === 0) {
            if (e.instance === null) {
                var u = Sa(l.href)
                  , n = t.querySelector(ru(u));
                if (n) {
                    t = n._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (a.count++,
                    a = _n.bind(a),
                    t.then(a, a)),
                    e.state.loading |= 4,
                    e.instance = n,
                    _t(n);
                    return
                }
                n = t.ownerDocument || t,
                l = Fo(l),
                (u = ve.get(u)) && kc(l, u),
                n = n.createElement("link"),
                _t(n);
                var c = n;
                c._p = new Promise(function(f, o) {
                    c.onload = f,
                    c.onerror = o
                }
                ),
                jt(n, "link", l),
                e.instance = n
            }
            a.stylesheets === null && (a.stylesheets = new Map),
            a.stylesheets.set(e, t),
            (t = e.state.preload) && (e.state.loading & 3) === 0 && (a.count++,
            e = _n.bind(a),
            t.addEventListener("load", e),
            t.addEventListener("error", e))
        }
    }
    function W0() {
        if (hu === null)
            throw Error(r(475));
        var t = hu;
        return t.stylesheets && t.count === 0 && Fc(t, t.stylesheets),
        0 < t.count ? function(e) {
            var l = setTimeout(function() {
                if (t.stylesheets && Fc(t, t.stylesheets),
                t.unsuspend) {
                    var a = t.unsuspend;
                    t.unsuspend = null,
                    a()
                }
            }, 6e4);
            return t.unsuspend = e,
            function() {
                t.unsuspend = null,
                clearTimeout(l)
            }
        }
        : null
    }
    function _n() {
        if (this.count--,
        this.count === 0) {
            if (this.stylesheets)
                Fc(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null,
                t()
            }
        }
    }
    var Un = null;
    function Fc(t, e) {
        t.stylesheets = null,
        t.unsuspend !== null && (t.count++,
        Un = new Map,
        e.forEach(F0, t),
        Un = null,
        _n.call(t))
    }
    function F0(t, e) {
        if (!(e.state.loading & 4)) {
            var l = Un.get(t);
            if (l)
                var a = l.get(null);
            else {
                l = new Map,
                Un.set(t, l);
                for (var u = t.querySelectorAll("link[data-precedence],style[data-precedence]"), n = 0; n < u.length; n++) {
                    var c = u[n];
                    (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c),
                    a = c)
                }
                a && l.set(null, a)
            }
            u = e.instance,
            c = u.getAttribute("data-precedence"),
            n = l.get(c) || a,
            n === a && l.set(null, u),
            l.set(c, u),
            this.count++,
            a = _n.bind(this),
            u.addEventListener("load", a),
            u.addEventListener("error", a),
            n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t,
            t.insertBefore(u, t.firstChild)),
            e.state.loading |= 4
        }
    }
    var du = {
        $$typeof: mt,
        Provider: null,
        Consumer: null,
        _currentValue: X,
        _currentValue2: X,
        _threadCount: 0
    };
    function $0(t, e, l, a, u, n, c, f) {
        this.tag = 1,
        this.containerInfo = t,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = wn(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = wn(0),
        this.hiddenUpdates = wn(null),
        this.identifierPrefix = a,
        this.onUncaughtError = u,
        this.onCaughtError = n,
        this.onRecoverableError = c,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = f,
        this.incompleteTransitions = new Map
    }
    function eh(t, e, l, a, u, n, c, f, o, g, p, O) {
        return t = new $0(t,e,l,c,f,o,g,O),
        e = 1,
        n === !0 && (e |= 24),
        n = ee(3, null, null, e),
        t.current = n,
        n.stateNode = t,
        e = Ri(),
        e.refCount++,
        t.pooledCache = e,
        e.refCount++,
        n.memoizedState = {
            element: a,
            isDehydrated: l,
            cache: e
        },
        ji(n),
        t
    }
    function lh(t) {
        return t ? (t = $l,
        t) : $l
    }
    function ah(t, e, l, a, u, n) {
        u = lh(u),
        a.context === null ? a.context = u : a.pendingContext = u,
        a = Fe(e),
        a.payload = {
            element: l
        },
        n = n === void 0 ? null : n,
        n !== null && (a.callback = n),
        l = $e(t, a, e),
        l !== null && (ie(l, t, e),
        La(l, t, e))
    }
    function uh(t, e) {
        if (t = t.memoizedState,
        t !== null && t.dehydrated !== null) {
            var l = t.retryLane;
            t.retryLane = l !== 0 && l < e ? l : e
        }
    }
    function $c(t, e) {
        uh(t, e),
        (t = t.alternate) && uh(t, e)
    }
    function nh(t) {
        if (t.tag === 13) {
            var e = Fl(t, 67108864);
            e !== null && ie(e, t, 67108864),
            $c(t, 67108864)
        }
    }
    var Rn = !0;
    function P0(t, e, l, a) {
        var u = T.T;
        T.T = null;
        var n = q.p;
        try {
            q.p = 2,
            Pc(t, e, l, a)
        } finally {
            q.p = n,
            T.T = u
        }
    }
    function I0(t, e, l, a) {
        var u = T.T;
        T.T = null;
        var n = q.p;
        try {
            q.p = 8,
            Pc(t, e, l, a)
        } finally {
            q.p = n,
            T.T = u
        }
    }
    function Pc(t, e, l, a) {
        if (Rn) {
            var u = Ic(a);
            if (u === null)
                Yc(t, e, a, Nn, l),
                ch(t, a);
            else if (ey(u, t, e, l, a))
                a.stopPropagation();
            else if (ch(t, a),
            e & 4 && -1 < ty.indexOf(t)) {
                for (; u !== null; ) {
                    var n = Ql(u);
                    if (n !== null)
                        switch (n.tag) {
                        case 3:
                            if (n = n.stateNode,
                            n.current.memoizedState.isDehydrated) {
                                var c = gl(n.pendingLanes);
                                if (c !== 0) {
                                    var f = n;
                                    for (f.pendingLanes |= 2,
                                    f.entangledLanes |= 2; c; ) {
                                        var o = 1 << 31 - It(c);
                                        f.entanglements[1] |= o,
                                        c &= ~o
                                    }
                                    ze(n),
                                    (ct & 6) === 0 && (vn = Te() + 500,
                                    iu(0))
                                }
                            }
                            break;
                        case 13:
                            f = Fl(n, 2),
                            f !== null && ie(f, n, 2),
                            gn(),
                            $c(n, 2)
                        }
                    if (n = Ic(a),
                    n === null && Yc(t, e, a, Nn, l),
                    n === u)
                        break;
                    u = n
                }
                u !== null && a.stopPropagation()
            } else
                Yc(t, e, a, null, l)
        }
    }
    function Ic(t) {
        return t = ui(t),
        tf(t)
    }
    var Nn = null;
    function tf(t) {
        if (Nn = null,
        t = Bl(t),
        t !== null) {
            var e = x(t);
            if (e === null)
                t = null;
            else {
                var l = e.tag;
                if (l === 13) {
                    if (t = j(e),
                    t !== null)
                        return t;
                    t = null
                } else if (l === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated)
                        return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else
                    e !== t && (t = null)
            }
        }
        return Nn = t,
        null
    }
    function ih(t) {
        switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (Yh()) {
            case Sf:
                return 2;
            case pf:
                return 8;
            case Eu:
            case Gh:
                return 32;
            case Tf:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var ef = !1
      , rl = null
      , ol = null
      , hl = null
      , yu = new Map
      , vu = new Map
      , dl = []
      , ty = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function ch(t, e) {
        switch (t) {
        case "focusin":
        case "focusout":
            rl = null;
            break;
        case "dragenter":
        case "dragleave":
            ol = null;
            break;
        case "mouseover":
        case "mouseout":
            hl = null;
            break;
        case "pointerover":
        case "pointerout":
            yu.delete(e.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            vu.delete(e.pointerId)
        }
    }
    function mu(t, e, l, a, u, n) {
        return t === null || t.nativeEvent !== n ? (t = {
            blockedOn: e,
            domEventName: l,
            eventSystemFlags: a,
            nativeEvent: n,
            targetContainers: [u]
        },
        e !== null && (e = Ql(e),
        e !== null && nh(e)),
        t) : (t.eventSystemFlags |= a,
        e = t.targetContainers,
        u !== null && e.indexOf(u) === -1 && e.push(u),
        t)
    }
    function ey(t, e, l, a, u) {
        switch (e) {
        case "focusin":
            return rl = mu(rl, t, e, l, a, u),
            !0;
        case "dragenter":
            return ol = mu(ol, t, e, l, a, u),
            !0;
        case "mouseover":
            return hl = mu(hl, t, e, l, a, u),
            !0;
        case "pointerover":
            var n = u.pointerId;
            return yu.set(n, mu(yu.get(n) || null, t, e, l, a, u)),
            !0;
        case "gotpointercapture":
            return n = u.pointerId,
            vu.set(n, mu(vu.get(n) || null, t, e, l, a, u)),
            !0
        }
        return !1
    }
    function fh(t) {
        var e = Bl(t.target);
        if (e !== null) {
            var l = x(e);
            if (l !== null) {
                if (e = l.tag,
                e === 13) {
                    if (e = j(l),
                    e !== null) {
                        t.blockedOn = e,
                        kh(t.priority, function() {
                            if (l.tag === 13) {
                                var a = ne();
                                a = Jn(a);
                                var u = Fl(l, a);
                                u !== null && ie(u, l, a),
                                $c(l, a)
                            }
                        });
                        return
                    }
                } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }
    function qn(t) {
        if (t.blockedOn !== null)
            return !1;
        for (var e = t.targetContainers; 0 < e.length; ) {
            var l = Ic(t.nativeEvent);
            if (l === null) {
                l = t.nativeEvent;
                var a = new l.constructor(l.type,l);
                ai = a,
                l.target.dispatchEvent(a),
                ai = null
            } else
                return e = Ql(l),
                e !== null && nh(e),
                t.blockedOn = l,
                !1;
            e.shift()
        }
        return !0
    }
    function sh(t, e, l) {
        qn(t) && l.delete(e)
    }
    function ly() {
        ef = !1,
        rl !== null && qn(rl) && (rl = null),
        ol !== null && qn(ol) && (ol = null),
        hl !== null && qn(hl) && (hl = null),
        yu.forEach(sh),
        vu.forEach(sh)
    }
    function Hn(t, e) {
        t.blockedOn === e && (t.blockedOn = null,
        ef || (ef = !0,
        i.unstable_scheduleCallback(i.unstable_NormalPriority, ly)))
    }
    var jn = null;
    function rh(t) {
        jn !== t && (jn = t,
        i.unstable_scheduleCallback(i.unstable_NormalPriority, function() {
            jn === t && (jn = null);
            for (var e = 0; e < t.length; e += 3) {
                var l = t[e]
                  , a = t[e + 1]
                  , u = t[e + 2];
                if (typeof a != "function") {
                    if (tf(a || l) === null)
                        continue;
                    break
                }
                var n = Ql(l);
                n !== null && (t.splice(e, 3),
                e -= 3,
                tc(n, {
                    pending: !0,
                    data: u,
                    method: l.method,
                    action: a
                }, a, u))
            }
        }))
    }
    function gu(t) {
        function e(o) {
            return Hn(o, t)
        }
        rl !== null && Hn(rl, t),
        ol !== null && Hn(ol, t),
        hl !== null && Hn(hl, t),
        yu.forEach(e),
        vu.forEach(e);
        for (var l = 0; l < dl.length; l++) {
            var a = dl[l];
            a.blockedOn === t && (a.blockedOn = null)
        }
        for (; 0 < dl.length && (l = dl[0],
        l.blockedOn === null); )
            fh(l),
            l.blockedOn === null && dl.shift();
        if (l = (t.ownerDocument || t).$$reactFormReplay,
        l != null)
            for (a = 0; a < l.length; a += 3) {
                var u = l[a]
                  , n = l[a + 1]
                  , c = u[Vt] || null;
                if (typeof n == "function")
                    c || rh(l);
                else if (c) {
                    var f = null;
                    if (n && n.hasAttribute("formAction")) {
                        if (u = n,
                        c = n[Vt] || null)
                            f = c.formAction;
                        else if (tf(u) !== null)
                            continue
                    } else
                        f = c.action;
                    typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3),
                    a -= 3),
                    rh(l)
                }
            }
    }
    function lf(t) {
        this._internalRoot = t
    }
    Cn.prototype.render = lf.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null)
            throw Error(r(409));
        var l = e.current
          , a = ne();
        ah(l, a, t, e, null, null)
    }
    ,
    Cn.prototype.unmount = lf.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            ah(t.current, 2, null, t, null, null),
            gn(),
            e[Cl] = null
        }
    }
    ;
    function Cn(t) {
        this._internalRoot = t
    }
    Cn.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = zf();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var l = 0; l < dl.length && e !== 0 && e < dl[l].priority; l++)
                ;
            dl.splice(l, 0, t),
            l === 0 && fh(t)
        }
    }
    ;
    var oh = s.version;
    if (oh !== "19.1.0")
        throw Error(r(527, oh, "19.1.0"));
    q.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0)
            throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","),
            Error(r(268, t)));
        return t = U(e),
        t = t !== null ? E(t) : null,
        t = t === null ? null : t.stateNode,
        t
    }
    ;
    var ay = {
        bundleType: 0,
        version: "19.1.0",
        rendererPackageName: "react-dom",
        currentDispatcherRef: T,
        reconcilerVersion: "19.1.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Bn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Bn.isDisabled && Bn.supportsFiber)
            try {
                Ta = Bn.inject(ay),
                Pt = Bn
            } catch {}
    }
    return Su.createRoot = function(t, e) {
        if (!M(t))
            throw Error(r(299));
        var l = !1
          , a = ""
          , u = zr
          , n = xr
          , c = Dr
          , f = null;
        return e != null && (e.unstable_strictMode === !0 && (l = !0),
        e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
        e.onCaughtError !== void 0 && (n = e.onCaughtError),
        e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
        e.unstable_transitionCallbacks !== void 0 && (f = e.unstable_transitionCallbacks)),
        e = eh(t, 1, !1, null, null, l, a, u, n, c, f, null),
        t[Cl] = e.current,
        Qc(t),
        new lf(e)
    }
    ,
    Su.hydrateRoot = function(t, e, l) {
        if (!M(t))
            throw Error(r(299));
        var a = !1
          , u = ""
          , n = zr
          , c = xr
          , f = Dr
          , o = null
          , g = null;
        return l != null && (l.unstable_strictMode === !0 && (a = !0),
        l.identifierPrefix !== void 0 && (u = l.identifierPrefix),
        l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
        l.onCaughtError !== void 0 && (c = l.onCaughtError),
        l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
        l.unstable_transitionCallbacks !== void 0 && (o = l.unstable_transitionCallbacks),
        l.formState !== void 0 && (g = l.formState)),
        e = eh(t, 1, !0, e, l ?? null, a, u, n, c, f, o, g),
        e.context = lh(null),
        l = e.current,
        a = ne(),
        a = Jn(a),
        u = Fe(a),
        u.callback = null,
        $e(l, u, a),
        l = a,
        e.current.lanes = l,
        Ea(e, l),
        ze(e),
        t[Cl] = e.current,
        Qc(t),
        new Cn(e)
    }
    ,
    Su.version = "19.1.0",
    Su
}
var Th;
function dy() {
    if (Th)
        return uf.exports;
    Th = 1;
    function i() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)
            } catch (s) {
                console.error(s)
            }
    }
    return i(),
    uf.exports = hy(),
    uf.exports
}
var yy = dy()
  , Le = mf()
  , Gn = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(i) {
        return this.listeners.add(i),
        this.onSubscribe(),
        () => {
            this.listeners.delete(i),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , vy = {
    setTimeout: (i, s) => setTimeout(i, s),
    clearTimeout: i => clearTimeout(i),
    setInterval: (i, s) => setInterval(i, s),
    clearInterval: i => clearInterval(i)
}
  , my = class {
    #t = vy;
    #l = !1;
    setTimeoutProvider(i) {
        this.#t = i
    }
    setTimeout(i, s) {
        return this.#t.setTimeout(i, s)
    }
    clearTimeout(i) {
        this.#t.clearTimeout(i)
    }
    setInterval(i, s) {
        return this.#t.setInterval(i, s)
    }
    clearInterval(i) {
        this.#t.clearInterval(i)
    }
}
  , hf = new my;
function gy(i) {
    setTimeout(i, 0)
}
var Xn = typeof window > "u" || "Deno"in globalThis;
function Se() {}
function by(i, s) {
    return typeof i == "function" ? i(s) : i
}
function Sy(i) {
    return typeof i == "number" && i >= 0 && i !== 1 / 0
}
function py(i, s) {
    return Math.max(i + (s || 0) - Date.now(), 0)
}
function df(i, s) {
    return typeof i == "function" ? i(s) : i
}
function Ty(i, s) {
    return typeof i == "function" ? i(s) : i
}
function Ah(i, s) {
    const {type: h="all", exact: r, fetchStatus: M, predicate: x, queryKey: j, stale: D} = i;
    if (j) {
        if (r) {
            if (s.queryHash !== gf(j, s.options))
                return !1
        } else if (!Tu(s.queryKey, j))
            return !1
    }
    if (h !== "all") {
        const U = s.isActive();
        if (h === "active" && !U || h === "inactive" && U)
            return !1
    }
    return !(typeof D == "boolean" && s.isStale() !== D || M && M !== s.state.fetchStatus || x && !x(s))
}
function Eh(i, s) {
    const {exact: h, status: r, predicate: M, mutationKey: x} = i;
    if (x) {
        if (!s.options.mutationKey)
            return !1;
        if (h) {
            if (pu(s.options.mutationKey) !== pu(x))
                return !1
        } else if (!Tu(s.options.mutationKey, x))
            return !1
    }
    return !(r && s.state.status !== r || M && !M(s))
}
function gf(i, s) {
    return (s?.queryKeyHashFn || pu)(i)
}
function pu(i) {
    return JSON.stringify(i, (s, h) => yf(h) ? Object.keys(h).sort().reduce( (r, M) => (r[M] = h[M],
    r), {}) : h)
}
function Tu(i, s) {
    return i === s ? !0 : typeof i != typeof s ? !1 : i && s && typeof i == "object" && typeof s == "object" ? Object.keys(s).every(h => Tu(i[h], s[h])) : !1
}
var Ay = Object.prototype.hasOwnProperty;
function Rh(i, s, h=0) {
    if (i === s)
        return i;
    if (h > 500)
        return s;
    const r = Oh(i) && Oh(s);
    if (!r && !(yf(i) && yf(s)))
        return s;
    const x = (r ? i : Object.keys(i)).length
      , j = r ? s : Object.keys(s)
      , D = j.length
      , U = r ? new Array(D) : {};
    let E = 0;
    for (let R = 0; R < D; R++) {
        const J = r ? R : j[R]
          , V = i[J]
          , nt = s[J];
        if (V === nt) {
            U[J] = V,
            (r ? R < x : Ay.call(i, J)) && E++;
            continue
        }
        if (V === null || nt === null || typeof V != "object" || typeof nt != "object") {
            U[J] = nt;
            continue
        }
        const F = Rh(V, nt, h + 1);
        U[J] = F,
        F === V && E++
    }
    return x === D && E === x ? i : U
}
function Oh(i) {
    return Array.isArray(i) && i.length === Object.keys(i).length
}
function yf(i) {
    if (!Mh(i))
        return !1;
    const s = i.constructor;
    if (s === void 0)
        return !0;
    const h = s.prototype;
    return !(!Mh(h) || !h.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(i) !== Object.prototype)
}
function Mh(i) {
    return Object.prototype.toString.call(i) === "[object Object]"
}
function Ey(i) {
    return new Promise(s => {
        hf.setTimeout(s, i)
    }
    )
}
function Oy(i, s, h) {
    return typeof h.structuralSharing == "function" ? h.structuralSharing(i, s) : h.structuralSharing !== !1 ? Rh(i, s) : s
}
function My(i, s, h=0) {
    const r = [...i, s];
    return h && r.length > h ? r.slice(1) : r
}
function zy(i, s, h=0) {
    const r = [s, ...i];
    return h && r.length > h ? r.slice(0, -1) : r
}
var bf = Symbol();
function Nh(i, s) {
    return !i.queryFn && s?.initialPromise ? () => s.initialPromise : !i.queryFn || i.queryFn === bf ? () => Promise.reject(new Error(`Missing queryFn: '${i.queryHash}'`)) : i.queryFn
}
function xy(i, s, h) {
    let r = !1, M;
    return Object.defineProperty(i, "signal", {
        enumerable: !0,
        get: () => (M ??= s(),
        r || (r = !0,
        M.aborted ? h() : M.addEventListener("abort", h, {
            once: !0
        })),
        M)
    }),
    i
}
var Dy = class extends Gn {
    #t;
    #l;
    #e;
    constructor() {
        super(),
        this.#e = i => {
            if (!Xn && window.addEventListener) {
                const s = () => i();
                return window.addEventListener("visibilitychange", s, !1),
                () => {
                    window.removeEventListener("visibilitychange", s)
                }
            }
        }
    }
    onSubscribe() {
        this.#l || this.setEventListener(this.#e)
    }
    onUnsubscribe() {
        this.hasListeners() || (this.#l?.(),
        this.#l = void 0)
    }
    setEventListener(i) {
        this.#e = i,
        this.#l?.(),
        this.#l = i(s => {
            typeof s == "boolean" ? this.setFocused(s) : this.onFocus()
        }
        )
    }
    setFocused(i) {
        this.#t !== i && (this.#t = i,
        this.onFocus())
    }
    onFocus() {
        const i = this.isFocused();
        this.listeners.forEach(s => {
            s(i)
        }
        )
    }
    isFocused() {
        return typeof this.#t == "boolean" ? this.#t : globalThis.document?.visibilityState !== "hidden"
    }
}
  , qh = new Dy;
function _y() {
    let i, s;
    const h = new Promise( (M, x) => {
        i = M,
        s = x
    }
    );
    h.status = "pending",
    h.catch( () => {}
    );
    function r(M) {
        Object.assign(h, M),
        delete h.resolve,
        delete h.reject
    }
    return h.resolve = M => {
        r({
            status: "fulfilled",
            value: M
        }),
        i(M)
    }
    ,
    h.reject = M => {
        r({
            status: "rejected",
            reason: M
        }),
        s(M)
    }
    ,
    h
}
var Uy = gy;
function Ry() {
    let i = []
      , s = 0
      , h = D => {
        D()
    }
      , r = D => {
        D()
    }
      , M = Uy;
    const x = D => {
        s ? i.push(D) : M( () => {
            h(D)
        }
        )
    }
      , j = () => {
        const D = i;
        i = [],
        D.length && M( () => {
            r( () => {
                D.forEach(U => {
                    h(U)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: D => {
            let U;
            s++;
            try {
                U = D()
            } finally {
                s--,
                s || j()
            }
            return U
        }
        ,
        batchCalls: D => (...U) => {
            x( () => {
                D(...U)
            }
            )
        }
        ,
        schedule: x,
        setNotifyFunction: D => {
            h = D
        }
        ,
        setBatchNotifyFunction: D => {
            r = D
        }
        ,
        setScheduler: D => {
            M = D
        }
    }
}
var Lt = Ry()
  , Ny = class extends Gn {
    #t = !0;
    #l;
    #e;
    constructor() {
        super(),
        this.#e = i => {
            if (!Xn && window.addEventListener) {
                const s = () => i(!0)
                  , h = () => i(!1);
                return window.addEventListener("online", s, !1),
                window.addEventListener("offline", h, !1),
                () => {
                    window.removeEventListener("online", s),
                    window.removeEventListener("offline", h)
                }
            }
        }
    }
    onSubscribe() {
        this.#l || this.setEventListener(this.#e)
    }
    onUnsubscribe() {
        this.hasListeners() || (this.#l?.(),
        this.#l = void 0)
    }
    setEventListener(i) {
        this.#e = i,
        this.#l?.(),
        this.#l = i(this.setOnline.bind(this))
    }
    setOnline(i) {
        this.#t !== i && (this.#t = i,
        this.listeners.forEach(h => {
            h(i)
        }
        ))
    }
    isOnline() {
        return this.#t
    }
}
  , Yn = new Ny;
function qy(i) {
    return Math.min(1e3 * 2 ** i, 3e4)
}
function Hh(i) {
    return (i ?? "online") === "online" ? Yn.isOnline() : !0
}
var vf = class extends Error {
    constructor(i) {
        super("CancelledError"),
        this.revert = i?.revert,
        this.silent = i?.silent
    }
}
;
function jh(i) {
    let s = !1, h = 0, r;
    const M = _y()
      , x = () => M.status !== "pending"
      , j = $ => {
        if (!x()) {
            const Z = new vf($);
            V(Z),
            i.onCancel?.(Z)
        }
    }
      , D = () => {
        s = !0
    }
      , U = () => {
        s = !1
    }
      , E = () => qh.isFocused() && (i.networkMode === "always" || Yn.isOnline()) && i.canRun()
      , R = () => Hh(i.networkMode) && i.canRun()
      , J = $ => {
        x() || (r?.(),
        M.resolve($))
    }
      , V = $ => {
        x() || (r?.(),
        M.reject($))
    }
      , nt = () => new Promise($ => {
        r = Z => {
            (x() || E()) && $(Z)
        }
        ,
        i.onPause?.()
    }
    ).then( () => {
        r = void 0,
        x() || i.onContinue?.()
    }
    )
      , F = () => {
        if (x())
            return;
        let $;
        const Z = h === 0 ? i.initialPromise : void 0;
        try {
            $ = Z ?? i.fn()
        } catch (yt) {
            $ = Promise.reject(yt)
        }
        Promise.resolve($).then(J).catch(yt => {
            if (x())
                return;
            const it = i.retry ?? (Xn ? 0 : 3)
              , mt = i.retryDelay ?? qy
              , Dt = typeof mt == "function" ? mt(h, yt) : mt
              , P = it === !0 || typeof it == "number" && h < it || typeof it == "function" && it(h, yt);
            if (s || !P) {
                V(yt);
                return
            }
            h++,
            i.onFail?.(h, yt),
            Ey(Dt).then( () => E() ? void 0 : nt()).then( () => {
                s ? V(yt) : F()
            }
            )
        }
        )
    }
    ;
    return {
        promise: M,
        status: () => M.status,
        cancel: j,
        continue: () => (r?.(),
        M),
        cancelRetry: D,
        continueRetry: U,
        canStart: R,
        start: () => (R() ? F() : nt().then(F),
        M)
    }
}
var Ch = class {
    #t;
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        Sy(this.gcTime) && (this.#t = hf.setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(i) {
        this.gcTime = Math.max(this.gcTime || 0, i ?? (Xn ? 1 / 0 : 300 * 1e3))
    }
    clearGcTimeout() {
        this.#t && (hf.clearTimeout(this.#t),
        this.#t = void 0)
    }
}
  , Hy = class extends Ch {
    #t;
    #l;
    #e;
    #u;
    #a;
    #i;
    #c;
    constructor(i) {
        super(),
        this.#c = !1,
        this.#i = i.defaultOptions,
        this.setOptions(i.options),
        this.observers = [],
        this.#u = i.client,
        this.#e = this.#u.getQueryCache(),
        this.queryKey = i.queryKey,
        this.queryHash = i.queryHash,
        this.#t = xh(this.options),
        this.state = i.state ?? this.#t,
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        return this.#a?.promise
    }
    setOptions(i) {
        if (this.options = {
            ...this.#i,
            ...i
        },
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0) {
            const s = xh(this.options);
            s.data !== void 0 && (this.setState(zh(s.data, s.dataUpdatedAt)),
            this.#t = s)
        }
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && this.#e.remove(this)
    }
    setData(i, s) {
        const h = Oy(this.state.data, i, this.options);
        return this.#n({
            data: h,
            type: "success",
            dataUpdatedAt: s?.updatedAt,
            manual: s?.manual
        }),
        h
    }
    setState(i, s) {
        this.#n({
            type: "setState",
            state: i,
            setStateOptions: s
        })
    }
    cancel(i) {
        const s = this.#a?.promise;
        return this.#a?.cancel(i),
        s ? s.then(Se).catch(Se) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(this.#t)
    }
    isActive() {
        return this.observers.some(i => Ty(i.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === bf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(i => df(i.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(i => i.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(i=0) {
        return this.state.data === void 0 ? !0 : i === "static" ? !1 : this.state.isInvalidated ? !0 : !py(this.state.dataUpdatedAt, i)
    }
    onFocus() {
        this.observers.find(s => s.shouldFetchOnWindowFocus())?.refetch({
            cancelRefetch: !1
        }),
        this.#a?.continue()
    }
    onOnline() {
        this.observers.find(s => s.shouldFetchOnReconnect())?.refetch({
            cancelRefetch: !1
        }),
        this.#a?.continue()
    }
    addObserver(i) {
        this.observers.includes(i) || (this.observers.push(i),
        this.clearGcTimeout(),
        this.#e.notify({
            type: "observerAdded",
            query: this,
            observer: i
        }))
    }
    removeObserver(i) {
        this.observers.includes(i) && (this.observers = this.observers.filter(s => s !== i),
        this.observers.length || (this.#a && (this.#c ? this.#a.cancel({
            revert: !0
        }) : this.#a.cancelRetry()),
        this.scheduleGc()),
        this.#e.notify({
            type: "observerRemoved",
            query: this,
            observer: i
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || this.#n({
            type: "invalidate"
        })
    }
    async fetch(i, s) {
        if (this.state.fetchStatus !== "idle" && this.#a?.status() !== "rejected") {
            if (this.state.data !== void 0 && s?.cancelRefetch)
                this.cancel({
                    silent: !0
                });
            else if (this.#a)
                return this.#a.continueRetry(),
                this.#a.promise
        }
        if (i && this.setOptions(i),
        !this.options.queryFn) {
            const D = this.observers.find(U => U.options.queryFn);
            D && this.setOptions(D.options)
        }
        const h = new AbortController
          , r = D => {
            Object.defineProperty(D, "signal", {
                enumerable: !0,
                get: () => (this.#c = !0,
                h.signal)
            })
        }
          , M = () => {
            const D = Nh(this.options, s)
              , E = ( () => {
                const R = {
                    client: this.#u,
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return r(R),
                R
            }
            )();
            return this.#c = !1,
            this.options.persister ? this.options.persister(D, E, this) : D(E)
        }
          , j = ( () => {
            const D = {
                fetchOptions: s,
                options: this.options,
                queryKey: this.queryKey,
                client: this.#u,
                state: this.state,
                fetchFn: M
            };
            return r(D),
            D
        }
        )();
        this.options.behavior?.onFetch(j, this),
        this.#l = this.state,
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== j.fetchOptions?.meta) && this.#n({
            type: "fetch",
            meta: j.fetchOptions?.meta
        }),
        this.#a = jh({
            initialPromise: s?.initialPromise,
            fn: j.fetchFn,
            onCancel: D => {
                D instanceof vf && D.revert && this.setState({
                    ...this.#l,
                    fetchStatus: "idle"
                }),
                h.abort()
            }
            ,
            onFail: (D, U) => {
                this.#n({
                    type: "failed",
                    failureCount: D,
                    error: U
                })
            }
            ,
            onPause: () => {
                this.#n({
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                this.#n({
                    type: "continue"
                })
            }
            ,
            retry: j.options.retry,
            retryDelay: j.options.retryDelay,
            networkMode: j.options.networkMode,
            canRun: () => !0
        });
        try {
            const D = await this.#a.start();
            if (D === void 0)
                throw new Error(`${this.queryHash} data is undefined`);
            return this.setData(D),
            this.#e.config.onSuccess?.(D, this),
            this.#e.config.onSettled?.(D, this.state.error, this),
            D
        } catch (D) {
            if (D instanceof vf) {
                if (D.silent)
                    return this.#a.promise;
                if (D.revert) {
                    if (this.state.data === void 0)
                        throw D;
                    return this.state.data
                }
            }
            throw this.#n({
                type: "error",
                error: D
            }),
            this.#e.config.onError?.(D, this),
            this.#e.config.onSettled?.(this.state.data, D, this),
            D
        } finally {
            this.scheduleGc()
        }
    }
    #n(i) {
        const s = h => {
            switch (i.type) {
            case "failed":
                return {
                    ...h,
                    fetchFailureCount: i.failureCount,
                    fetchFailureReason: i.error
                };
            case "pause":
                return {
                    ...h,
                    fetchStatus: "paused"
                };
            case "continue":
                return {
                    ...h,
                    fetchStatus: "fetching"
                };
            case "fetch":
                return {
                    ...h,
                    ...jy(h.data, this.options),
                    fetchMeta: i.meta ?? null
                };
            case "success":
                const r = {
                    ...h,
                    ...zh(i.data, i.dataUpdatedAt),
                    dataUpdateCount: h.dataUpdateCount + 1,
                    ...!i.manual && {
                        fetchStatus: "idle",
                        fetchFailureCount: 0,
                        fetchFailureReason: null
                    }
                };
                return this.#l = i.manual ? r : void 0,
                r;
            case "error":
                const M = i.error;
                return {
                    ...h,
                    error: M,
                    errorUpdateCount: h.errorUpdateCount + 1,
                    errorUpdatedAt: Date.now(),
                    fetchFailureCount: h.fetchFailureCount + 1,
                    fetchFailureReason: M,
                    fetchStatus: "idle",
                    status: "error",
                    isInvalidated: !0
                };
            case "invalidate":
                return {
                    ...h,
                    isInvalidated: !0
                };
            case "setState":
                return {
                    ...h,
                    ...i.state
                }
            }
        }
        ;
        this.state = s(this.state),
        Lt.batch( () => {
            this.observers.forEach(h => {
                h.onQueryUpdate()
            }
            ),
            this.#e.notify({
                query: this,
                type: "updated",
                action: i
            })
        }
        )
    }
}
;
function jy(i, s) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Hh(s.networkMode) ? "fetching" : "paused",
        ...i === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function zh(i, s) {
    return {
        data: i,
        dataUpdatedAt: s ?? Date.now(),
        error: null,
        isInvalidated: !1,
        status: "success"
    }
}
function xh(i) {
    const s = typeof i.initialData == "function" ? i.initialData() : i.initialData
      , h = s !== void 0
      , r = h ? typeof i.initialDataUpdatedAt == "function" ? i.initialDataUpdatedAt() : i.initialDataUpdatedAt : 0;
    return {
        data: s,
        dataUpdateCount: 0,
        dataUpdatedAt: h ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: h ? "success" : "pending",
        fetchStatus: "idle"
    }
}
function Dh(i) {
    return {
        onFetch: (s, h) => {
            const r = s.options
              , M = s.fetchOptions?.meta?.fetchMore?.direction
              , x = s.state.data?.pages || []
              , j = s.state.data?.pageParams || [];
            let D = {
                pages: [],
                pageParams: []
            }
              , U = 0;
            const E = async () => {
                let R = !1;
                const J = F => {
                    xy(F, () => s.signal, () => R = !0)
                }
                  , V = Nh(s.options, s.fetchOptions)
                  , nt = async (F, $, Z) => {
                    if (R)
                        return Promise.reject();
                    if ($ == null && F.pages.length)
                        return Promise.resolve(F);
                    const it = ( () => {
                        const Ct = {
                            client: s.client,
                            queryKey: s.queryKey,
                            pageParam: $,
                            direction: Z ? "backward" : "forward",
                            meta: s.options.meta
                        };
                        return J(Ct),
                        Ct
                    }
                    )()
                      , mt = await V(it)
                      , {maxPages: Dt} = s.options
                      , P = Z ? zy : My;
                    return {
                        pages: P(F.pages, mt, Dt),
                        pageParams: P(F.pageParams, $, Dt)
                    }
                }
                ;
                if (M && x.length) {
                    const F = M === "backward"
                      , $ = F ? Cy : _h
                      , Z = {
                        pages: x,
                        pageParams: j
                    }
                      , yt = $(r, Z);
                    D = await nt(Z, yt, F)
                } else {
                    const F = i ?? x.length;
                    do {
                        const $ = U === 0 ? j[0] ?? r.initialPageParam : _h(r, D);
                        if (U > 0 && $ == null)
                            break;
                        D = await nt(D, $),
                        U++
                    } while (U < F)
                }
                return D
            }
            ;
            s.options.persister ? s.fetchFn = () => s.options.persister?.(E, {
                client: s.client,
                queryKey: s.queryKey,
                meta: s.options.meta,
                signal: s.signal
            }, h) : s.fetchFn = E
        }
    }
}
function _h(i, {pages: s, pageParams: h}) {
    const r = s.length - 1;
    return s.length > 0 ? i.getNextPageParam(s[r], s, h[r], h) : void 0
}
function Cy(i, {pages: s, pageParams: h}) {
    return s.length > 0 ? i.getPreviousPageParam?.(s[0], s, h[0], h) : void 0
}
var By = class extends Ch {
    #t;
    #l;
    #e;
    #u;
    constructor(i) {
        super(),
        this.#t = i.client,
        this.mutationId = i.mutationId,
        this.#e = i.mutationCache,
        this.#l = [],
        this.state = i.state || Qy(),
        this.setOptions(i.options),
        this.scheduleGc()
    }
    setOptions(i) {
        this.options = i,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(i) {
        this.#l.includes(i) || (this.#l.push(i),
        this.clearGcTimeout(),
        this.#e.notify({
            type: "observerAdded",
            mutation: this,
            observer: i
        }))
    }
    removeObserver(i) {
        this.#l = this.#l.filter(s => s !== i),
        this.scheduleGc(),
        this.#e.notify({
            type: "observerRemoved",
            mutation: this,
            observer: i
        })
    }
    optionalRemove() {
        this.#l.length || (this.state.status === "pending" ? this.scheduleGc() : this.#e.remove(this))
    }
    continue() {
        return this.#u?.continue() ?? this.execute(this.state.variables)
    }
    async execute(i) {
        const s = () => {
            this.#a({
                type: "continue"
            })
        }
          , h = {
            client: this.#t,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
        };
        this.#u = jh({
            fn: () => this.options.mutationFn ? this.options.mutationFn(i, h) : Promise.reject(new Error("No mutationFn found")),
            onFail: (x, j) => {
                this.#a({
                    type: "failed",
                    failureCount: x,
                    error: j
                })
            }
            ,
            onPause: () => {
                this.#a({
                    type: "pause"
                })
            }
            ,
            onContinue: s,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#e.canRun(this)
        });
        const r = this.state.status === "pending"
          , M = !this.#u.canStart();
        try {
            if (r)
                s();
            else {
                this.#a({
                    type: "pending",
                    variables: i,
                    isPaused: M
                }),
                this.#e.config.onMutate && await this.#e.config.onMutate(i, this, h);
                const j = await this.options.onMutate?.(i, h);
                j !== this.state.context && this.#a({
                    type: "pending",
                    context: j,
                    variables: i,
                    isPaused: M
                })
            }
            const x = await this.#u.start();
            return await this.#e.config.onSuccess?.(x, i, this.state.context, this, h),
            await this.options.onSuccess?.(x, i, this.state.context, h),
            await this.#e.config.onSettled?.(x, null, this.state.variables, this.state.context, this, h),
            await this.options.onSettled?.(x, null, i, this.state.context, h),
            this.#a({
                type: "success",
                data: x
            }),
            x
        } catch (x) {
            try {
                await this.#e.config.onError?.(x, i, this.state.context, this, h)
            } catch (j) {
                Promise.reject(j)
            }
            try {
                await this.options.onError?.(x, i, this.state.context, h)
            } catch (j) {
                Promise.reject(j)
            }
            try {
                await this.#e.config.onSettled?.(void 0, x, this.state.variables, this.state.context, this, h)
            } catch (j) {
                Promise.reject(j)
            }
            try {
                await this.options.onSettled?.(void 0, x, i, this.state.context, h)
            } catch (j) {
                Promise.reject(j)
            }
            throw this.#a({
                type: "error",
                error: x
            }),
            x
        } finally {
            this.#e.runNext(this)
        }
    }
    #a(i) {
        const s = h => {
            switch (i.type) {
            case "failed":
                return {
                    ...h,
                    failureCount: i.failureCount,
                    failureReason: i.error
                };
            case "pause":
                return {
                    ...h,
                    isPaused: !0
                };
            case "continue":
                return {
                    ...h,
                    isPaused: !1
                };
            case "pending":
                return {
                    ...h,
                    context: i.context,
                    data: void 0,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    isPaused: i.isPaused,
                    status: "pending",
                    variables: i.variables,
                    submittedAt: Date.now()
                };
            case "success":
                return {
                    ...h,
                    data: i.data,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    status: "success",
                    isPaused: !1
                };
            case "error":
                return {
                    ...h,
                    data: void 0,
                    error: i.error,
                    failureCount: h.failureCount + 1,
                    failureReason: i.error,
                    isPaused: !1,
                    status: "error"
                }
            }
        }
        ;
        this.state = s(this.state),
        Lt.batch( () => {
            this.#l.forEach(h => {
                h.onMutationUpdate(i)
            }
            ),
            this.#e.notify({
                mutation: this,
                type: "updated",
                action: i
            })
        }
        )
    }
}
;
function Qy() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var Yy = class extends Gn {
    constructor(i={}) {
        super(),
        this.config = i,
        this.#t = new Set,
        this.#l = new Map,
        this.#e = 0
    }
    #t;
    #l;
    #e;
    build(i, s, h) {
        const r = new By({
            client: i,
            mutationCache: this,
            mutationId: ++this.#e,
            options: i.defaultMutationOptions(s),
            state: h
        });
        return this.add(r),
        r
    }
    add(i) {
        this.#t.add(i);
        const s = Qn(i);
        if (typeof s == "string") {
            const h = this.#l.get(s);
            h ? h.push(i) : this.#l.set(s, [i])
        }
        this.notify({
            type: "added",
            mutation: i
        })
    }
    remove(i) {
        if (this.#t.delete(i)) {
            const s = Qn(i);
            if (typeof s == "string") {
                const h = this.#l.get(s);
                if (h)
                    if (h.length > 1) {
                        const r = h.indexOf(i);
                        r !== -1 && h.splice(r, 1)
                    } else
                        h[0] === i && this.#l.delete(s)
            }
        }
        this.notify({
            type: "removed",
            mutation: i
        })
    }
    canRun(i) {
        const s = Qn(i);
        if (typeof s == "string") {
            const r = this.#l.get(s)?.find(M => M.state.status === "pending");
            return !r || r === i
        } else
            return !0
    }
    runNext(i) {
        const s = Qn(i);
        return typeof s == "string" ? this.#l.get(s)?.find(r => r !== i && r.state.isPaused)?.continue() ?? Promise.resolve() : Promise.resolve()
    }
    clear() {
        Lt.batch( () => {
            this.#t.forEach(i => {
                this.notify({
                    type: "removed",
                    mutation: i
                })
            }
            ),
            this.#t.clear(),
            this.#l.clear()
        }
        )
    }
    getAll() {
        return Array.from(this.#t)
    }
    find(i) {
        const s = {
            exact: !0,
            ...i
        };
        return this.getAll().find(h => Eh(s, h))
    }
    findAll(i={}) {
        return this.getAll().filter(s => Eh(i, s))
    }
    notify(i) {
        Lt.batch( () => {
            this.listeners.forEach(s => {
                s(i)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const i = this.getAll().filter(s => s.state.isPaused);
        return Lt.batch( () => Promise.all(i.map(s => s.continue().catch(Se))))
    }
}
;
function Qn(i) {
    return i.options.scope?.id
}
var Gy = class extends Gn {
    constructor(i={}) {
        super(),
        this.config = i,
        this.#t = new Map
    }
    #t;
    build(i, s, h) {
        const r = s.queryKey
          , M = s.queryHash ?? gf(r, s);
        let x = this.get(M);
        return x || (x = new Hy({
            client: i,
            queryKey: r,
            queryHash: M,
            options: i.defaultQueryOptions(s),
            state: h,
            defaultOptions: i.getQueryDefaults(r)
        }),
        this.add(x)),
        x
    }
    add(i) {
        this.#t.has(i.queryHash) || (this.#t.set(i.queryHash, i),
        this.notify({
            type: "added",
            query: i
        }))
    }
    remove(i) {
        const s = this.#t.get(i.queryHash);
        s && (i.destroy(),
        s === i && this.#t.delete(i.queryHash),
        this.notify({
            type: "removed",
            query: i
        }))
    }
    clear() {
        Lt.batch( () => {
            this.getAll().forEach(i => {
                this.remove(i)
            }
            )
        }
        )
    }
    get(i) {
        return this.#t.get(i)
    }
    getAll() {
        return [...this.#t.values()]
    }
    find(i) {
        const s = {
            exact: !0,
            ...i
        };
        return this.getAll().find(h => Ah(s, h))
    }
    findAll(i={}) {
        const s = this.getAll();
        return Object.keys(i).length > 0 ? s.filter(h => Ah(i, h)) : s
    }
    notify(i) {
        Lt.batch( () => {
            this.listeners.forEach(s => {
                s(i)
            }
            )
        }
        )
    }
    onFocus() {
        Lt.batch( () => {
            this.getAll().forEach(i => {
                i.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        Lt.batch( () => {
            this.getAll().forEach(i => {
                i.onOnline()
            }
            )
        }
        )
    }
}
  , Xy = class {
    #t;
    #l;
    #e;
    #u;
    #a;
    #i;
    #c;
    #n;
    constructor(i={}) {
        this.#t = i.queryCache || new Gy,
        this.#l = i.mutationCache || new Yy,
        this.#e = i.defaultOptions || {},
        this.#u = new Map,
        this.#a = new Map,
        this.#i = 0
    }
    mount() {
        this.#i++,
        this.#i === 1 && (this.#c = qh.subscribe(async i => {
            i && (await this.resumePausedMutations(),
            this.#t.onFocus())
        }
        ),
        this.#n = Yn.subscribe(async i => {
            i && (await this.resumePausedMutations(),
            this.#t.onOnline())
        }
        ))
    }
    unmount() {
        this.#i--,
        this.#i === 0 && (this.#c?.(),
        this.#c = void 0,
        this.#n?.(),
        this.#n = void 0)
    }
    isFetching(i) {
        return this.#t.findAll({
            ...i,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(i) {
        return this.#l.findAll({
            ...i,
            status: "pending"
        }).length
    }
    getQueryData(i) {
        const s = this.defaultQueryOptions({
            queryKey: i
        });
        return this.#t.get(s.queryHash)?.state.data
    }
    ensureQueryData(i) {
        const s = this.defaultQueryOptions(i)
          , h = this.#t.build(this, s)
          , r = h.state.data;
        return r === void 0 ? this.fetchQuery(i) : (i.revalidateIfStale && h.isStaleByTime(df(s.staleTime, h)) && this.prefetchQuery(s),
        Promise.resolve(r))
    }
    getQueriesData(i) {
        return this.#t.findAll(i).map( ({queryKey: s, state: h}) => {
            const r = h.data;
            return [s, r]
        }
        )
    }
    setQueryData(i, s, h) {
        const r = this.defaultQueryOptions({
            queryKey: i
        })
          , x = this.#t.get(r.queryHash)?.state.data
          , j = by(s, x);
        if (j !== void 0)
            return this.#t.build(this, r).setData(j, {
                ...h,
                manual: !0
            })
    }
    setQueriesData(i, s, h) {
        return Lt.batch( () => this.#t.findAll(i).map( ({queryKey: r}) => [r, this.setQueryData(r, s, h)]))
    }
    getQueryState(i) {
        const s = this.defaultQueryOptions({
            queryKey: i
        });
        return this.#t.get(s.queryHash)?.state
    }
    removeQueries(i) {
        const s = this.#t;
        Lt.batch( () => {
            s.findAll(i).forEach(h => {
                s.remove(h)
            }
            )
        }
        )
    }
    resetQueries(i, s) {
        const h = this.#t;
        return Lt.batch( () => (h.findAll(i).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...i
        }, s)))
    }
    cancelQueries(i, s={}) {
        const h = {
            revert: !0,
            ...s
        }
          , r = Lt.batch( () => this.#t.findAll(i).map(M => M.cancel(h)));
        return Promise.all(r).then(Se).catch(Se)
    }
    invalidateQueries(i, s={}) {
        return Lt.batch( () => (this.#t.findAll(i).forEach(h => {
            h.invalidate()
        }
        ),
        i?.refetchType === "none" ? Promise.resolve() : this.refetchQueries({
            ...i,
            type: i?.refetchType ?? i?.type ?? "active"
        }, s)))
    }
    refetchQueries(i, s={}) {
        const h = {
            ...s,
            cancelRefetch: s.cancelRefetch ?? !0
        }
          , r = Lt.batch( () => this.#t.findAll(i).filter(M => !M.isDisabled() && !M.isStatic()).map(M => {
            let x = M.fetch(void 0, h);
            return h.throwOnError || (x = x.catch(Se)),
            M.state.fetchStatus === "paused" ? Promise.resolve() : x
        }
        ));
        return Promise.all(r).then(Se)
    }
    fetchQuery(i) {
        const s = this.defaultQueryOptions(i);
        s.retry === void 0 && (s.retry = !1);
        const h = this.#t.build(this, s);
        return h.isStaleByTime(df(s.staleTime, h)) ? h.fetch(s) : Promise.resolve(h.state.data)
    }
    prefetchQuery(i) {
        return this.fetchQuery(i).then(Se).catch(Se)
    }
    fetchInfiniteQuery(i) {
        return i.behavior = Dh(i.pages),
        this.fetchQuery(i)
    }
    prefetchInfiniteQuery(i) {
        return this.fetchInfiniteQuery(i).then(Se).catch(Se)
    }
    ensureInfiniteQueryData(i) {
        return i.behavior = Dh(i.pages),
        this.ensureQueryData(i)
    }
    resumePausedMutations() {
        return Yn.isOnline() ? this.#l.resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return this.#t
    }
    getMutationCache() {
        return this.#l
    }
    getDefaultOptions() {
        return this.#e
    }
    setDefaultOptions(i) {
        this.#e = i
    }
    setQueryDefaults(i, s) {
        this.#u.set(pu(i), {
            queryKey: i,
            defaultOptions: s
        })
    }
    getQueryDefaults(i) {
        const s = [...this.#u.values()]
          , h = {};
        return s.forEach(r => {
            Tu(i, r.queryKey) && Object.assign(h, r.defaultOptions)
        }
        ),
        h
    }
    setMutationDefaults(i, s) {
        this.#a.set(pu(i), {
            mutationKey: i,
            defaultOptions: s
        })
    }
    getMutationDefaults(i) {
        const s = [...this.#a.values()]
          , h = {};
        return s.forEach(r => {
            Tu(i, r.mutationKey) && Object.assign(h, r.defaultOptions)
        }
        ),
        h
    }
    defaultQueryOptions(i) {
        if (i._defaulted)
            return i;
        const s = {
            ...this.#e.queries,
            ...this.getQueryDefaults(i.queryKey),
            ...i,
            _defaulted: !0
        };
        return s.queryHash || (s.queryHash = gf(s.queryKey, s)),
        s.refetchOnReconnect === void 0 && (s.refetchOnReconnect = s.networkMode !== "always"),
        s.throwOnError === void 0 && (s.throwOnError = !!s.suspense),
        !s.networkMode && s.persister && (s.networkMode = "offlineFirst"),
        s.queryFn === bf && (s.enabled = !1),
        s
    }
    defaultMutationOptions(i) {
        return i?._defaulted ? i : {
            ...this.#e.mutations,
            ...i?.mutationKey && this.getMutationDefaults(i.mutationKey),
            ...i,
            _defaulted: !0
        }
    }
    clear() {
        this.#t.clear(),
        this.#l.clear()
    }
}
  , Zy = Le.createContext(void 0)
  , Ly = ({client: i, children: s}) => (Le.useEffect( () => (i.mount(),
() => {
    i.unmount()
}
), [i]),
_.jsx(Zy.Provider, {
    value: i,
    children: s
}));
const Vy = new Xy;
function rf() {
    return Math.floor(Math.random() * 101)
}
function Ky(i) {
    return i >= 70 ? "Advanced" : i >= 40 ? "Intermediate" : "Beginner"
}
function wy(i) {
    const s = [];
    return i.activity < 40 && s.push({
        text: "Increase on-chain transactions — aim for 10+ tx/month to build a stronger activity trail.",
        priority: "high"
    }),
    i.defi < 40 && s.push({
        text: "Interact with major DeFi protocols (Uniswap, Aave, Curve) to establish a DeFi footprint.",
        priority: "high"
    }),
    i.nft < 40 && s.push({
        text: "Mint or trade NFTs on OpenSea or Blur to boost your NFT activity score.",
        priority: "high"
    }),
    i.activity >= 40 && i.activity < 70 && s.push({
        text: "Bridge assets cross-chain — multi-chain activity signals an experienced user.",
        priority: "medium"
    }),
    i.defi >= 40 && i.defi < 70 && s.push({
        text: "Provide liquidity or stake tokens to deepen your DeFi interaction history.",
        priority: "medium"
    }),
    i.nft >= 40 && i.nft < 70 && s.push({
        text: "Participate in NFT allowlists and free mints to build volume without high cost.",
        priority: "medium"
    }),
    i.activity >= 70 && s.push({
        text: "Your activity score is strong — maintain consistency and avoid long inactivity gaps.",
        priority: "low"
    }),
    i.defi >= 70 && s.push({
        text: "Excellent DeFi history. Explore governance voting to signal protocol commitment.",
        priority: "low"
    }),
    i.nft >= 70 && s.push({
        text: "Strong NFT presence. Consider holding long-term to qualify for holder-gated airdrops.",
        priority: "low"
    }),
    s.slice(0, 4)
}
function Jy(i) {
    return i.length <= 14 ? i : i.slice(0, 6) + "..." + i.slice(-4)
}
const Uh = {
    Beginner: {
        color: "text-orange-400",
        bg: "bg-orange-900/20 border-orange-500/30",
        bar: "bg-orange-400",
        dot: "bg-orange-400"
    },
    Intermediate: {
        color: "text-yellow-400",
        bg: "bg-yellow-900/20 border-yellow-500/30",
        bar: "bg-yellow-400",
        dot: "bg-yellow-400"
    },
    Advanced: {
        color: "text-green-400",
        bg: "bg-green-900/20 border-green-500/30",
        bar: "bg-green-400",
        dot: "bg-green-400"
    }
}
  , ky = {
    high: {
        label: "High",
        color: "text-red-400",
        bg: "bg-red-900/20 border-red-500/30"
    },
    medium: {
        label: "Medium",
        color: "text-yellow-400",
        bg: "bg-yellow-900/20 border-yellow-500/30"
    },
    low: {
        label: "Low",
        color: "text-green-400",
        bg: "bg-green-900/20 border-green-500/30"
    }
};
function of({label: i, score: s, color: h, icon: r}) {
    return _.jsxs("div", {
        children: [_.jsxs("div", {
            className: "flex items-center justify-between mb-1.5",
            children: [_.jsxs("div", {
                className: "flex items-center gap-1.5",
                children: [_.jsx("span", {
                    className: h,
                    children: r
                }), _.jsx("span", {
                    className: "text-xs text-slate-400",
                    children: i
                })]
            }), _.jsxs("span", {
                className: "text-xs font-semibold text-slate-200",
                children: [s, "/100"]
            })]
        }), _.jsx("div", {
            className: "w-full bg-slate-800 rounded-full h-1.5",
            children: _.jsx("div", {
                className: `h-1.5 rounded-full transition-all duration-700 ${h.replace("text-", "bg-")}`,
                style: {
                    width: `${s}%`
                }
            })
        })]
    })
}
function Wy() {
    const [i,s] = Le.useState("")
      , [h,r] = Le.useState(null)
      , [M,x] = Le.useState(null)
      , [j,D] = Le.useState(null)
      , [U,E] = Le.useState([])
      , [R,J] = Le.useState(!1)
      , [V,nt] = Le.useState([])
      , F = () => {
        i.trim() && (J(!0),
        r(null),
        x(null),
        D(null),
        setTimeout( () => {
            const Z = {
                activity: rf(),
                defi: rf(),
                nft: rf()
            }
              , yt = Math.round((Z.activity + Z.defi + Z.nft) / 3)
              , it = Ky(yt)
              , mt = wy(Z);
            r(Z),
            x(yt),
            D(it),
            E(mt),
            nt(Dt => [{
                address: i.trim(),
                factors: Z,
                final: yt,
                level: it,
                checkedAt: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
            }, ...Dt].slice(0, 8)),
            J(!1)
        }
        , 900))
    }
      , $ = j ? Uh[j] : null;
    return _.jsxs("div", {
        className: "min-h-screen bg-[#0a0c16] text-white",
        children: [_.jsxs("div", {
            className: "border-b border-slate-800 px-6 py-4 flex items-center gap-3",
            children: [_.jsx("div", {
                className: "w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0",
                children: _.jsx("svg", {
                    className: "w-4 h-4 text-white",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: _.jsx("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    })
                })
            }), _.jsxs("div", {
                children: [_.jsx("h1", {
                    className: "text-sm font-bold text-white leading-none",
                    children: "Airdrop Strategy Advisor"
                }), _.jsx("p", {
                    className: "text-xs text-slate-500 mt-0.5",
                    children: "Analyze your wallet and get personalized recommendations"
                })]
            })]
        }), _.jsxs("div", {
            className: "max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6",
            children: [_.jsxs("div", {
                className: "lg:col-span-2 space-y-5",
                children: [_.jsxs("div", {
                    className: "bg-[#111320] border border-slate-700/50 rounded-2xl p-5",
                    children: [_.jsx("p", {
                        className: "text-xs text-slate-400 mb-2 font-medium uppercase tracking-widest",
                        children: "Wallet Address"
                    }), _.jsxs("div", {
                        className: "flex gap-3",
                        children: [_.jsx("input", {
                            type: "text",
                            value: i,
                            onChange: Z => s(Z.target.value),
                            placeholder: "0x... or ENS name",
                            className: "flex-1 bg-[#0a0c16] border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all",
                            onKeyDown: Z => Z.key === "Enter" && F()
                        }), _.jsx("button", {
                            onClick: F,
                            disabled: !i.trim() || R,
                            className: "bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-5 rounded-xl transition-all duration-200 text-sm whitespace-nowrap",
                            children: R ? _.jsxs("span", {
                                className: "flex items-center gap-2",
                                children: [_.jsxs("svg", {
                                    className: "animate-spin w-4 h-4",
                                    fill: "none",
                                    viewBox: "0 0 24 24",
                                    children: [_.jsx("circle", {
                                        className: "opacity-25",
                                        cx: "12",
                                        cy: "12",
                                        r: "10",
                                        stroke: "currentColor",
                                        strokeWidth: "4"
                                    }), _.jsx("path", {
                                        className: "opacity-75",
                                        fill: "currentColor",
                                        d: "M4 12a8 8 0 018-8v8H4z"
                                    })]
                                }), "Analyzing..."]
                            }) : "Analyze"
                        })]
                    })]
                }), h && M !== null && j && $ && _.jsxs(_.Fragment, {
                    children: [_.jsxs("div", {
                        className: "bg-[#111320] border border-slate-700/50 rounded-2xl p-5",
                        children: [_.jsxs("div", {
                            className: `flex items-center justify-between rounded-xl px-5 py-4 border mb-5 ${$.bg}`,
                            children: [_.jsxs("div", {
                                children: [_.jsx("p", {
                                    className: "text-xs text-slate-400 uppercase tracking-widest mb-1",
                                    children: "Overall Level"
                                }), _.jsx("p", {
                                    className: `text-2xl font-black ${$.color}`,
                                    children: j
                                })]
                            }), _.jsxs("div", {
                                className: "text-right",
                                children: [_.jsx("p", {
                                    className: "text-xs text-slate-500 mb-1",
                                    children: "Score"
                                }), _.jsx("span", {
                                    className: `text-3xl font-black ${$.color}`,
                                    children: M
                                }), _.jsx("span", {
                                    className: "text-slate-500 text-sm",
                                    children: "/100"
                                })]
                            })]
                        }), _.jsxs("div", {
                            className: "space-y-4",
                            children: [_.jsx(of, {
                                label: "Wallet Activity",
                                score: h.activity,
                                color: "text-blue-400",
                                icon: _.jsx("svg", {
                                    className: "w-3.5 h-3.5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: _.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                    })
                                })
                            }), _.jsx(of, {
                                label: "DeFi Interaction",
                                score: h.defi,
                                color: "text-purple-400",
                                icon: _.jsx("svg", {
                                    className: "w-3.5 h-3.5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: _.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                    })
                                })
                            }), _.jsx(of, {
                                label: "NFT Activity",
                                score: h.nft,
                                color: "text-pink-400",
                                icon: _.jsx("svg", {
                                    className: "w-3.5 h-3.5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: _.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    })
                                })
                            })]
                        })]
                    }), _.jsxs("div", {
                        className: "bg-[#111320] border border-slate-700/50 rounded-2xl p-5",
                        children: [_.jsx("p", {
                            className: "text-xs font-medium uppercase tracking-widest text-slate-400 mb-4",
                            children: "Recommended Actions"
                        }), _.jsx("div", {
                            className: "space-y-3",
                            children: U.map( (Z, yt) => {
                                const it = ky[Z.priority];
                                return _.jsxs("div", {
                                    className: `rounded-xl px-4 py-3 border flex gap-3 items-start ${it.bg}`,
                                    children: [_.jsx("div", {
                                        className: "shrink-0 mt-0.5",
                                        children: _.jsx("svg", {
                                            className: `w-4 h-4 ${it.color}`,
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: _.jsx("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: 2,
                                                d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                            })
                                        })
                                    }), _.jsxs("div", {
                                        children: [_.jsxs("span", {
                                            className: `text-xs font-semibold uppercase tracking-widest ${it.color}`,
                                            children: [it.label, " priority"]
                                        }), _.jsx("p", {
                                            className: "text-sm text-slate-300 mt-0.5 leading-relaxed",
                                            children: Z.text
                                        })]
                                    })]
                                }, yt)
                            }
                            )
                        })]
                    })]
                }), !h && !R && _.jsxs("div", {
                    className: "bg-[#111320] border border-slate-700/30 rounded-2xl p-10 text-center",
                    children: [_.jsx("div", {
                        className: "w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-3",
                        children: _.jsx("svg", {
                            className: "w-6 h-6 text-slate-600",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: _.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 1.5,
                                d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                            })
                        })
                    }), _.jsx("p", {
                        className: "text-slate-500 text-sm",
                        children: "Enter a wallet address to get your strategy report"
                    })]
                })]
            }), _.jsxs("div", {
                className: "bg-[#111320] border border-slate-700/50 rounded-2xl p-5 h-fit",
                children: [_.jsxs("p", {
                    className: "text-xs font-medium uppercase tracking-widest text-slate-400 mb-4",
                    children: ["History", V.length > 0 && _.jsx("span", {
                        className: "ml-2 text-indigo-400 bg-indigo-900/30 border border-indigo-700/40 rounded-full px-2 py-0.5 text-xs",
                        children: V.length
                    })]
                }), V.length === 0 ? _.jsx("p", {
                    className: "text-slate-600 text-xs text-center py-8",
                    children: "No wallets analyzed yet"
                }) : _.jsx("div", {
                    className: "space-y-2",
                    children: V.map( (Z, yt) => {
                        const it = Uh[Z.level];
                        return _.jsxs("div", {
                            className: "bg-[#0a0c16] border border-slate-700/30 rounded-xl px-3 py-3 cursor-pointer hover:border-slate-600/50 transition-all",
                            onClick: () => s(Z.address),
                            title: "Click to re-use address",
                            children: [_.jsxs("div", {
                                className: "flex items-center justify-between mb-1",
                                children: [_.jsx("span", {
                                    className: "text-xs text-slate-300 font-mono",
                                    children: Jy(Z.address)
                                }), _.jsxs("span", {
                                    className: `text-xs font-bold ${it.color}`,
                                    children: [Z.final, "/100"]
                                })]
                            }), _.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [_.jsxs("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [_.jsx("span", {
                                        className: `w-1.5 h-1.5 rounded-full ${it.dot}`
                                    }), _.jsx("span", {
                                        className: `text-xs ${it.color}`,
                                        children: Z.level
                                    })]
                                }), _.jsx("span", {
                                    className: "text-xs text-slate-600",
                                    children: Z.checkedAt
                                })]
                            })]
                        }, yt)
                    }
                    )
                }), V.length > 0 && _.jsx("button", {
                    onClick: () => nt([]),
                    className: "mt-4 w-full text-xs text-slate-600 hover:text-slate-400 transition-colors py-1",
                    children: "Clear history"
                })]
            })]
        }), _.jsx("p", {
            className: "text-center text-xs text-slate-700 pb-6",
            children: "Scores are randomly generated for demonstration purposes."
        })]
    })
}
function Fy() {
    return _.jsx(Ly, {
        client: Vy,
        children: _.jsx(Wy, {})
    })
}
yy.createRoot(document.getElementById("root")).render(_.jsx(Fy, {}));
