"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6249],
  {
    74250: function (e, t, n) {
      n.d(t, {
        FH: function () {
          return o;
        },
        FU: function () {
          return c;
        },
        GH: function () {
          return u;
        },
        ZP: function () {
          return d;
        },
        zp: function () {
          return s;
        },
      });
      var r = n(57437),
        i = n(2265),
        a = n(24754),
        l = n(74283);
      function o(e) {
        let t = "string" == typeof e ? e.trim().replace(/^#+/, "") : "";
        return t ? "#".concat(t) : "";
      }
      async function s(e) {
        try {
          return (await navigator.clipboard.writeText(e), !0);
        } catch (r) {
          let t = document.createElement("textarea");
          ((t.value = e),
            t.setAttribute("readonly", ""),
            (t.style.position = "fixed"),
            (t.style.opacity = "0"),
            document.body.appendChild(t),
            t.select());
          let n = !1;
          try {
            n = document.execCommand("copy");
          } catch (e) {
            n = !1;
          }
          return (t.remove(), n);
        }
      }
      function c() {
        let [e, t] = (0, i.useState)(!1),
          n = (0, i.useRef)(null);
        return (
          (0, i.useEffect)(() => () => clearTimeout(n.current), []),
          [
            e,
            async (e) => {
              (await s(e)) &&
                (t(!0),
                clearTimeout(n.current),
                (n.current = setTimeout(() => t(!1), 1800)));
            },
          ]
        );
      }
      function u(e) {
        let { copied: t } = e;
        return (0, r.jsxs)("span", {
          "aria-hidden": !0,
          "data-screen-only": !0,
          className: "inline-flex shrink-0 items-center gap-1 opacity-80",
          children: [
            t
              ? (0, r.jsx)(a.Z, {
                  className: "h-[0.85em] min-h-3 w-[0.85em] min-w-3",
                })
              : (0, r.jsx)(l.Z, {
                  className: "h-[0.8em] min-h-3 w-[0.8em] min-w-3",
                }),
            t &&
              (0, r.jsx)("span", {
                className:
                  "font-inter text-[11px] font-semibold normal-case tracking-normal",
                children: "Copied",
              }),
          ],
        });
      }
      function d(e) {
        let { tag: t, as: n = "p", className: i = "", ...a } = e,
          l = o(t),
          [s, d] = c();
        return l
          ? (0, r.jsxs)(n, {
              className: i,
              ...a,
              children: [
                (0, r.jsxs)("button", {
                  type: "button",
                  onClick: () => d(l),
                  title: "Copy hashtag",
                  "aria-label": "Copy hashtag ".concat(l),
                  className:
                    "inline-flex max-w-full cursor-pointer items-center gap-[0.4em] border-0 bg-transparent p-0 text-inherit [font:inherit] [letter-spacing:inherit] [text-transform:inherit]",
                  children: [
                    (0, r.jsx)("span", {
                      className: "min-w-0 break-all",
                      children: l,
                    }),
                    (0, r.jsx)(u, { copied: s }),
                  ],
                }),
                (0, r.jsx)("span", {
                  role: "status",
                  "aria-live": "polite",
                  className: "sr-only",
                  children: s ? "Hashtag copied" : "",
                }),
              ],
            })
          : null;
      }
    },
    82974: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return a;
        },
      });
      var r = n(57437),
        i = n(2265);
      function a(e) {
        let { text: t } = e;
        return String(null != t ? t : "")
          .split(/\r?\n/)
          .map((e, t) =>
            (0, r.jsxs)(
              i.Fragment,
              { children: [t > 0 && (0, r.jsx)("br", {}), e] },
              t,
            ),
          );
      }
    },
    20960: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return s;
        },
      });
      var r = n(57437),
        i = n(33615),
        a = n(18122),
        l = n(7182);
      let o = {
        light: { title: "text-stone-800", hint: "text-stone-500" },
        dark: { title: "text-white", hint: "text-white/70" },
      };
      function s(e) {
        let {
          subdomain: t,
          weddingDate: n,
          weddingTime: s,
          scratchSection: c,
          theme: u,
          tone: d = "light",
          labels: m = {},
          locale: h,
        } = e;
        if ((null == c ? void 0 : c.enabled) === !1) return null;
        let f = (0, l.d)(c),
          x = o[d] || o.light;
        return (0, r.jsxs)("section", {
          className: "px-6 text-center",
          children: [
            (0, r.jsxs)(a.Z, {
              children: [
                (0, r.jsx)("h2", {
                  className: ""
                    .concat(u.headingFontClass, " text-2xl ")
                    .concat(x.title, " sm:text-3xl"),
                  children: m.title || "Save the Date",
                }),
                (0, r.jsx)("p", {
                  "data-screen-only": !0,
                  className: "mt-2 font-inter text-sm ".concat(x.hint),
                  children: m.hint || "Scratch the card below to reveal it",
                }),
              ],
            }),
            (0, r.jsx)(a.Z, {
              delay: 0.15,
              className: "mt-8",
              children: (0, r.jsx)(i.Z, {
                subdomain: t,
                date: n,
                time: s,
                coverImage: f.image,
                coverColors: f.colors,
                revealText:
                  (null == c ? void 0 : c.revealText) ||
                  m.revealText ||
                  "We're Getting Married!",
                subText: null == c ? void 0 : c.subText,
                primaryColor: u.primaryColor,
                secondaryColor: u.secondaryColor,
                labels: m,
                locale: h,
              }),
            }),
          ],
        });
      }
    },
    55804: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return o;
        },
      });
      var r = n(57437),
        i = n(2265),
        a = n(18122),
        l = n(92009);
      function o(e) {
        let {
            wishes: t = [],
            theme: n,
            showWishes: o = !0,
            subdomain: s,
            isPreview: c = !1,
            labels: u = {},
          } = e,
          [d, m] = (0, i.useState)(!1),
          [h, f] = (0, i.useState)(!1),
          [x, p] = (0, i.useState)(""),
          [v, g] = (0, i.useState)(""),
          [y, N] = (0, i.useState)("");
        if (!o) return null;
        let b = async (e) => {
          if ((e.preventDefault(), p(""), c || !s)) {
            (m(!0), g(""));
            return;
          }
          f(!0);
          try {
            (await (0, l.jC)(s, { name: y, message: v }), m(!0), g(""));
          } catch (e) {
            p(
              e instanceof l.MS
                ? e.message
                : u.error || "Something went wrong. Please try again.",
            );
          } finally {
            f(!1);
          }
        };
        return null;
      }
    },
    18122: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return a;
        },
      });
      var r = n(57437),
        i = n(89256);
      function a(e) {
        let { children: t, delay: n = 0, className: a } = e;
        return (0, r.jsx)(i.E.div, {
          className: a,
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, amount: 0.2 },
          transition: { duration: 0.8, delay: n, ease: "easeOut" },
          children: t,
        });
      }
    },
    12891: function (e, t, n) {
      function r(e) {
        return (null == e ? void 0 : e.nameOrder) === "bride";
      }
      function i(e, t, n) {
        return r(e) ? [n, t] : [t, n];
      }
      function a(e, t) {
        return (
          [null == e ? void 0 : e.firstName, null == e ? void 0 : e.lastName]
            .filter(Boolean)
            .join(" ") || t
        );
      }
      function l(e, t, n) {
        return i(
          e,
          a(null == e ? void 0 : e.groom, t),
          a(null == e ? void 0 : e.bride, n),
        );
      }
      function o(e) {
        var t, n, r, a;
        let l =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "The Groom",
          o =
            arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : "The Bride",
          [s, c] = i(
            e,
            (null == e
              ? void 0
              : null === (n = e.groom) || void 0 === n
                ? void 0
                : null === (t = n.firstName) || void 0 === t
                  ? void 0
                  : t.trim()) || l,
            (null == e
              ? void 0
              : null === (a = e.bride) || void 0 === a
                ? void 0
                : null === (r = a.firstName) || void 0 === r
                  ? void 0
                  : r.trim()) || o,
          );
        return "".concat(s, " & ").concat(c);
      }
      n.d(t, {
        EL: function () {
          return l;
        },
        XS: function () {
          return i;
        },
        eC: function () {
          return r;
        },
        u7: function () {
          return o;
        },
        v2: function () {
          return a;
        },
      });
    },
    95497: function (e, t, n) {
      n.d(t, {
        As: function () {
          return i;
        },
        J3: function () {
          return c;
        },
        nL: function () {
          return l;
        },
        z9: function () {
          return o;
        },
      });
      let r = (e) => ("string" == typeof e ? e.trim() : "");
      function i(e) {
        let t = r(e);
        return t && !t.startsWith("data:image/svg+xml") ? t : "";
      }
      function a(e) {
        if (!e) return null;
        let t = new Date(e);
        return Number.isNaN(t.getTime()) ? null : t;
      }
      function l(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "en-IN",
          n = a(e);
        return n
          ? n.toLocaleDateString(t, {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })
          : "";
      }
      function o(e) {
        return (e || [])
          .map((e) => ({
            title: r(null == e ? void 0 : e.title),
            description: r(null == e ? void 0 : e.description),
            date: (null == e ? void 0 : e.date) || "",
            photo: i(null == e ? void 0 : e.image),
          }))
          .filter((e) => e.title || e.description || e.photo)
          .map((e, t) => ({
            ...e,
            chapter: String(t + 1).padStart(2, "0"),
            when: l(e.date),
            year: (function (e) {
              let t = a(e);
              return t ? String(t.getUTCFullYear()) : "";
            })(e.date),
          }));
      }
      let s = o([
        {
          title: "The first hello",
          date: "2019-02-14",
          description:
            "A cousin’s sangeet, one shared plate of gol gappe, and a conversation that never quite ended.",
        },
        {
          title: "Two cities, one chai",
          date: "2021-08-01",
          description:
            "Countless video calls and the same cup of chai at nine every night.",
        },
        {
          title: "The question",
          date: "2025-11-20",
          description:
            "Under the lanterns, with both families hiding just around the corner.",
        },
      ]);
      function c(e) {
        var t, n;
        let i = o(null == e ? void 0 : e.story);
        return i.length
          ? i
          : r(
                null == e
                  ? void 0
                  : null === (t = e.groom) || void 0 === t
                    ? void 0
                    : t.firstName,
              ) ||
              r(
                null == e
                  ? void 0
                  : null === (n = e.bride) || void 0 === n
                    ? void 0
                    : n.firstName,
              )
            ? []
            : s;
      }
    },
  },
]);
