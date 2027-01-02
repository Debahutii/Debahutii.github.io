(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [924, 3769],
  {
    98791: function (e, t, a) {
      "use strict";
      a.d(t, {
        Z: function () {
          return d;
        },
      });
      var s = a(57437),
        i = a(2265),
        n = a(54887),
        r = a(52345),
        l = a(89256),
        o = a(17166);
      let c = {
        light: {
          color: "#FFFFFF",
          background: "rgba(24, 14, 10, 0.62)",
          border: "1px solid rgba(255, 255, 255, 0.45)",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.35)",
        },
        dark: {
          color: "#3B2A22",
          background: "rgba(255, 250, 242, 0.92)",
          border: "1px solid rgba(201, 162, 74, 0.7)",
          boxShadow: "0 4px 14px rgba(60, 35, 20, 0.22)",
        },
      };
      function d(e) {
        let {
            tone: t = "light",
            color: a,
            label: d = "Scroll now",
            className: p = "",
            inline: h = !1,
            pillColor: m,
            bottom: x,
            arrowClassName: u,
          } = e,
          f = (0, r.J)(),
          [g, v] = (0, i.useState)(!0),
          [b, y] = (0, i.useState)(!1);
        (0, i.useEffect)(() => {
          y(!0);
          let e = () => v(window.scrollY < 60);
          return (
            e(),
            window.addEventListener("scroll", e, { passive: !0 }),
            () => window.removeEventListener("scroll", e)
          );
        }, []);
        let w = c[t] || c.light,
          j = (0, s.jsxs)(l.E.button, {
            type: "button",
            "aria-label": "Scroll down to see the invitation",
            onClick: () =>
              window.scrollBy({
                top: 0.9 * window.innerHeight,
                behavior: f ? "auto" : "smooth",
              }),
            initial: { opacity: 0 },
            animate: { opacity: g ? 1 : 0 },
            transition: { duration: 0.5, delay: g ? 0.8 : 0 },
            className: ""
              .concat(
                h
                  ? "relative z-20"
                  : "fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[85]",
                " mx-auto flex w-max items-center gap-1.5 rounded-full py-2 pl-4 pr-3 font-inter text-xs font-bold uppercase tracking-[0.24em] ",
              )
              .concat(p),
            style: {
              color: a || w.color,
              background: m || w.background,
              border: w.border,
              boxShadow: w.boxShadow,
              pointerEvents: g ? "auto" : "none",
              ...(x && !h ? { bottom: x } : {}),
            },
            children: [
              (0, s.jsx)("span", { children: d }),
              u
                ? (0, s.jsx)("span", {
                    "aria-hidden": "true",
                    className: "flex ".concat(u),
                    children: (0, s.jsx)(o.Z, {
                      className: "h-4 w-4",
                      strokeWidth: 2.4,
                    }),
                  })
                : (0, s.jsx)(l.E.span, {
                    "aria-hidden": "true",
                    style: { display: "flex" },
                    animate: f ? void 0 : { y: [0, 3, 0] },
                    transition: {
                      duration: 1.6,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                    },
                    children: (0, s.jsx)(o.Z, {
                      className: "h-4 w-4",
                      strokeWidth: 2.4,
                    }),
                  }),
            ],
          });
        return h ? j : b ? (0, n.createPortal)(j, document.body) : null;
      }
    },
    43769: function (e, t, a) {
      "use strict";
      (a.r(t),
        (t.default = {
          slug: "shubh-vivah",
          name: "Shubh Vivah \uD83C\uDF3A",
          description:
            "Maharashtrian temple-wedding invitation that opens through carved mandir doors onto a marigold mandap at sunset, with the date on a samai-lit banner, gilded portrait frames, family shrines with swinging bells, hanging-board ceremony cards from Sakharpuda to Reception, an arched photo gallery, venue map, live countdown and RSVP.",
          category: "traditional",
          tier: "premium",
          theme: {
            primaryColor: "#8A1F2B",
            secondaryColor: "#D4A044",
            accentColor: "#A8741A",
            headingFontClass: "font-cinzel",
            accentFontClass: "font-great-vibes",
            bodyFontClass: "font-cormorant",
          },
        }));
    },
    30924: function (e, t, a) {
      "use strict";
      (a.r(t),
        a.d(t, {
          default: function () {
            return t0;
          },
        }));
      var s,
        i,
        n = a(57437),
        r = a(2265),
        l = a(45447),
        o = a(85318),
        c = a(14686),
        d = a(48614),
        p = a(89256);
      a(18223);
      var h = a(44966),
        m = a(8403),
        x = a(12891),
        u = a(57475);
      let f = (e) => (0, m.p)("/templates/shubh-vivah/".concat(e)),
        g = [0.22, 1, 0.36, 1],
        v = (e) => ("string" == typeof e ? e.trim() : ""),
        b = /[ऀ-ॿ]/;
      function y(e) {
        return (
          "string" == typeof e &&
          e.length > 0 &&
          !e.startsWith("data:image/svg+xml")
        );
      }
      function w(e) {
        return (0, x.XS)(e, "groom", "bride");
      }
      let j = {
          groom: { first: "Vikram", full: "Vikram Shekhawat" },
          bride: { first: "Aaradhya", full: "Aaradhya Rathore" },
        },
        N =
          /\b(mother|sister|daughter|aunt|aunty|grandmother|grandma|wife|niece|maa|mummy|mom|didi|behen|bhabhi|dadi|nani|chachi|tai|kaku|kaki|atya|aai|aaji|mavshi|mami|vahini|bua|mausi|smt)/i,
        k = {
          blessing: "॥ श्री गणेशाय नमः ॥",
          alt: "A Maharashtrian bride and groom under a flower-decked temple mandap at sunset",
          desktop: {
            image: f("hero/mandap-desktop-v2-optimized.jpg"),
            width: 1672,
            height: 941,
            names: { x: 50.1, y: 27.4, width: 30 },
            blessing: { x: 50.1, y: 18.2, size: 1.6 },
            flames: [
              { left: "1%", top: "78.1%" },
              { left: "98.5%", top: "78.1%" },
            ],
          },
          mobile: {
            image: f("hero/mandap-mobile-v2-optimized.jpg"),
            width: 1024,
            height: 1536,
            names: { x: 49.6, y: 28.9, width: 58 },
            blessing: { x: 50, y: 8.5, size: 3.1 },
            flames: [
              { left: "4.6%", top: "76.9%" },
              { left: "95.4%", top: "76.9%" },
              { left: "4.3%", top: "87.7%" },
              { left: "9.8%", top: "87.9%" },
              { left: "90.6%", top: "88.1%" },
              { left: "96.2%", top: "87.8%" },
            ],
          },
        },
        E = {
          left: f("banner/left.webp"),
          plaque: f("banner/plaque-v2.webp"),
          right: f("banner/right.webp"),
          width: 2170,
          height: 725,
          sideWidth: 21.66,
          date: { y: 45.8 },
          place: { y: 60.1 },
          flames: [
            { left: "8.9%", top: "29.2%" },
            { left: "7.4%", top: "39.2%" },
            { left: "10.5%", top: "39.2%" },
            { left: "91%", top: "29.2%" },
            { left: "89.5%", top: "39.2%" },
            { left: "92.7%", top: "39.2%" },
          ],
        },
        _ = {
          frame: f("couple/frame.webp"),
          width: 760,
          height: 1025,
          bride: f("couple/bride.jpg"),
          groom: f("couple/groom.jpg"),
          window: {
            left: "20.1%",
            top: "18.9%",
            width: "59.7%",
            height: "64.8%",
          },
          arch: "polygon(50% 0%, 54.8% 0.6%, 65.9% 3.3%, 69.6% 6%, 79.3% 8.7%, 86.3% 11.4%, 88.5% 14.2%, 92.3% 16.9%, 94.9% 19.6%, 94.7% 22.3%, 96.9% 25%, 98.9% 27.7%, 98% 30.4%, 96.5% 33.1%, 99.3% 35.8%, 100% 38.6%, 100% 71.1%, 96% 73.8%, 97.8% 76.5%, 91.9% 79.2%, 89.2% 81.9%, 88.5% 84.6%, 88.5% 90.1%, 89.2% 95.5%, 82.2% 98.2%, 77.8% 99.4%, 100% 100%, 0% 100%, 20.7% 99.4%, 16.3% 98.2%, 10.4% 95.5%, 11.2% 90.1%, 11.2% 84.6%, 10.4% 81.9%, 7.9% 79.2%, 2% 76.5%, 3.7% 73.8%, 0% 71.1%, 0% 38.6%, 0.7% 35.8%, 3.3% 33.1%, 2% 30.4%, 1.1% 27.7%, 2.9% 25%, 5.1% 22.3%, 4.8% 19.6%, 7.7% 16.9%, 11.2% 14.2%, 13.4% 11.4%, 20.7% 8.7%, 30.4% 6%, 34.6% 3.3%, 45.2% 0.6%)",
          flames: [
            { left: "3.4%", top: "58.8%" },
            { left: "11.6%", top: "58.8%" },
            { left: "88.4%", top: "58.8%" },
            { left: "96.6%", top: "58.8%" },
          ],
        },
        C = {
          portrait: {
            image: f("gate/portrait.webp"),
            aspect: 1024 / 1536,
            centre: "49.512% 51.465%",
            opening: f("gate/portrait-opening.png"),
            left: {
              image: f("gate/portrait-left.webp"),
              box: {
                left: "30.371%",
                width: "19.141%",
                top: "22.331%",
                height: "58.268%",
              },
            },
            right: {
              image: f("gate/portrait-right.webp"),
              box: {
                left: "49.512%",
                width: "19.238%",
                top: "22.331%",
                height: "58.268%",
              },
            },
          },
          landscape: {
            image: f("gate/landscape.webp"),
            aspect: 1.5,
            centre: "49.74% 42.383%",
            opening: f("gate/landscape-opening.png"),
            left: {
              image: f("gate/landscape-left.webp"),
              box: {
                left: "39.258%",
                width: "10.482%",
                top: "8.008%",
                height: "68.75%",
              },
            },
            right: {
              image: f("gate/landscape-right.webp"),
              box: {
                left: "49.74%",
                width: "10.547%",
                top: "8.008%",
                height: "68.75%",
              },
            },
          },
        },
        I = [
          { src: f("gallery/couple-optimized.jpg"), caption: "Mukteshwar Temple" },
          { src: f("gallery/courtyard.jpg"), caption: "Hotel Crystal Crown" },
          { src: f("gallery/mandap-optimized.jpg"), caption: "The Wedding Mandap" },
          { src: f("gallery/haldi.jpg"), caption: "Haldi Morning" },
          { src: f("gallery/lake.jpg"), caption: "Lingaraj Temple" },
          { src: f("gallery/jharokha.webp"), caption: "Inside the Hall" },
          { src: f("gallery/gate.jpg"), caption: "The Ram Mandir" },
        ],
        S = {
          frame: f("events/sign/frame.webp"),
          width: 1024,
          height: 1536,
          title: { left: 250, top: 404, right: 774, bottom: 688 },
          boardX: { left: 160, right: 868 },
          textX: { left: 462, right: 772 },
          boards: {
            date: {
              src: f("events/sign/date.webp"),
              top: 790,
              height: 188,
              text: [838, 945],
            },
            time: {
              src: f("events/sign/time.webp"),
              top: 978,
              height: 167,
              text: [1006, 1110],
            },
            place: {
              src: f("events/sign/venue.webp"),
              top: 1145,
              height: 173,
              text: [1176, 1294],
            },
            dress: {
              src: f("events/sign/dress.webp"),
              top: 1318,
              height: 182,
              text: [1356, 1458],
            },
            note: {
              src: f("events/sign/note.webp"),
              top: 1500,
              height: 182,
              text: [1532, 1650],
              medallion: { left: "27.7%", top: "50.5%", size: "9.6%" },
            },
          },
          glints: [
            { left: "49.8%", top: "20.6%" },
            { left: "49.8%", top: "46.4%" },
            { left: "15.6%", top: "37%" },
            { left: "84.2%", top: "37%" },
          ],
        },
        q = [
          E.left,
          E.plaque,
          E.right,
          f("countdown/banner.webp"),
          _.frame,
          _.groom,
          _.bride,
          f("family/shrine.webp"),
          f("family/man.webp"),
          f("family/woman.webp"),
          S.frame,
          ...Object.values(S.boards).map((e) => e.src),
        ];
      async function M() {
        for (let e of q) {
          let t = new Image();
          ((t.decoding = "async"),
            (t.src = e),
            await t.decode().catch(() => {}));
        }
      }
      let F = {
          sakharpuda: {
            marathi: "साखरपुडा",
            second: "Ceremony",
            icon: "\uD83D\uDC8D",
            color: "oklch(0.55 0.18 350)",
          },
          haldi: {
            marathi: "हळद",
            second: "Ceremony",
            icon: "\uD83C\uDF3C",
            color: "oklch(0.65 0.18 80)",
          },
          mehendi: {
            marathi: "मेहंदी",
            second: "Ceremony",
            icon: "\uD83C\uDF3F",
            color: "oklch(0.52 0.16 142)",
          },
          sangeet: {
            marathi: "संगीत",
            second: "Night",
            icon: "\uD83C\uDFB6",
            color: "oklch(0.52 0.20 250)",
          },
          lagna: {
            marathi: "शुभ विवाह",
            second: "Ceremony",
            timeLabel: "Muhurat",
            icon: "\uD83D\uDD25",
            color: "oklch(0.55 0.20 30)",
          },
          reception: {
            marathi: "स्वागत समारंभ",
            second: "Celebration",
            icon: "✨",
            color: "oklch(0.48 0.16 290)",
          },
        },
        W = [
          [
            /sakhar|engage|sagai|\bring\b|roka|tilak|mangni|kunku|kumkum/i,
            "sakharpuda",
          ],
          [/hal[ad]+i?|pithi|ubtan|turmeric/i, "haldi"],
          [/meh?e?n?d[iy]|henna|chuda|chura/i, "mehendi"],
          [
            /sangeet|sangit|garba|dandiya|music|cocktail|\bdj\b|night/i,
            "sangeet",
          ],
          [/reception|swagat|party|dinner|walima/i, "reception"],
          [
            /lagna|lagn|vivah|wedding|shaadi|shadi|phere|phera|muhurat|saptapadi|marriage|ceremony/i,
            "lagna",
          ],
        ],
        D = ["sakharpuda", "sangeet", "haldi", "reception", "mehendi"];
      var O = a(52345),
        z = a(63433);
      let Z = !!(null === (s = (i = window).matchMedia) || void 0 === s
          ? void 0
          : s.call(i, "(pointer: coarse)").matches),
        T = { once: !0, amount: 0, margin: "0px 0px -6% 0px" },
        A = (0, r.createContext)(!0),
        P = (0, r.createContext)(null),
        H = P.Provider,
        X = () => (0, r.useContext)(P),
        V = () => (0, r.useContext)(A);
      function B() {
        let e = V(),
          t = (0, O.J)();
        return e && !Z && !t;
      }
      let L = "300px 0px";
      function R(e) {
        let { target: t, children: a } = e,
          s = (0, z.Y)(t, { margin: L });
        return (0, n.jsx)(A.Provider, { value: s, children: a });
      }
      let Y = { transform: "none" };
      function G(e) {
        let { children: t, delay: a = 0, x: s = 0, className: i = "" } = e;
        return (0, n.jsx)(p.E.div, {
          className: i,
          initial: {
            opacity: 0,
            transform: "translate3d(".concat(s, "px, 40px, 0px) scale(0.97)"),
          },
          whileInView: {
            opacity: 1,
            transform: "translate3d(0px, 0px, 0px) scale(1)",
            transitionEnd: Y,
          },
          viewport: T,
          transition: { duration: 0.8, delay: a, ease: g },
          children: t,
        });
      }
      let J = { filter: "none" },
        U = (e) => (Z ? {} : { filter: "blur(".concat(e, "px)") }),
        Q = Z ? {} : { filter: "blur(0px)", transitionEnd: J },
        $ = {
          hidden: {
            opacity: 0,
            transform: "translate3d(0px, 24px, 0px)",
            ...U(8),
          },
          show: {
            opacity: 1,
            transform: "translate3d(0px, 0px, 0px)",
            ...Q,
            transitionEnd: { ...Q.transitionEnd, ...Y },
            transition: { duration: 0.7, ease: g },
          },
        },
        K = {
          hidden: { opacity: 0, clipPath: "inset(-25% 100% -25% -5%)" },
          show: {
            opacity: 1,
            clipPath: "inset(-25% -5% -25% -5%)",
            transition: { duration: 1, ease: "easeInOut" },
          },
        },
        ee = {
          hidden: { opacity: 0, scale: 0.3, rotate: -14 },
          show: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { type: "spring", stiffness: 220, damping: 13 },
          },
        },
        et = {
          hidden: { scaleX: 0, opacity: 0 },
          show: {
            scaleX: 1,
            opacity: 1,
            transition: { duration: 1.1, ease: g },
          },
        },
        ea = {
          hidden: { opacity: 0, y: 30 },
          show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: g } },
        },
        es = {
          hidden: { opacity: 0, transform: "translate3d(0px, 30px, 0px)" },
          show: {
            opacity: 1,
            transform: "translate3d(0px, 0px, 0px)",
            transitionEnd: Y,
            transition: { duration: 0.8, ease: g },
          },
        },
        ei = Z
          ? {
              hidden: {
                opacity: 0,
                transform: "translate3d(0px, 0.55em, 0px)",
              },
              show: {
                opacity: 1,
                transform: "translate3d(0px, 0em, 0px)",
                transitionEnd: Y,
                transition: { duration: 0.8, ease: g },
              },
            }
          : {
              hidden: {
                opacity: 0,
                transform:
                  "perspective(600px) translate3d(0px, 0.55em, 0px) rotateX(-75deg)",
                filter: "blur(6px)",
              },
              show: {
                opacity: 1,
                transform:
                  "perspective(600px) translate3d(0px, 0em, 0px) rotateX(0deg)",
                filter: "blur(0px)",
                transitionEnd: { ...J, ...Y },
                transition: { duration: 0.9, ease: g },
              },
            };
      function en(e) {
        let { text: t, delay: a = 0 } = e;
        return (0, n.jsx)(p.E.span, {
          initial: "hidden",
          whileInView: "show",
          viewport: T,
          transition: { staggerChildren: 0.06, delayChildren: a },
          children: String(t || "")
            .split(" ")
            .map((e, t) =>
              (0, n.jsxs)(
                "span",
                {
                  children: [
                    (0, n.jsx)(p.E.span, {
                      className: "inline-block",
                      variants: ei,
                      children: e,
                    }),
                    " ",
                  ],
                },
                t,
              ),
            ),
        });
      }
      function er(e) {
        let { text: t, delay: a = 0 } = e,
          s = String(t || "");
        if (Z || b.test(s)) return (0, n.jsx)(en, { text: s, delay: a });
        let i = s.split(" ");
        return (0, n.jsx)(p.E.span, {
          initial: "hidden",
          whileInView: "show",
          viewport: T,
          transition: { staggerChildren: 0.025, delayChildren: a },
          children: i.map((e, t) =>
            (0, n.jsxs)(
              r.Fragment,
              {
                children: [
                  (0, n.jsx)("span", {
                    className: "inline-block whitespace-nowrap",
                    children: Array.from(e).map((e, t) =>
                      (0, n.jsx)(
                        p.E.span,
                        {
                          className: "inline-block",
                          variants: ei,
                          children: e,
                        },
                        t,
                      ),
                    ),
                  }),
                  t < i.length - 1 && " ",
                ],
              },
              t,
            ),
          ),
        });
      }
      function el(e) {
        let { children: t } = e,
          a = (0, r.useRef)(null),
          s = (0, z.Y)(a, { margin: L });
        return (0, n.jsx)("div", {
          ref: a,
          "data-offscreen": s ? void 0 : "",
          children: (0, n.jsx)(A.Provider, { value: s, children: t }),
        });
      }
      function eo(e) {
        let { delay: t = 0, always: a = !1 } = e;
        return B() || a
          ? (0, n.jsx)(p.E.span, {
              "aria-hidden": !0,
              className:
                "pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent",
              style: { skewX: -12 },
              animate: { x: ["-150%", "450%"] },
              transition: {
                duration: 2.2,
                repeat: 1 / 0,
                repeatDelay: 3,
                delay: t,
                ease: "easeInOut",
              },
            })
          : null;
      }
      function ec() {
        let e = (e, t) =>
          (0, n.jsxs)("span", {
            className: "flex items-center gap-1.5 ".concat(
              t ? "flex-row-reverse" : "",
            ),
            children: [
              (0, n.jsx)(p.E.span, {
                className: "h-1.5 w-1.5 rounded-full bg-sv-gold",
                variants: {
                  hidden: { opacity: 0, scale: 0 },
                  show: { opacity: 1, scale: 1, transition: { delay: 0.6 } },
                },
              }),
              (0, n.jsx)(p.E.span, {
                className: "h-px w-16 bg-gradient-to-r "
                  .concat(
                    t
                      ? "from-sv-gold to-transparent"
                      : "from-transparent to-sv-gold",
                    " ",
                  )
                  .concat(e),
                variants: {
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.8, delay: 0.25, ease: g },
                  },
                },
              }),
            ],
          });
        return (0, n.jsxs)(p.E.div, {
          className: "flex items-center justify-center gap-3 text-sv-gold",
          "aria-hidden": !0,
          initial: "hidden",
          whileInView: "show",
          viewport: T,
          children: [
            e("origin-right", !1),
            (0, n.jsx)(p.E.span, {
              variants: ee,
              className: "inline-flex",
              children: (0, n.jsx)(p.E.span, {
                className: "text-xl",
                animate: { rotate: 360 },
                transition: { duration: 16, repeat: 1 / 0, ease: "linear" },
                children: "❖",
              }),
            }),
            e("origin-left", !0),
          ],
        });
      }
      function ed(e) {
        let { kicker: t, children: a } = e;
        return (0, n.jsxs)(p.E.div, {
          className: "relative mb-8 text-center md:mb-14",
          initial: "hidden",
          whileInView: "show",
          viewport: T,
          children: [
            (0, n.jsx)(p.E.span, {
              "aria-hidden": !0,
              className:
                "pointer-events-none absolute inset-x-[15%] bottom-0 top-1/4 rounded-full bg-[radial-gradient(closest-side,oklch(0.9_0.11_82/0.55),transparent)] blur-2xl",
              variants: {
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { duration: 1 } },
              },
            }),
            (0, n.jsx)(p.E.p, {
              variants: K,
              className:
                "sv-text-script-gold sv-script relative text-3xl leading-[1.3] md:text-5xl lg:text-6xl",
              children: t,
            }),
            (0, n.jsx)("h2", {
              className:
                "sv-text-royal sv-display relative mt-1 text-3xl font-semibold tracking-[0.06em] md:text-5xl lg:text-6xl",
              children: (0, n.jsx)(er, { text: a, delay: 0.25 }),
            }),
            (0, n.jsx)("div", {
              className: "relative mt-4",
              children: (0, n.jsx)(ec, {}),
            }),
          ],
        });
      }
      function ep(e) {
        let { children: t, className: a = "min-h-[70vh] md:min-h-screen" } = e,
          s =
            "absolute rounded-full bg-[radial-gradient(closest-side,oklch(0.8_0.14_80/0.3),transparent)]",
          i = B();
        return (0, n.jsxs)("section", {
          className:
            "relative flex items-center justify-center overflow-hidden px-6 py-16 md:py-28 ".concat(
              a,
            ),
          children: [
            (0, n.jsx)("div", {
              "aria-hidden": !0,
              className: "absolute inset-0 flex items-center justify-center",
              style: {
                maskImage:
                  "linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)",
              },
              children:
                i &&
                (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(p.E.div, {
                      className: "".concat(s, " -left-24 top-0 h-96 w-96"),
                      animate: {
                        x: [0, 120, 0],
                        y: [0, 60, 0],
                        scale: [1, 1.2, 1],
                      },
                      transition: {
                        duration: 16,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                      },
                    }),
                    (0, n.jsx)(p.E.div, {
                      className: "".concat(
                        s,
                        " -right-24 bottom-0 h-[28rem] w-[28rem]",
                      ),
                      animate: {
                        x: [0, -100, 0],
                        y: [0, -50, 0],
                        scale: [1.1, 0.9, 1.1],
                      },
                      transition: {
                        duration: 20,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                      },
                    }),
                  ],
                }),
            }),
            (0, n.jsx)("div", {
              className: "relative z-10 w-full",
              children: t,
            }),
          ],
        });
      }
      let eh = ["#f59e0b", "#f97316", "#facc15", "#dc2626", "#fde68a"];
      function em(e) {
        let { count: t = 14 } = e;
        return B()
          ? (0, n.jsx)("div", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0 overflow-hidden",
              children: Array.from({ length: t }, (e, t) =>
                (0, n.jsx)(
                  p.E.span,
                  {
                    className: "absolute rounded-[60%_40%_60%_40%]",
                    style: {
                      left: "".concat((41 * t + 7) % 100, "%"),
                      width: 8 + (t % 3) * 4,
                      height: 5 + (t % 3) * 3,
                      background: eh[t % eh.length],
                      boxShadow: "inset -1px -1px 2px rgba(120,40,0,0.35)",
                    },
                    initial: { top: "-4%", opacity: 0 },
                    animate: {
                      top: ["-4%", "104%"],
                      x: [0, 24, -18, 10],
                      rotate: [0, 180, 360],
                      opacity: [0, 0.9, 0.9, 0],
                    },
                    transition: {
                      duration: 11 + (t % 5) * 2.5,
                      repeat: 1 / 0,
                      delay: 1.1 * t,
                      ease: "linear",
                    },
                  },
                  t,
                ),
              ),
            })
          : null;
      }
      function ex(e) {
        let { at: t, halo: a, flame: s, blur: i, index: r = 0 } = e,
          l = (0, O.J)();
        if (!V()) return null;
        let o = a + 2 * i;
        return (0, n.jsxs)("span", {
          "aria-hidden": !0,
          className: "pointer-events-none absolute",
          style: { ...t, width: 0, height: 0 },
          children: [
            (0, n.jsx)(p.E.span, {
              className: "absolute left-0 top-0 rounded-full",
              style: {
                x: "-50%",
                y: "-68%",
                width: "".concat(o, "cqw"),
                height: "".concat(o, "cqw"),
                background:
                  "radial-gradient(circle, oklch(0.95 0.14 88 / 0.7), oklch(0.92 0.16 85 / 0.3) 35%, transparent 65%)",
              },
              animate: l
                ? {}
                : {
                    opacity: [0.5, 0.95, 0.6, 0.85, 0.5],
                    scale: [0.9, 1.12, 0.95, 1.05, 0.9],
                  },
              transition: {
                duration: 2.2 + (r % 3) * 0.4,
                repeat: 1 / 0,
                ease: "easeInOut",
                delay: 0.2 * r,
              },
            }),
            (0, n.jsx)(p.E.span, {
              className: "absolute bottom-0 left-0 origin-bottom",
              style: {
                x: "-50%",
                width: "".concat(s[0], "cqw"),
                height: "".concat(s[1], "cqw"),
                borderRadius: "50% 50% 50% 50% / 65% 65% 35% 35%",
                background:
                  "radial-gradient(ellipse at 50% 75%, #fffbe8 0%, #ffe27a 35%, #ffa62b 70%, rgba(255,120,30,0) 100%)",
                boxShadow: "0 0 "
                  .concat(0.5 * s[0], "cqw ")
                  .concat(0.15 * s[0], "cqw rgba(255, 190, 60, 0.85)"),
              },
              animate: l
                ? {}
                : {
                    scaleY: [1, 1.2, 0.9, 1.12, 1],
                    scaleX: [1, 0.88, 1.05, 0.94, 1],
                    rotate: [0, -4, 3, -2, 0],
                  },
              transition: {
                duration: 1.3 + (r % 4) * 0.25,
                repeat: 1 / 0,
                ease: "easeInOut",
                delay: 0.15 * r,
              },
            }),
          ],
        });
      }
      function eu(e) {
        let t = (0, r.useRef)(null),
          [a, s] = (0, r.useState)(1);
        return (
          (0, r.useEffect)(() => {
            var e;
            let a = t.current,
              i = null == a ? void 0 : a.parentElement;
            if (!a || !i) return;
            let n = () =>
              s(Math.min(1, i.clientWidth / Math.max(1, a.scrollWidth)));
            n();
            let r = new ResizeObserver(n);
            return (
              r.observe(i),
              null === (e = document.fonts) || void 0 === e || e.ready.then(n),
              () => r.disconnect()
            );
          }, [e]),
          [t, a]
        );
      }
      let ef = {
          swingAt: 0.7,
          swing: 2.4,
          pushAt: 2.1,
          push: 2.4,
          floodAt: 3.8,
          done: 5.1,
        },
        eg = (e) => ({
          maskImage: "url(".concat(e, ")"),
          maskSize: "100% 100%",
          WebkitMaskImage: "url(".concat(e, ")"),
          WebkitMaskSize: "100% 100%",
        });
      function ev(e) {
        let { names: t, order: a, onOpen: s } = e,
          i = (function () {
            let [e, t] = (0, r.useState)(C.landscape);
            return (
              (0, r.useEffect)(() => {
                let e = window.matchMedia("(max-aspect-ratio: 1/1)"),
                  a = () => t(e.matches ? C.portrait : C.landscape);
                return (
                  a(),
                  e.addEventListener("change", a),
                  () => e.removeEventListener("change", a)
                );
              }, []),
              e
            );
          })(),
          [l, o] = (0, r.useState)(!1),
          c = (0, r.useRef)(null);
        (0, r.useEffect)(() => () => clearTimeout(c.current), []);
        let m = (e, t) => {
          let a = "left" === e ? 1 : -1;
          return (0, n.jsx)(p.E.img, {
            src: t[e].image,
            alt: "",
            className:
              "absolute max-w-none drop-shadow-[0_0_6px_oklch(0.2_0.05_40/0.5)]",
            style: { ...t[e].box, transformOrigin: "".concat(e, " center") },
            animate: l
              ? {
                  rotateY: [0, 7 * a, 3 * a, 88 * a],
                  filter: [
                    "brightness(1)",
                    "brightness(1)",
                    "brightness(1)",
                    "brightness(0.45)",
                  ],
                }
              : { rotateY: 0, filter: "brightness(1)" },
            transition: {
              duration: ef.swing,
              delay: ef.swingAt,
              times: [0, 0.14, 0.24, 1],
              ease: ["easeOut", "easeInOut", [0.55, 0, 0.3, 1]],
            },
          });
        };
        return (0, n.jsxs)(p.E.div, {
          className:
            "fixed inset-0 z-50 overflow-hidden bg-sv-night [container-type:size]",
          exit: { opacity: 0 },
          transition: { duration: 1.1 },
          children: [
            (0, n.jsxs)(
              p.E.div,
              {
                className: "absolute",
                style: {
                  ...(function (e) {
                    let [t, a] = e.centre
                        .split(" ")
                        .map((e) => parseFloat(e) / 100),
                      s = "max(100cqw, calc(100cqh * ".concat(e.aspect, "))"),
                      i = "max(100cqh, calc(100cqw / ".concat(e.aspect, "))");
                    return {
                      width: s,
                      height: i,
                      left: "clamp(calc(100cqw - "
                        .concat(s, "), calc(50cqw - ")
                        .concat(s, " * ")
                        .concat(t, "), 0px)"),
                      top: "clamp(calc(100cqh - "
                        .concat(i, "), calc(50cqh - ")
                        .concat(i, " * ")
                        .concat(a, "), 0px)"),
                    };
                  })(i),
                  transformOrigin: i.centre,
                  perspective: 1400,
                  perspectiveOrigin: i.centre,
                },
                initial: { scale: 1.08, opacity: 0 },
                animate: l
                  ? { scale: [null, 1.05, 6], opacity: 1 }
                  : { scale: 1, opacity: 1 },
                transition: l
                  ? {
                      scale: {
                        duration: ef.pushAt + ef.push,
                        times: [0, ef.pushAt / (ef.pushAt + ef.push), 1],
                        ease: ["easeOut", [0.7, 0, 0.3, 1]],
                      },
                    }
                  : { duration: 2.6, ease: g },
                children: [
                  (0, n.jsx)("img", {
                    src: i.image,
                    alt: "Temple gate",
                    className: "absolute inset-0 h-full w-full",
                  }),
                  (0, n.jsx)("div", {
                    className: "absolute",
                    style: {
                      left: i.left.box.left,
                      top: i.left.box.top,
                      height: i.left.box.height,
                      width: "calc("
                        .concat(i.left.box.width, " + ")
                        .concat(i.right.box.width, ")"),
                      ...eg(i.opening),
                      background:
                        "radial-gradient(ellipse at 50% 60%, var(--sv-bg) 55%, var(--sv-gold) 115%)",
                    },
                  }),
                  m("left", i),
                  m("right", i),
                  (0, n.jsx)(p.E.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute mix-blend-screen",
                    style: {
                      left: "calc(".concat(i.right.box.left, " - 30%)"),
                      top: "calc(".concat(i.left.box.top, " - 10%)"),
                      width: "60%",
                      height: "calc(".concat(i.left.box.height, " + 20%)"),
                      background:
                        "radial-gradient(ellipse 30% 50% at 50% 55%, oklch(0.99 0.05 90 / 0.95), oklch(0.9 0.13 80 / 0.45) 45%, transparent 75%)",
                    },
                    initial: { opacity: 0, scaleX: 0.15 },
                    animate: l
                      ? { opacity: [0, 0.9, 1], scaleX: [0.15, 0.6, 1.6] }
                      : { opacity: 0 },
                    transition: {
                      duration: ef.swing,
                      delay: ef.swingAt + 0.35,
                      ease: "easeIn",
                    },
                  }),
                  (0, n.jsx)(p.E.div, {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute w-[3%] mix-blend-screen blur-md",
                    style: {
                      x: "-50%",
                      left: i.right.box.left,
                      top: i.left.box.top,
                      height: i.left.box.height,
                      background:
                        "linear-gradient(to bottom, transparent, oklch(0.95 0.12 85 / 0.8) 30%, oklch(0.95 0.12 85 / 0.8) 70%, transparent)",
                    },
                    animate: l
                      ? { opacity: 0 }
                      : { opacity: [0.15, 0.6, 0.15] },
                    transition: l
                      ? { duration: 0.4 }
                      : { duration: 3.2, repeat: 1 / 0, ease: "easeInOut" },
                  }),
                  (0, n.jsx)(p.E.div, {
                    "aria-hidden": !0,
                    className:
                      "absolute w-[0.5%] rounded-full bg-white blur-[2px]",
                    style: {
                      x: "-50%",
                      left: i.right.box.left,
                      top: i.left.box.top,
                      height: i.left.box.height,
                    },
                    initial: { opacity: 0, scaleY: 0 },
                    animate: l
                      ? { opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 1] }
                      : { opacity: 0, scaleY: 0 },
                    transition: {
                      duration: ef.swingAt + 0.9,
                      times: [0, 0.45, 0.8, 1],
                      ease: "easeOut",
                    },
                  }),
                ],
              },
              i.image,
            ),
            (0, n.jsx)("div", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0",
              children: Array.from({ length: 16 }).map((e, t) =>
                (0, n.jsx)(
                  p.E.span,
                  {
                    className:
                      "absolute bottom-0 h-1.5 w-1.5 rounded-full bg-sv-gold blur-[1px]",
                    style: { left: "".concat((53 * t + 7) % 100, "%") },
                    initial: { y: 0, opacity: 0 },
                    animate: {
                      y: "-95vh",
                      opacity: [0, 0.9, 0],
                      x: [0, 14, -10, 0],
                    },
                    transition: {
                      duration: 7 + (t % 5) * 1.6,
                      repeat: 1 / 0,
                      delay: 0.55 * t,
                      ease: "linear",
                    },
                  },
                  t,
                ),
              ),
            }),
            l &&
              (0, n.jsx)("div", {
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute inset-0 overflow-hidden",
                children: Array.from({ length: 28 }).map((e, t) =>
                  (0, n.jsx)(
                    p.E.span,
                    {
                      className: "absolute -top-8 rounded-[60%_40%_60%_40%]",
                      style: {
                        left: "".concat((37 * t + 11) % 100, "%"),
                        width: 10 + (t % 4) * 4,
                        height: 7 + (t % 3) * 3,
                        background: [
                          "#f59e0b",
                          "#ea580c",
                          "#facc15",
                          "#e11d48",
                        ][t % 4],
                      },
                      initial: { y: 0, rotate: 0, opacity: 0 },
                      animate: {
                        y: "112vh",
                        x: [0, (t % 2 ? 1 : -1) * (20 + (t % 5) * 8), 0],
                        rotate: (t % 2 ? 1 : -1) * (360 + 25 * t),
                        opacity: [0, 1, 1, 0.8],
                      },
                      transition: {
                        duration: 2.6 + (t % 6) * 0.35,
                        delay: ef.swingAt + 0.2 + (t % 9) * 0.12,
                        ease: "easeIn",
                      },
                    },
                    t,
                  ),
                ),
              }),
            (0, n.jsx)(p.E.div, {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0",
              style: {
                background:
                  "radial-gradient(ellipse at center, transparent 45%, oklch(0.12 0.04 40 / 0.75))",
              },
              animate: { opacity: l ? 1 : 0.55 },
              transition: { duration: 0.9 },
            }),
            (0, n.jsx)(p.E.div, {
              className: "sv-bg-page pointer-events-none absolute inset-0",
              initial: { opacity: 0 },
              animate: { opacity: l ? 1 : 0 },
              transition: {
                duration: 1.2,
                delay: l ? ef.floodAt : 0,
                ease: "easeIn",
              },
            }),
            (0, n.jsx)(d.M, {
              children:
                !l &&
                (0, n.jsxs)(p.E.div, {
                  className:
                    "pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-1.5 bg-gradient-to-t from-sv-night/75 via-sv-night/35 to-transparent px-6 pb-6 pt-16 text-center text-sv-night-fg md:pb-8 md:pt-20",
                  initial: "hidden",
                  animate: "show",
                  exit: { opacity: 0, y: 40, transition: { duration: 0.6 } },
                  transition: { staggerChildren: 0.25, delayChildren: 0.9 },
                  children: [
                    (0, n.jsx)(p.E.p, {
                      variants: es,
                      className:
                        "sv-display text-xs tracking-[0.4em] text-sv-gold [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]",
                         style: { fontSize: "1.1rem", fontWeight: 700, marginBottom: "2.25rem" },
                      children: "THE WEDDING OF",
                    }),
                    (0, n.jsxs)(p.E.p, {
                      variants: es,
                      className:
                        // "sv-text-script sv-script relative text-3xl leading-[1.3] md:text-5xl lg:text-6xl",
                        "sv-name text-5xl drop-shadow-lg [text-shadow:0_2px_12px_rgba(0,0,0,0.9)] md:text-6xl",
                       style: { marginBottom: "1rem" },
                      children: [t[a[1]].first, " & ", t[a[0]].first],
                    }),
                    (0, n.jsxs)(p.E.button, {
                      type: "button",
                      variants: ea,
                      onClick: () => {
                        l ||
                          (o(!0), (c.current = setTimeout(s, 1e3 * ef.done)));
                      },
                      className:
                        "sv-display group pointer-events-auto relative mt-3 flex items-center gap-2.5 overflow-hidden rounded-full border-2 border-sv-gold bg-sv-primary px-7 py-3 text-xs font-semibold tracking-[0.25em] text-sv-primary-fg shadow-[0_0_30px_oklch(0.8_0.14_80/0.45)] outline-none focus-visible:ring-4 focus-visible:ring-sv-gold/60 md:px-9 md:text-sm",
                      whileHover: { scale: 1.06 },
                      whileTap: { scale: 0.96 },
                      children: [
                        (0, n.jsx)(p.E.span, {
                          "aria-hidden": !0,
                          className:
                            "pointer-events-none absolute inset-0 rounded-full border-2 border-sv-gold",
                          animate: { scale: [1, 1.35], opacity: [0.8, 0] },
                          transition: {
                            duration: 2,
                            repeat: 1 / 0,
                            ease: "easeOut",
                          },
                        }),
                        (0, n.jsx)(eo, { delay: 1, always: !0 }),
                        (0, n.jsx)(h.Z, {
                          className:
                            "relative h-4 w-4 text-sv-gold md:h-5 md:w-5",
                          "aria-hidden": !0,
                        }),
                        (0, n.jsx)("span", {
                          className: "relative",
                          children: "OPEN INVITATION",
                        }),
                      ],
                    }),
                  ],
                }),
            }),
          ],
        });
      }
      var eb = a(68430),
        ey = a(17166),
        ew = a(98791);
      function ej(e) {
        let { text: t, delay: a } = e;
        return (0, n.jsx)(p.E.span, {
          "aria-hidden": !0,
          className:
            "sv-names inline-block px-[0.18em] py-[0.08em] font-bold leading-[1.35] text-[oklch(0.38_0.15_24)]",
          initial: {
            clipPath: "inset(-30% 100% -30% -10%)",
            opacity: 0,
            ...U(6),
          },
          animate: { clipPath: "inset(-30% -10% -30% -10%)", opacity: 1, ...Q },
          transition: { duration: 1.8, delay: a, ease: "easeInOut" },
          children: t,
        });
      }
      function eN(e) {
        let { flames: t, className: a } = e,
          s = (0, O.J)();
        return V()
          ? (0, n.jsx)("div", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0 ".concat(a),
              children: t.map((e, t) =>
                (0, n.jsx)(
                  p.E.span,
                  {
                    className:
                      "absolute h-[11.5cqw] w-[11.5cqw] rounded-full md:h-[6.6cqw] md:w-[6.6cqw]",
                    style: {
                      ...e,
                      x: "-50%",
                      y: "-50%",
                      background:
                        "radial-gradient(circle, oklch(0.96 0.13 88 / 0.85), oklch(0.93 0.15 85 / 0.35) 35%, transparent 65%)",
                    },
                    animate: s
                      ? {}
                      : {
                          opacity: [0.55, 1, 0.65, 0.9, 0.55],
                          scale: [0.9, 1.15, 0.95, 1.08, 0.9],
                        },
                    transition: {
                      duration: 1.8 + (t % 3) * 0.4,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                      delay: 0.3 * t,
                    },
                  },
                  t,
                ),
              ),
            })
          : null;
      }
      let ek = Array.from({ length: 18 }, (e, t) => ({
        left: t % 2 ? 4 + ((13 * t) % 26) : 70 + ((11 * t) % 26),
        size: 0.35 + (t % 4) * 0.15,
        duration: 7 + (t % 5) * 1.6,
        delay: 0.7 * t,
        drift: (t % 3) - 1,
      }));
      function eE(e) {
        let { first: t, second: a } = e,
          { desktop: s, mobile: i } = k,
          r = V(),
          l = (0, O.J)() || !r,
          o = !l && !Z,
          c = X(),
          d = (0, eb.H)(c, [0, 600], ["0%", "-60%"]),
          h = (0, eb.H)(c, [150, 560], [1, 0]),
          [m, x] = eu("".concat(t, "&").concat(a)),
          u = {
            "--names-x-m": "".concat(i.names.x, "%"),
            "--names-y-m": "".concat(i.names.y, "%"),
            "--names-w-m": "".concat(i.names.width, "cqw"),
            "--names-x-d": "".concat(s.names.x, "%"),
            "--names-y-d": "".concat(s.names.y, "%"),
            "--names-w-d": "".concat(s.names.width, "cqw"),
          };
        return (0, n.jsxs)(p.E.div, {
          className:
            "sv-cq relative aspect-[1024/1536] w-full overflow-hidden md:aspect-[1672/941]",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1.6, ease: g },
          children: [
            (0, n.jsx)(p.E.div, {
              className: "absolute inset-0",
              initial: { scale: 1.14 },
              animate: { scale: 1 },
              transition: { duration: 3.2, ease: g },
              children: (0, n.jsxs)(p.E.div, {
                className: "absolute inset-0 will-change-transform",
                animate: o ? { scale: [1, 1.035, 1] } : {},
                transition: {
                  duration: 22,
                  repeat: 1 / 0,
                  ease: "easeInOut",
                  delay: 3.2,
                },
                children: [
                  (0, n.jsxs)("picture", {
                    children: [
                      (0, n.jsx)("source", {
                        media: "(min-width: 768px)",
                        srcSet: s.image,
                        width: s.width,
                        height: s.height,
                      }),
                      (0, n.jsx)("img", {
                        src: i.image,
                        alt: k.alt,
                        width: i.width,
                        height: i.height,
                        fetchPriority: "high",
                        className:
                          "absolute inset-0 h-full w-full [-webkit-mask-image:linear-gradient(to_bottom,black_88%,transparent)] [mask-image:linear-gradient(to_bottom,black_88%,transparent)]",
                      }),
                    ],
                  }),
                  (0, n.jsx)("div", {
                    style: {
                      "--bx-m": "".concat(i.blessing.x, "%"),
                      "--by-m": "".concat(i.blessing.y, "%"),
                      "--bs-m": "".concat(i.blessing.size, "cqw"),
                      "--bx-d": "".concat(s.blessing.x, "%"),
                      "--by-d": "".concat(s.blessing.y, "%"),
                      "--bs-d": "".concat(s.blessing.size, "cqw"),
                    },
                    className:
                      "absolute left-[var(--bx-m)] top-[var(--by-m)] -translate-x-1/2 -translate-y-1/2 md:left-[var(--bx-d)] md:top-[var(--by-d)]",
                    children: (0, n.jsx)(p.E.p, {
                      lang: "mr",
                      className:
                        "sv-devanagari m-0 whitespace-nowrap text-[length:var(--bs-m)] leading-none tracking-[0.02em] text-[oklch(0.42_0.14_28)] [text-shadow:0_0.04em_0_oklch(0.99_0.03_85/0.9),0_0_0.35em_oklch(0.99_0.05_85/0.85)] md:text-[length:var(--bs-d)]",
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { duration: 1.2, delay: 0.8, ease: g },
                      children: k.blessing,
                    }),
                  }),
                ],
              }),
            }),
            o &&
              (0, n.jsx)("div", {
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute inset-x-[20%] top-0 h-[70%] mix-blend-soft-light",
                style: {
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black, transparent)",
                },
                children: [-18, -6, 7, 19].map((e, t) =>
                  (0, n.jsx)(
                    p.E.span,
                    {
                      className:
                        "absolute left-1/2 top-[-10%] h-[120%] w-[9%] origin-top bg-gradient-to-b from-white/80 via-white/30 to-transparent blur-md",
                      style: { rotate: e },
                      animate: {
                        opacity: [0.15, 0.7, 0.15],
                        rotate: [e, e + 3, e],
                      },
                      transition: {
                        duration: 7 + 1.3 * t,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                        delay: 1.1 * t,
                      },
                    },
                    e,
                  ),
                ),
              }),
            (0, n.jsx)(eN, { flames: i.flames, className: "md:hidden" }),
            (0, n.jsx)(eN, { flames: s.flames, className: "hidden md:block" }),
            o &&
              ek.map((e, t) =>
                (0, n.jsx)(
                  p.E.span,
                  {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute bottom-[8%] rounded-full bg-[#ffe7a3]",
                    style: {
                      left: "".concat(e.left, "%"),
                      width: "".concat(e.size, "cqw"),
                      height: "".concat(e.size, "cqw"),
                      boxShadow: "0 0 0.8cqw 0.2cqw rgba(255, 196, 80, 0.8)",
                    },
                    animate: {
                      y: ["0cqh", "-55cqh"],
                      x: [
                        "0cqw",
                        "".concat(3 * e.drift, "cqw"),
                        "".concat(-(2 * e.drift), "cqw"),
                      ],
                      opacity: [0, 1, 0.8, 0],
                      scale: [0.6, 1, 0.4],
                    },
                    transition: {
                      duration: e.duration,
                      repeat: 1 / 0,
                      delay: e.delay,
                      ease: "easeOut",
                    },
                  },
                  t,
                ),
              ),
            (0, n.jsx)("div", {
              style: u,
              className:
                "absolute left-[var(--names-x-m)] top-[var(--names-y-m)] flex w-[var(--names-w-m)] -translate-x-1/2 -translate-y-1/2 justify-center md:left-[var(--names-x-d)] md:top-[var(--names-y-d)] md:w-[var(--names-w-d)]",
              children: (0, n.jsxs)(p.E.div, {
                style: Z ? void 0 : { y: d, opacity: h },
                className: "relative flex w-full justify-center",
                children: [
                  (0, n.jsx)(p.E.span, {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute inset-x-[-10%] inset-y-[-40%] rounded-full bg-[radial-gradient(closest-side,oklch(0.98_0.06_85/0.8),transparent)]",
                    initial: { opacity: 0, scale: 0.6 },
                    animate: l
                      ? { opacity: 0.8, scale: 1 }
                      : { opacity: [0, 0.9, 0.6, 0.9], scale: 1 },
                    transition: {
                      opacity: {
                        duration: 6,
                        delay: 1.2,
                        repeat: 1 / 0,
                        repeatType: "mirror",
                      },
                      scale: { duration: 2, delay: 1.2, ease: g },
                    },
                  }),
                  (0, n.jsx)("h2", {
                    "aria-label": "".concat(t," & ").concat(a),
                    className:
                      "relative flex w-full min-w-0 justify-center whitespace-nowrap text-[10.5cqw] md:text-[4.8cqw]",
                    children: (0, n.jsxs)("span", {
                      ref: m,
                      className:
                        "inline-flex origin-center items-center [filter:drop-shadow(0_0.02em_0.04em_oklch(0.98_0.04_85/0.9))_drop-shadow(0_0.04em_0.1em_oklch(0.3_0.1_30/0.18))]",
                      style: { transform: "scale(".concat(x, ")") },
                      children: [
                        (0, n.jsx)(ej, { text: a, delay: 1.4 }),
                        (0, n.jsxs)(p.E.span, {
                          "aria-hidden": !0,
                          className:
                            "sv-serif mx-[0.2em] flex items-center gap-[0.35em] text-[0.45em] text-sv-gold-deep",
                          initial: { opacity: 0, scale: 0.3 },
                          animate: { opacity: 1, scale: 1 },
                          transition: {
                            type: "spring",
                            stiffness: 110,
                            damping: 12,
                            delay: 2.8,
                          },
                          children: "&",
                        //   children: [
                        //     (0, n.jsx)("span", {
                        //       className:
                        //         "h-[1.4em] w-px bg-gradient-to-b from-transparent via-sv-gold-deep to-transparent",
                        //     }),
                        //     "&",
                        //     (0, n.jsx)("span", {
                        //       className:
                        //         "h-[1.4em] w-px bg-gradient-to-b from-transparent via-sv-gold-deep to-transparent",
                        //     }),
                        //   ],
                        }),
                        (0, n.jsx)(ej, { text: t, delay: 2.6 }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      }
      let e_ = {
        date: {
          inset: "20%",
          className: "sv-display font-bold uppercase text-sv-primary",
          style: {
            letterSpacing: "0.08em",
            textShadow:
              "0 1px 0 oklch(0.98 0.03 90), 0 0.06em 0.12em oklch(0.4 0.12 30 / 0.25)",
          },
        },
        place: {
          inset: "25%",
          className: "sv-display font-medium uppercase text-sv-primary",
          style: {
            letterSpacing: "0.08em",
            textShadow: "0 1px 0 oklch(0.98 0.03 90)",
          },
        },
      };
      function eC(e) {
        let { kind: t, y: a, size: s, delay: i, children: r, text: l } = e,
          [o, c] = eu(l),
          d = e_[t];
        return (0, n.jsx)(p.E.div, {
          className: "absolute flex justify-center",
          style: {
            left: d.inset,
            right: d.inset,
            top: "".concat(a, "%"),
            y: "-50%",
          },
          variants: {
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { duration: 0.9, delay: i, ease: g },
            },
          },
          children: (0, n.jsx)("p", {
            ref: o,
            className: "m-0 whitespace-nowrap px-[0.15em] text-center ".concat(
              d.className,
            ),
            style: {
              ...d.style,
              fontSize: "".concat(s, "cqw"),
              lineHeight: 1.25,
              transform: "scale(".concat(c, ")"),
            },
            children: r,
          }),
        });
      }
      function eI(e) {
        let { dateLabel: t, placeLabel: a } = e,
          s = V(),
          i = (0, O.J)() || !s,
          r = "".concat(E.sideWidth, "%"),
          l = (e) => ({
            hidden: { opacity: 0, x: "".concat(45 * e, "%"), rotate: 10 * e },
            show: {
              opacity: 1,
              x: "0%",
              rotate: 0,
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 11,
                delay: 0.7,
              },
            },
          }),
          o = a ? E.date.y : (E.date.y + E.place.y) / 2;
        return (0, n.jsx)(p.E.div, {
          className: "mt-3 w-full max-w-5xl",
          variants: {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.4 } },
          },
          children: (0, n.jsxs)(p.E.div, {
            className: "sv-cq relative w-full",
            style: { aspectRatio: "".concat(E.width, " / ").concat(E.height) },
            children: [
              (0, n.jsx)(p.E.img, {
                src: E.plaque,
                alt: "",
                "aria-hidden": !0,
                draggable: !1,
                className: "absolute inset-y-0 h-full",
                style: {
                  left: r,
                  right: r,
                  width: "calc(100% - 2 * ".concat(r, ")"),
                },
                variants: {
                  hidden: { clipPath: "inset(0% 50% 0% 50%)", opacity: 0 },
                  show: {
                    clipPath: "inset(0% 0% 0% 0%)",
                    opacity: 1,
                    transition: { duration: 1.2, ease: g },
                  },
                },
              }),
              !i &&
                !Z &&
                (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute bottom-[33%] left-[18.5%] right-[18.5%] top-[34%] overflow-hidden rounded-[3cqw]",
                  children: (0, n.jsx)(p.E.span, {
                    className:
                      "absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent mix-blend-soft-light",
                    style: { skewX: -12 },
                    animate: { x: ["-120%", "520%"] },
                    transition: {
                      duration: 2.6,
                      repeat: 1 / 0,
                      repeatDelay: 3.5,
                      ease: "easeInOut",
                      delay: 2.4,
                    },
                  }),
                }),
              (0, n.jsx)(p.E.img, {
                src: E.left,
                alt: "",
                "aria-hidden": !0,
                draggable: !1,
                className: "absolute inset-y-0 left-0 h-full",
                style: { width: r, originX: 1, originY: 0.5 },
                variants: l(-1),
              }),
              (0, n.jsx)(p.E.img, {
                src: E.right,
                alt: "",
                "aria-hidden": !0,
                draggable: !1,
                className: "absolute inset-y-0 right-0 h-full",
                style: { width: r, originX: 0, originY: 0.5 },
                variants: l(1),
              }),
              !i &&
                E.flames.map((e, t) =>
                  (0, n.jsx)(
                    p.E.span,
                    {
                      "aria-hidden": !0,
                      className:
                        "pointer-events-none absolute h-[4.2cqw] w-[4.2cqw] rounded-full",
                      style: {
                        ...e,
                        x: "-50%",
                        y: "-50%",
                        background:
                          "radial-gradient(circle, oklch(0.97 0.12 90 / 0.95), oklch(0.95 0.15 90 / 0.4) 35%, transparent 65%)",
                      },
                      initial: { opacity: 0 },
                      animate: {
                        opacity: [0.5, 1, 0.6, 0.95, 0.5],
                        scale: [0.9, 1.2, 0.95, 1.1, 0.9],
                      },
                      transition: {
                        duration: 1.6 + (t % 3) * 0.3,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                        delay: 1.6 + 0.2 * t,
                      },
                    },
                    t,
                  ),
                ),
              t &&
                (0, n.jsx)(eC, {
                  kind: "date",
                  y: o,
                  size: 3,
                  delay: 1.1,
                  text: t,
                  children: t,
                }),
              a &&
                (0, n.jsx)(eC, {
                  kind: "place",
                  y: t ? E.place.y : o,
                  size: 2.3,
                  delay: 1.9,
                  text: a,
                  children: a,
                }),
            ],
          }),
        });
      }
      function eS(e) {
        let {
            sectionRef: t,
            first: a,
            second: s,
            dateLabel: i,
            placeLabel: r,
          } = e,
          l = X(),
          o = (0, eb.H)(l, (e) => {
            var a;
            return (
              -60 *
              Math.min(
                1,
                e /
                  ((null === (a = t.current) || void 0 === a
                    ? void 0
                    : a.offsetHeight) || 1),
              )
            );
          }),
          c = Z ? void 0 : { y: o };
        return (0, n.jsxs)("section", {
          ref: t,
          className: "relative flex flex-col items-center overflow-hidden",
          children: [
            (0, n.jsxs)(R, {
              target: t,
              children: [
                (0, n.jsx)(p.E.div, {
                  style: c,
                  className: "relative w-full",
                  children: (0, n.jsx)(eE, { first: a, second: s }),
                }),
                (0, n.jsxs)(p.E.div, {
                  style: c,
                  className:
                    "relative z-20 flex w-full flex-col items-center px-6 pb-10 pt-8",
                  initial: "hidden",
                  whileInView: "show",
                  viewport: T,
                  transition: { staggerChildren: 0.2 },
                  children: [
                    (0, n.jsx)(p.E.div, {
                      variants: es,
                      children: (0, n.jsx)(ec, {}),
                    }),
                    (i || r) && (0, n.jsx)(eI, { dateLabel: i, placeLabel: r }),
                    (0, n.jsx)(p.E.div, {
                      variants: es,
                      className: "mt-5 text-sv-primary",
                      "aria-hidden": !0,
                      children: (0, n.jsx)(p.E.div, {
                        animate: { y: [0, 8, 0] },
                        transition: {
                          duration: 1.8,
                          repeat: 1 / 0,
                          ease: "easeInOut",
                        },
                        children: (0, n.jsx)(ey.Z, { className: "h-6 w-6" }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, n.jsx)(ew.Z, {}),
          ],
        });
      }
      let eq = [
          { label: "Days", left: "26.1%" },
          { label: "Hours", left: "42.45%" },
          { label: "Minutes", left: "58.3%" },
          { label: "Seconds", left: "74.2%" },
        ],
        eM = [
          { left: "2.3%", top: "51.6%" },
          { left: "3.4%", top: "51.6%" },
          { left: "4.85%", top: "52.2%" },
          { left: "6.35%", top: "51%" },
          { left: "7.6%", top: "51%" },
          { left: "92.6%", top: "51.8%" },
          { left: "93.8%", top: "51.8%" },
          { left: "95.3%", top: "52.2%" },
          { left: "96.8%", top: "51.8%" },
          { left: "98%", top: "51.8%" },
        ];
      function eF(e) {
        let { target: t } = e,
          a = (function (e) {
            let [t, a] = (0, r.useState)(null);
            if (
              ((0, r.useEffect)(() => {
                a(Date.now());
                let e = setInterval(() => a(Date.now()), 1e3);
                return () => clearInterval(e);
              }, []),
              null === t)
            )
              return null;
            let s = Math.max(0, e - t);
            return [
              s / 864e5,
              (s / 36e5) % 24,
              (s / 6e4) % 60,
              (s / 1e3) % 60,
            ].map(Math.floor);
          })(t),
          s = (0, O.J)(),
          i = B(),
          l = null !== a && a.every((e) => 0 === e);
        return (0, n.jsxs)("div", {
          role: "timer",
          "aria-label":
            null === a
              ? "Wedding countdown"
              : l
                ? "The wedding day is here"
                : ""
                    .concat(a[0], " days, ")
                    .concat(a[1], " hours and ")
                    .concat(a[2], " minutes until the wedding"),
          className:
            "relative ml-[calc(50%-75vw)] w-[150vw] select-none sm:mx-auto sm:w-full",
          children: [
            (0, n.jsxs)(p.E.div, {
              className: "sv-cq relative aspect-[2003/785] w-full",
              initial: {
                opacity: 0,
                transform: "translate3d(0px, 35px, 0px) scale(0.98)",
              },
              whileInView: {
                opacity: 1,
                transform: "translate3d(0px, 0px, 0px) scale(1)",
                transitionEnd: Y,
              },
              viewport: T,
              transition: { duration: 1, ease: g },
              children: [
                i &&
                  Array.from({ length: 10 }).map((e, t) =>
                    (0, n.jsx)(
                      p.E.span,
                      {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute rounded-[60%_40%_60%_40%]",
                        style: {
                          left: "".concat((19 * t + 6) % 94, "%"),
                          top: "-6%",
                          width: "1.4cqw",
                          height: "1cqw",
                          background: [
                            "#f59e0b",
                            "#fb923c",
                            "#facc15",
                            "#e11d48",
                          ][t % 4],
                          boxShadow: "0 0 4px rgba(245, 158, 11, 0.5)",
                        },
                        animate: {
                          y: ["0cqw", "44cqw"],
                          x: [0, (t % 2 ? 1 : -1) * 24, 0],
                          rotate: [0, (t % 2 ? 1 : -1) * 360],
                          opacity: [0, 0.9, 0.9, 0],
                        },
                        transition: {
                          duration: 9 + (t % 3) * 2.5,
                          repeat: 1 / 0,
                          delay: 1.1 * t,
                          ease: "linear",
                        },
                      },
                      t,
                    ),
                  ),
                (0, n.jsx)("img", {
                  src: f("countdown/banner.webp"),
                  alt: "",
                  loading: "lazy",
                  className:
                    "pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(45,10,10,0.12)]",
                }),
                i &&
                  (0, n.jsx)("div", {
                    className:
                      "pointer-events-none absolute left-[33.5%] top-[11%] h-[16%] w-[33%] overflow-hidden rounded-[2cqw] opacity-70 mix-blend-screen",
                    children: (0, n.jsx)(p.E.div, {
                      className:
                        "h-full w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent",
                      style: { skewX: -25 },
                      animate: { x: ["-160%", "360%"] },
                      transition: {
                        duration: 3.6,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                        repeatDelay: 2.5,
                      },
                    }),
                  }),
                eM.map((e, t) =>
                  (0, n.jsx)(
                    ex,
                    {
                      at: e,
                      halo: 3.2,
                      flame: [0.62, 1.5],
                      blur: 0.4,
                      index: t,
                    },
                    t,
                  ),
                ),
                eq.map((e, t) =>
                  (0, n.jsxs)(
                    "div",
                    {
                      className: "absolute -translate-x-1/2 -translate-y-1/2",
                      style: {
                        left: e.left,
                        top: "56.5%",
                        width: "8.6%",
                        height: "12%",
                      },
                      children: [
                        (0, n.jsx)("div", {
                          "aria-hidden": !0,
                          className: "absolute inset-0 rounded-[1.2cqw]",
                          style: {
                            background:
                              "radial-gradient(ellipse at 50% 40%, #8f0f14 0%, #6d070c 60%, #5a0509 100%)",
                            boxShadow:
                              "inset 0 0 0 0.12cqw rgba(232, 185, 95, 0.75), inset 0 0 1.2cqw rgba(0, 0, 0, 0.45), 0 0 0.8cqw rgba(90, 5, 9, 0.6)",
                          },
                        }),
                        3 === t &&
                          !s &&
                          !l &&
                          (0, n.jsx)(
                            p.E.span,
                            {
                              "aria-hidden": !0,
                              className:
                                "pointer-events-none absolute -inset-[0.6cqw] rounded-[1.6cqw]",
                              initial: { opacity: 0.7, scale: 0.92 },
                              animate: { opacity: 0, scale: 1.12 },
                              transition: { duration: 0.9, ease: "easeOut" },
                              style: {
                                boxShadow:
                                  "0 0 1.4cqw 0.3cqw rgba(255, 205, 90, 0.75)",
                              },
                            },
                            null == a ? void 0 : a[3],
                          ),
                        (0, n.jsx)("div", {
                          className:
                            "relative flex h-full w-full items-center justify-center overflow-hidden [perspective:400px]",
                          children:
                            null !== a &&
                            (0, n.jsx)(d.M, {
                              mode: "popLayout",
                              initial: !1,
                              children: (0, n.jsx)(
                                p.E.span,
                                {
                                  "aria-hidden": !0,
                                  initial: s
                                    ? { opacity: 0 }
                                    : { rotateX: -90, y: "-35%", opacity: 0 },
                                  animate: { rotateX: 0, y: 0, opacity: 1 },
                                  exit: s
                                    ? { opacity: 0 }
                                    : { rotateX: 90, y: "35%", opacity: 0 },
                                  transition: { duration: 0.5, ease: g },
                                  className:
                                    "sv-serif inline-block text-[5cqw] font-bold leading-none tabular-nums",
                                  style: {
                                    backgroundImage:
                                      "linear-gradient(180deg, #fffaf0 15%, #ffe39a 55%, #e9b44c 100%)",
                                    WebkitBackgroundClip: "text",
                                    backgroundClip: "text",
                                    color: "transparent",
                                    filter:
                                      "drop-shadow(0 0.15cqw 0.2cqw rgba(30, 0, 0, 0.9))",
                                  },
                                  children: String(a[t]).padStart(2, "0"),
                                },
                                a[t],
                              ),
                            }),
                        }),
                        (0, n.jsx)("span", {
                          className: "sr-only",
                          children: e.label,
                        }),
                      ],
                    },
                    e.label,
                  ),
                ),
                i &&
                  eq.map((e, t) =>
                    (0, n.jsx)(
                      p.E.span,
                      {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute text-[1.6cqw] leading-none text-[#fff3c4]",
                        style: {
                          x: "-50%",
                          y: "-50%",
                          left: e.left,
                          top: "30.5%",
                          textShadow: "0 0 0.8cqw rgba(255, 210, 90, 0.95)",
                        },
                        animate: {
                          opacity: [0, 1, 0],
                          scale: [0.4, 1.1, 0.4],
                          rotate: [0, 90, 180],
                        },
                        transition: {
                          duration: 2.4,
                          repeat: 1 / 0,
                          ease: "easeInOut",
                          delay: 0.6 * t,
                          repeatDelay: 1.2,
                        },
                        children: "✦",
                      },
                      "spark-".concat(e.label),
                    ),
                  ),
              ],
            }),
            (0, n.jsx)(d.M, {
              children:
                l &&
                (0, n.jsx)(p.E.p, {
                  className:
                    "sv-display mt-2 text-center text-xl tracking-[0.2em] text-sv-primary sm:text-2xl",
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, ease: g },
                  children: "The auspicious wedding day is here",
                }),
            }),
          ],
        });
      }
      function eW(e) {
        let { target: t } = e;
        return (0, n.jsx)(ep, {
          className: "md:min-h-[75vh]",
          children: (0, n.jsx)("div", {
            className: "flex w-full flex-col items-center",
            children: (0, n.jsx)(G, {
              className: "w-full max-w-5xl sm:px-4 lg:max-w-6xl",
              children: (0, n.jsx)(eF, { target: t }),
            }),
          }),
        });
      }
      var eD = a(45008),
        eO = a(81906),
        ez = a(27325),
        eZ = a(61496);
      function eT() {
        let e = (0, eD._)([
          "radial-gradient(circle at ",
          " ",
          ", rgba(255, 244, 205, 0.55), transparent 45%)",
        ]);
        return (
          (eT = function () {
            return e;
          }),
          e
        );
      }
      function eA(e) {
        let { role: t, name: a, parents: s, painted: i, photo: l, x: c } = e,
          d = (0, O.J)(),
          h = V(),
          m = d || !h || Z,
          x = Math.sign(c),
          u = (0, eO.c)(0),
          f = (0, eO.c)(0),
          v = { stiffness: 120, damping: 14, mass: 0.6 },
          b = (0, o.q)((0, eb.H)(u, [-0.5, 0.5], [-9, 9]), v),
          y = (0, o.q)((0, eb.H)(f, [-0.5, 0.5], [7, -7]), v),
          w = (0, eb.H)(u, [-0.5, 0.5], ["15%", "85%"]),
          j = (0, eb.H)(f, [-0.5, 0.5], ["10%", "90%"]),
          N = (0, ez.Y)(eT(), w, j),
          [k, E] = (0, r.useState)(!1),
          C = {
            maskImage: "url(".concat(_.frame, ")"),
            WebkitMaskImage: "url(".concat(_.frame, ")"),
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          };
        return (0, n.jsxs)("div", {
          className: "min-w-0 text-center [perspective:1400px]",
          children: [
            (0, n.jsx)(p.E.div, {
              className: "mx-auto w-full max-w-sm lg:max-w-lg",
              style: {
                transformOrigin: x < 0 ? "left center" : "right center",
              },
              initial: {
                opacity: 0,
                transform: "translate3d("
                  .concat(c, "px, 0px, 0px) rotateY(")
                  .concat(-55 * x, "deg) scale(0.85)"),
              },
              whileInView: {
                opacity: 1,
                transform: "translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)",
                transitionEnd: Y,
              },
              viewport: T,
              transition: { duration: 1, ease: g, delay: x > 0 ? 0.12 : 0 },
              children: (0, n.jsx)(p.E.div, {
                className: "will-change-transform",
                animate: m ? {} : { y: [0, -14, 0] },
                transition: {
                  duration: 6,
                  repeat: 1 / 0,
                  ease: "easeInOut",
                  delay: x > 0 ? 1.5 : 0,
                },
                children: (0, n.jsxs)(p.E.div, {
                  className: "sv-cq relative",
                  style: {
                    aspectRatio: "".concat(_.width, " / ").concat(_.height),
                    rotateX: y,
                    rotateY: b,
                  },
                  onPointerEnter: (e) => "mouse" === e.pointerType && E(!0),
                  onPointerMove: (e) => {
                    if ("mouse" !== e.pointerType || d) return;
                    let t = e.currentTarget.getBoundingClientRect();
                    (u.set((e.clientX - t.left) / t.width - 0.5),
                      f.set((e.clientY - t.top) / t.height - 0.5));
                  },
                  onPointerLeave: () => {
                    (u.set(0), f.set(0), E(!1));
                  },
                  whileHover: { scale: 1.03 },
                  transition: { type: "spring", stiffness: 200, damping: 18 },
                  children: [
                    (0, n.jsx)(p.E.div, {
                      "aria-hidden": !0,
                      className:
                        "pointer-events-none absolute -inset-[4%] -z-10 rounded-full bg-[radial-gradient(closest-side,oklch(0.8_0.14_80/0.5),transparent)]",
                      animate: m
                        ? {}
                        : {
                            opacity: [0.35, 0.75, 0.35],
                            scale: [0.92, 1.05, 0.92],
                          },
                      transition: {
                        duration: 5,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                        delay: x > 0 ? 1 : 0,
                      },
                    }),
                    !m &&
                      Array.from({ length: 6 }).map((e, t) =>
                        (0, n.jsx)(
                          p.E.span,
                          {
                            "aria-hidden": !0,
                            className:
                              "pointer-events-none absolute -z-10 rounded-[60%_40%_60%_40%]",
                            style: {
                              left: "".concat([-6, 4, 96, 104, 20, 80][t], "%"),
                              top: "-4%",
                              width: "2.4cqw",
                              height: "1.7cqw",
                              background: [
                                "#f59e0b",
                                "#fb923c",
                                "#facc15",
                                "#e11d48",
                              ][t % 4],
                            },
                            animate: {
                              y: ["0cqw", "140cqw"],
                              x: [0, (t % 2 ? 1 : -1) * 18, 0],
                              rotate: [0, (t % 2 ? 1 : -1) * 320],
                              opacity: [0, 0.85, 0.85, 0],
                            },
                            transition: {
                              duration: 9 + (t % 3) * 2,
                              repeat: 1 / 0,
                              delay: 1.4 * t,
                              ease: "linear",
                            },
                          },
                          t,
                        ),
                      ),
                    (0, n.jsxs)("div", {
                      className: "absolute overflow-hidden bg-[#f1dcb4]",
                      style: { ..._.window, clipPath: _.arch },
                      children: [
                        (0, n.jsx)("img", {
                          src: l || i,
                          alt: "".concat(t, ", ").concat(a),
                          loading: "lazy",
                          className: "h-full w-full object-cover ".concat(
                            l ? "object-[center_25%]" : "",
                          ),
                        }),
                        (0, n.jsx)("span", {
                          "aria-hidden": !0,
                          className:
                            "pointer-events-none absolute inset-0 shadow-[inset_0_0_2.5cqw_0.6cqw_rgba(80,40,5,0.45)]",
                        }),
                      ],
                    }),
                    (0, n.jsx)("img", {
                      src: _.frame,
                      alt: "",
                      width: _.width,
                      height: _.height,
                      loading: "lazy",
                      className:
                        "pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_30px_rgba(60,20,5,0.25)]",
                    }),
                    !m &&
                      (0, n.jsx)("div", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light",
                        style: C,
                        children: (0, n.jsx)(p.E.div, {
                          className:
                            "h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent",
                          style: { skewX: -20 },
                          animate: { x: ["-160%", "420%"] },
                          transition: {
                            duration: 2.6,
                            repeat: 1 / 0,
                            repeatDelay: 4,
                            ease: "easeInOut",
                            delay: x > 0 ? 3.2 : 1.2,
                          },
                        }),
                      }),
                    !Z &&
                      (0, n.jsx)(p.E.div, {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-0 mix-blend-soft-light",
                        style: { ...C, background: N },
                        animate: { opacity: k ? 1 : 0 },
                        transition: { duration: 0.4 },
                      }),
                    _.flames.map((e, t) =>
                      (0, n.jsx)(
                        ex,
                        { at: e, halo: 7, flame: [1.25, 3], blur: 1, index: t },
                        t,
                      ),
                    ),
                  ],
                }),
              }),
            }),
            (0, n.jsxs)(G, {
              delay: 0.25,
              children: [
                (0, n.jsx)("p", {
                  className:
                    "sv-script mt-6 text-2xl text-sv-gold-deep md:mt-8 md:text-4xl lg:text-5xl",
                  children: t,
                }),
                (0, n.jsx)("h3", {
                  className:
                    "sv-display break-words text-xl text-sv-primary md:text-4xl lg:text-5xl",
                  children: (0, n.jsx)(en, { text: a, delay: 0.35 }),
                }),
                (0, n.jsx)(p.E.span, {
                  "aria-hidden": !0,
                  className:
                    "mx-auto mt-3 block h-px w-24 origin-center bg-gradient-to-r from-transparent via-sv-gold to-transparent md:w-40",
                  initial: { scaleX: 0 },
                  whileInView: { scaleX: 1 },
                  viewport: T,
                  transition: { duration: 0.9, ease: g, delay: 0.5 },
                }),
                s &&
                  (0, n.jsx)("p", {
                    className:
                      "mt-3 text-sm italic leading-snug text-sv-muted md:text-base lg:text-xl",
                    children: s,
                  }),
              ],
            }),
          ],
        });
      }
      let eP = { bride: "The Bride", groom: "The Groom" };
      function eH(e) {
        let { content: t, names: a } = e,
          s = (0, O.J)();
        return (0, n.jsxs)("section", {
          className: "mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-28",
          children: [
            (0, n.jsx)(ed, {
              kicker: "With the blessings of our elders",
              children: "Meet the Couple",
            }),
            (0, n.jsxs)("div", {
              className:
                "relative grid grid-cols-2 items-start gap-5 md:gap-16",
              children: [
                (0, n.jsx)(p.E.div, {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute left-1/2 top-[30%] z-10 hidden md:block",
                  style: { x: "-50%" },
                  initial: { opacity: 0, scale: 0 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: T,
                  transition: { duration: 0.8, ease: g, delay: 0.8 },
                  children: (0, n.jsx)(p.E.div, {
                    className:
                      "sv-shadow-royal flex h-14 w-14 items-center justify-center rounded-full border-2 border-sv-gold bg-sv-primary text-sv-gold lg:h-16 lg:w-16",
                    animate: s ? {} : { scale: [1, 1.14, 1, 1.1, 1] },
                    transition: {
                      duration: 1.6,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                      repeatDelay: 0.6,
                    },
                    children: (0, n.jsx)(eZ.Z, {
                      className: "h-6 w-6 fill-current lg:h-7 lg:w-7",
                    }),
                  }),
                }),
                w(t).map((e, s) => {
                  let i = (null == t ? void 0 : t[e]) || {};
                  return (0, n.jsx)(
                    eA,
                    {
                      role: eP[e],
                      name: a[e].full,
                      parents: (0, u.SP)(i, e),
                      painted: _[e],
                      photo: y(i.photo) ? i.photo : "",
                      x: 0 === s ? -80 : 80,
                    },
                    e,
                  );
                }),
              ],
            }),
          ],
        });
      }
      let eX = { left: "21.7%", top: "13.8%", width: "56.7%", height: "55.5%" },
        eV = { left: "15%", right: "15%", top: "73.4%", height: "12.4%" },
        eB = [
          { left: "4.85%", top: "42.1%" },
          { left: "14.9%", top: "42.1%" },
          { left: "85.1%", top: "42.1%" },
          { left: "95.15%", top: "42.1%" },
        ],
        eL = f("family/shrine.webp"),
        eR = {
          maskImage: "url(".concat(eL, ")"),
          WebkitMaskImage: "url(".concat(eL, ")"),
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        };
      function eY(e) {
        let { relation: t, name: a, index: s = 0, children: i } = e,
          l = V(),
          o = (0, O.J)() || !l || Z,
          c = 0.12 * s,
          d = (function (e) {
            let t = (0, r.useRef)(null),
              a = (0, r.useRef)(null),
              s = (0, r.useRef)(null);
            return (
              (0, r.useEffect)(() => {
                var e;
                let i = t.current,
                  n = a.current,
                  r = s.current;
                if (!i || !n) return;
                let l = () => {
                  (i.style.setProperty("--fit-rel", "1"),
                    i.style.setProperty("--fit", "1"));
                  let e = i.clientWidth;
                  r &&
                    i.style.setProperty(
                      "--fit-rel",
                      String(Math.min(1, e / Math.max(1, r.scrollWidth))),
                    );
                  for (
                    let t = 1;
                    t >= 0.4 &&
                    (i.style.setProperty("--fit", String(t)),
                    !(n.offsetHeight <= i.clientHeight) ||
                      !(n.scrollWidth <= e));
                    t -= 0.04
                  );
                };
                l();
                let o = new ResizeObserver(l);
                return (
                  o.observe(i),
                  null === (e = document.fonts) ||
                    void 0 === e ||
                    e.ready.then(l),
                  () => o.disconnect()
                );
              }, [e]),
              { box: t, content: a, rel: s }
            );
          })("".concat(t, "|").concat(a));
        return (0, n.jsx)(p.E.figure, {
          className:
            "sv-cq group relative m-0 aspect-[720/983] w-full [perspective:1200px]",
          initial: {
            opacity: 0,
            transform: "translate3d(0px, 70px, 0px) rotateX(18deg) scale(0.92)",
          },
          whileInView: {
            opacity: 1,
            transform: "translate3d(0px, 0px, 0px) rotateX(0deg) scale(1)",
            transitionEnd: Y,
          },
          viewport: T,
          transition: { duration: 0.9, ease: g, delay: c },
          children: (0, n.jsxs)(p.E.div, {
            className: "absolute inset-0 will-change-transform",
            animate: o ? {} : { y: [0, -8, 0] },
            transition: {
              duration: 5.5,
              repeat: 1 / 0,
              ease: "easeInOut",
              delay: 4 * c,
            },
            whileHover: { y: -10, scale: 1.03 },
            children: [
              (0, n.jsx)("div", {
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute inset-[10%] -z-10 rounded-[45%] bg-sv-gold/40 opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
              }),
              (0, n.jsx)("div", {
                className: "absolute overflow-hidden",
                style: {
                  ...eX,
                  clipPath:
                    "polygon(50% 0%, 56.4% 0.7%, 62.5% 3.5%, 69.6% 6.2%, 73.3% 9%, 81.6% 11.7%, 84.6% 14.5%, 85.3% 17.2%, 93.6% 20%, 94.9% 22.7%, 94.4% 25.5%, 96.8% 28.2%, 98.3% 31%, 99.5% 39.2%, 99.3% 47.4%, 98.3% 58.4%, 98.8% 72.2%, 97.8% 80.4%, 98.5% 88.6%, 97.5% 94.1%, 96.6% 96.9%, 93.1% 99.3%, 100% 100%, 0% 100%, 5.9% 99.3%, 3.2% 96.9%, 2.2% 94.1%, 1% 88.6%, 2% 80.4%, 0.7% 72.2%, 1% 58.4%, 0.2% 47.4%, 0.2% 39.2%, 1.7% 31%, 2.9% 28.2%, 5.4% 25.5%, 4.7% 22.7%, 5.9% 20%, 14.5% 17.2%, 15% 14.5%, 17.9% 11.7%, 26.5% 9%, 29.9% 6.2%, 37.3% 3.5%, 43.6% 0.7%)",
                  background:
                    "radial-gradient(ellipse at 50% 35%, oklch(0.47 0.16 25), oklch(0.33 0.12 22) 70%, oklch(0.26 0.09 20))",
                },
                children: (0, n.jsx)(p.E.div, {
                  className: "h-full w-full origin-bottom",
                  initial: { opacity: 0, transform: "scale(1.12)" },
                  whileInView: {
                    opacity: 1,
                    transform: "scale(1)",
                    transitionEnd: Y,
                  },
                  viewport: T,
                  transition: { duration: 1, ease: g, delay: c + 0.2 },
                  children: i,
                }),
              }),
              (0, n.jsx)("img", {
                src: eL,
                alt: "",
                "aria-hidden": !0,
                loading: "lazy",
                className:
                  "pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_16px_24px_rgba(70,25,5,0.28)]",
              }),
              !o &&
                (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light",
                  style: eR,
                  children: (0, n.jsx)(p.E.div, {
                    className:
                      "h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent",
                    style: { skewX: -20 },
                    animate: { x: ["-160%", "420%"] },
                    transition: {
                      duration: 2.4,
                      repeat: 1 / 0,
                      repeatDelay: 5,
                      ease: "easeInOut",
                      delay: 1.5 + 0.9 * s,
                    },
                  }),
                }),
              eB.map((e, t) =>
                (0, n.jsx)(
                  ex,
                  { at: e, halo: 9, flame: [1.5, 3.6], blur: 1.2, index: t },
                  t,
                ),
              ),
              (0, n.jsx)("figcaption", {
                ref: d.box,
                className:
                  "absolute flex items-center justify-center overflow-hidden px-[1.5cqw] text-center",
                style: eV,
                children: (0, n.jsxs)("div", {
                  ref: d.content,
                  className: "flex w-full flex-col items-center",
                  children: [
                    t &&
                      (0, n.jsx)(p.E.span, {
                        ref: d.rel,
                        className:
                          "sv-display whitespace-nowrap text-[calc(2.7cqw*var(--fit-rel,1))] font-semibold uppercase tracking-[0.16em] text-sv-gold-deep",
                        initial: { opacity: 0, y: 8 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: T,
                        transition: { duration: 0.7, ease: g, delay: c + 0.45 },
                        children: t,
                      }),
                    (0, n.jsx)(p.E.span, {
                      className:
                        "sv-display mt-[calc(0.8cqw*var(--fit,1))] max-w-full break-words text-[calc(5.3cqw*var(--fit,1))] font-semibold leading-[1.12] tracking-[0.03em] text-sv-primary [text-wrap:balance]",
                      initial: { opacity: 0, y: 10, ...U(4) },
                      whileInView: { opacity: 1, y: 0, ...Q },
                      viewport: T,
                      transition: { duration: 0.8, ease: g, delay: c + 0.55 },
                      children: a,
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      }
      let eG = { bride: "The Bride's Family", groom: "The Groom's Family" };
      function eJ(e) {
        let { content: t } = e,
          a = w(t)
            .map((e) => ({ side: e, members: (0, u.y8)(t, e) }))
            .filter((e) => e.members.length > 0);
        return a.length
          ? (0, n.jsxs)("section", {
              className: "mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-28",
              children: [
                (0, n.jsx)(ed, {
                  kicker: "With love and blessings",
                  children: "Our Family",
                }),
                (0, n.jsx)("div", {
                  className: "grid gap-14 md:gap-20",
                  children: a.map((e) =>
                    (0, n.jsxs)(
                      "div",
                      {
                        children: [
                          (0, n.jsxs)(p.E.div, {
                            className: "mb-8 text-center md:mb-10",
                            initial: "hidden",
                            whileInView: "show",
                            viewport: T,
                            children: [
                              (0, n.jsx)(p.E.h3, {
                                variants: K,
                                className:
                                  "sv-script text-4xl text-sv-gold-deep lg:text-5xl",
                                children: eG[e.side],
                              }),
                              (0, n.jsx)(p.E.div, {
                                variants: et,
                                className:
                                  "mx-auto mt-2 h-px w-24 bg-gradient-to-r from-transparent via-sv-gold to-transparent",
                              }),
                            ],
                          }),
                          (0, n.jsx)("div", {
                            className:
                              "flex flex-wrap justify-center gap-x-8 gap-y-12 lg:gap-x-12",
                            children: e.members.map((e, t) => {
                              var a, s;
                              return (0, n.jsx)(
                                "div",
                                {
                                  className:
                                    "w-[82%] max-w-[300px] sm:w-[calc(50%-1rem)] sm:max-w-[320px] lg:w-[calc(33.333%-2rem)] lg:max-w-[360px]",
                                  children: (0, n.jsx)(eY, {
                                    relation: e.relation,
                                    name: e.name,
                                    index: t,
                                    children: y(e.photo)
                                      ? (0, n.jsx)("img", {
                                          src: e.photo,
                                          alt: e.name,
                                          loading: "lazy",
                                          className:
                                            "h-full w-full object-cover",
                                        })
                                      : (0, n.jsx)("img", {
                                          src: f(
                                            "family/".concat(
                                              ((a = e.relation),
                                              N.test(
                                                null !==
                                                  (s = (a || "").split(
                                                    /\bof\b/i,
                                                  )[0]) && void 0 !== s
                                                  ? s
                                                  : "",
                                              )
                                                ? "woman"
                                                : "man"),
                                              ".webp",
                                            ),
                                          ),
                                          alt: "",
                                          loading: "lazy",
                                          className:
                                            "h-full w-full object-cover object-bottom",
                                        }),
                                  }),
                                },
                                "".concat(e.name, "-").concat(t),
                              );
                            }),
                          }),
                        ],
                      },
                      e.side,
                    ),
                  ),
                }),
              ],
            })
          : null;
      }
      var eU = a(95497);
      function eQ(e) {
        let { children: t } = e,
          a = "rounded-t-[999px] rounded-b-xl";
        return (0, n.jsx)("div", {
          className:
            "sv-bg-gold-grad relative aspect-[3/4] w-full p-[6px] ".concat(
              a,
              " [filter:drop-shadow(0_18px_28px_oklch(0.35_0.12_30/0.35))]",
            ),
          children: (0, n.jsx)("div", {
            className: "h-full bg-sv-primary p-[2px] ".concat(a),
            children: (0, n.jsx)("div", {
              className: "sv-bg-gold-grad h-full p-[2px] ".concat(a),
              children: (0, n.jsx)("div", {
                className: "relative h-full overflow-hidden bg-sv-card ".concat(
                  a,
                ),
                children: t,
              }),
            }),
          }),
        });
      }
      function e$(e) {
        let { content: t } = e,
          a = (0, eU.J3)(t);
        return a.length
          ? (0, n.jsxs)("section", {
              className:
                "relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-28",
              children: [
                (0, n.jsx)(ed, {
                  kicker: "How it all began",
                  children: "Our Love Story",
                }),
                (0, n.jsx)("ol", {
                  className:
                    "mx-auto grid gap-x-8 gap-y-14 sm:grid-cols-2 ".concat(
                      a.length >= 3 ? "lg:grid-cols-3" : "max-w-3xl",
                    ),
                  children: a.map((e, t) =>
                    (0, n.jsx)(
                      "li",
                      {
                        className: "text-center",
                        children: (0, n.jsxs)(G, {
                          delay: (t % 3) * 0.15,
                          children: [
                            (0, n.jsx)("div", {
                              className: "mx-auto w-52 sm:w-56",
                              children: (0, n.jsx)(eQ, {
                                children: e.photo
                                  ? (0, n.jsx)("img", {
                                      src: e.photo,
                                      alt:
                                        e.title || "Moment ".concat(e.chapter),
                                      loading: "lazy",
                                      className: "h-full w-full object-cover",
                                    })
                                  : (0, n.jsxs)("div", {
                                      "aria-hidden": !0,
                                      className:
                                        "flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_40%,oklch(0.99_0.02_90),oklch(0.92_0.06_80))]",
                                      children: [
                                        (0, n.jsx)("span", {
                                          className:
                                            "h-3 w-3 rounded-full bg-sv-primary shadow-[0_0_0_4px_oklch(0.74_0.13_78/0.5)]",
                                        }),
                                        (0, n.jsx)("span", {
                                          className:
                                            "sv-script text-5xl leading-none text-sv-primary",
                                          children: e.year || e.chapter,
                                        }),
                                      ],
                                    }),
                              }),
                            }),
                            (0, n.jsxs)("p", {
                              className:
                                "sv-display mt-6 text-xs uppercase tracking-[0.22em] text-sv-gold-deep",
                              children: [
                                "Chapter ",
                                e.chapter,
                                e.when &&
                                  (0, n.jsxs)("span", {
                                    className: "text-sv-muted",
                                    children: [" \xb7 ", e.when],
                                  }),
                              ],
                            }),
                            e.title &&
                              (0, n.jsx)("h3", {
                                className:
                                  "sv-display mt-2 break-words text-2xl leading-snug text-sv-primary md:text-3xl",
                                children: e.title,
                              }),
                            e.description &&
                              (0, n.jsx)("p", {
                                className:
                                  "sv-serif mx-auto mt-3 max-w-sm whitespace-pre-line break-words text-lg leading-relaxed text-sv-muted",
                                children: e.description,
                              }),
                          ],
                        }),
                      },
                      "".concat(e.title, "-").concat(t),
                    ),
                  ),
                }),
              ],
            })
          : null;
      }
      var eK = a(52205),
        e0 = a(83284),
        e1 = a(38470),
        e2 = a(25763),
        e5 = a(66178),
        e4 = a(82974);
      function e3() {
        let e = (0, eD._)([
          "radial-gradient(circle at ",
          " ",
          ", oklch(1 0.05 90 / 0.3), transparent 45%)",
        ]);
        return (
          (e3 = function () {
            return e;
          }),
          e
        );
      }
      let e8 = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
        e6 = [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345];
      function e9() {
        let e = (0, r.useId)().replace(/:/g, "_"),
          t = (t) => "url(#".concat(e, "-").concat(t, ")");
        return (0, n.jsxs)("svg", {
          viewBox: "-56 -56 112 112",
          className: "h-full w-full drop-shadow-xl",
          "aria-hidden": "true",
          children: [
            (0, n.jsxs)("defs", {
              children: [
                (0, n.jsxs)("linearGradient", {
                  id: "".concat(e, "-leaf"),
                  x1: "0%",
                  y1: "100%",
                  x2: "0%",
                  y2: "0%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#14462E" }),
                    (0, n.jsx)("stop", { offset: "50%", stopColor: "#257247" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#43A364",
                    }),
                  ],
                }),
                (0, n.jsxs)("linearGradient", {
                  id: "".concat(e, "-crimson"),
                  x1: "0%",
                  y1: "100%",
                  x2: "0%",
                  y2: "0%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#5A0813" }),
                    (0, n.jsx)("stop", { offset: "35%", stopColor: "#8A1321" }),
                    (0, n.jsx)("stop", { offset: "75%", stopColor: "#B3192B" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#D93848",
                    }),
                  ],
                }),
                (0, n.jsxs)("linearGradient", {
                  id: "".concat(e, "-saffron"),
                  x1: "0%",
                  y1: "100%",
                  x2: "0%",
                  y2: "0%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#B43403" }),
                    (0, n.jsx)("stop", { offset: "45%", stopColor: "#EA580C" }),
                    (0, n.jsx)("stop", { offset: "85%", stopColor: "#FB923C" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#FDBA74",
                    }),
                  ],
                }),
                (0, n.jsxs)("linearGradient", {
                  id: "".concat(e, "-gold-petal"),
                  x1: "0%",
                  y1: "100%",
                  x2: "0%",
                  y2: "0%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#B45309" }),
                    (0, n.jsx)("stop", { offset: "45%", stopColor: "#F59E0B" }),
                    (0, n.jsx)("stop", { offset: "85%", stopColor: "#FBBF24" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#FEF08A",
                    }),
                  ],
                }),
                (0, n.jsxs)("radialGradient", {
                  id: "".concat(e, "-gold-base"),
                  cx: "50%",
                  cy: "50%",
                  r: "50%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#FEF08A" }),
                    (0, n.jsx)("stop", { offset: "60%", stopColor: "#EAB308" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#A16207",
                    }),
                  ],
                }),
                (0, n.jsxs)("radialGradient", {
                  id: "".concat(e, "-pearl"),
                  cx: "32%",
                  cy: "30%",
                  r: "65%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#FFFFFF" }),
                    (0, n.jsx)("stop", { offset: "35%", stopColor: "#FFFDF7" }),
                    (0, n.jsx)("stop", { offset: "70%", stopColor: "#F1E7D0" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#C9B896",
                    }),
                  ],
                }),
                (0, n.jsxs)("radialGradient", {
                  id: "".concat(e, "-kumkum"),
                  cx: "36%",
                  cy: "34%",
                  r: "65%",
                  children: [
                    (0, n.jsx)("stop", { offset: "0%", stopColor: "#F87171" }),
                    (0, n.jsx)("stop", { offset: "45%", stopColor: "#DC2626" }),
                    (0, n.jsx)("stop", { offset: "85%", stopColor: "#991B1B" }),
                    (0, n.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#550A11",
                    }),
                  ],
                }),
              ],
            }),
            e6.map((e) =>
              (0, n.jsxs)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: [
                    (0, n.jsx)("path", {
                      d: "M 0,-20 C -6,-30 -8,-41 0,-52 C 8,-41 6,-30 0,-20 Z",
                      fill: t("leaf"),
                      stroke: "#D4AF37",
                      strokeWidth: "0.8",
                    }),
                    (0, n.jsx)("line", {
                      x1: "0",
                      y1: "-21",
                      x2: "0",
                      y2: "-49",
                      stroke: "#FDE68A",
                      strokeWidth: "0.7",
                      strokeLinecap: "round",
                    }),
                  ],
                },
                "leaf-".concat(e),
              ),
            ),
            e8.map((e) =>
              (0, n.jsxs)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: [
                    (0, n.jsx)("path", {
                      d: "M 0,-15 C -9.5,-23 -13.5,-35 0,-47 C 13.5,-35 9.5,-23 0,-15 Z",
                      fill: t("crimson"),
                      stroke: "#ECC055",
                      strokeWidth: "1",
                    }),
                    (0, n.jsx)("path", {
                      d: "M 0,-19 C -4,-26 -6,-35 0,-42 C 6,-35 4,-26 0,-19 Z",
                      fill: "none",
                      stroke: "#FEF08A",
                      strokeWidth: "0.7",
                      opacity: "0.85",
                    }),
                  ],
                },
                "crimson-".concat(e),
              ),
            ),
            e6.map((e) =>
              (0, n.jsxs)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: [
                    (0, n.jsx)("path", {
                      d: "M 0,-11 C -7.5,-18 -9.5,-27 0,-37 C 9.5,-27 7.5,-18 0,-11 Z",
                      fill: t("saffron"),
                      stroke: "#FFEDD5",
                      strokeWidth: "0.8",
                    }),
                    (0, n.jsx)("line", {
                      x1: "0",
                      y1: "-13",
                      x2: "0",
                      y2: "-33",
                      stroke: "#FFF7ED",
                      strokeWidth: "0.8",
                      strokeLinecap: "round",
                      opacity: "0.8",
                    }),
                  ],
                },
                "saffron-".concat(e),
              ),
            ),
            e8.map((e) =>
              (0, n.jsx)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: (0, n.jsx)("path", {
                    d: "M 0,-8 C -5,-14 -7,-20 0,-26.5 C 7,-20 5,-14 0,-8 Z",
                    fill: t("gold-petal"),
                    stroke: "#D97706",
                    strokeWidth: "0.6",
                  }),
                },
                "gold-".concat(e),
              ),
            ),
            (0, n.jsx)("circle", {
              r: "18",
              fill: t("gold-base"),
              stroke: "#854D0E",
              strokeWidth: "0.8",
            }),
            (0, n.jsx)("circle", {
              r: "16.5",
              fill: "none",
              stroke: "#FEF08A",
              strokeWidth: "0.75",
              strokeDasharray: "1.2 1.2",
            }),
            e8.map((e) =>
              (0, n.jsxs)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: [
                    (0, n.jsx)("circle", {
                      cx: "0",
                      cy: "-13.3",
                      r: "2.7",
                      fill: "#000000",
                      opacity: "0.22",
                    }),
                    (0, n.jsx)("circle", {
                      cx: "0",
                      cy: "-13.5",
                      r: "2.5",
                      fill: t("pearl"),
                      stroke: "#C4B599",
                      strokeWidth: "0.4",
                    }),
                  ],
                },
                "pearl-".concat(e),
              ),
            ),
            (0, n.jsx)("circle", {
              r: "9.2",
              fill: t("kumkum"),
              stroke: "#FDE047",
              strokeWidth: "1.2",
            }),
            (0, n.jsx)("polygon", {
              points:
                "0,-5.8 1.6,-1.6 5.8,0 1.6,1.6 0,5.8 -1.6,1.6 -5.8,0 -1.6,-1.6",
              fill: "#FEF08A",
              stroke: "#854D0E",
              strokeWidth: "0.4",
            }),
            (0, n.jsx)("circle", {
              r: "2",
              fill: "#7F1D1D",
              stroke: "#FEF08A",
              strokeWidth: "0.4",
            }),
            (0, n.jsx)("circle", {
              cx: "-0.5",
              cy: "-0.5",
              r: "0.7",
              fill: "#FFFFFF",
              opacity: "0.95",
            }),
          ],
        });
      }
      let e7 = (e, t) => "".concat((e / t) * 100, "%"),
        te = S.boardX.right - S.boardX.left;
      function tt(e, t, a) {
        return "".concat(
          Math.min(t, a / Math.max(String(e).trim().length, 1)),
          "cqw",
        );
      }
      let ta =
          "[filter:drop-shadow(0_0.04em_0_oklch(0.3_0.06_40))_drop-shadow(0_0.08em_0.1em_oklch(0.15_0.04_40/0.6))]",
        ts =
          "text-[oklch(0.97_0.02_85)] [text-shadow:0_0.05em_0_oklch(0.3_0.06_40),0_0.1em_0.15em_oklch(0.15_0.04_40/0.6)]";
      function ti(e) {
        let { children: t, className: a = "", delay: s = 2.4 } = e,
          i = (0, O.J)();
        return (0, n.jsx)("span", {
          className: "bg-clip-text text-transparent ".concat(ta, " ").concat(a),
          style: {
            backgroundImage:
              "linear-gradient(100deg, transparent 40%, oklch(1 0.06 95) 50%, transparent 60%), ".concat(
                "linear-gradient(180deg, oklch(0.95 0.12 95), oklch(0.84 0.16 82) 45%, oklch(0.7 0.15 65))",
              ),
            backgroundSize: "250% 100%, 100% 100%",
            backgroundRepeat: "no-repeat",
            WebkitBackgroundClip: "text",
            animation: i
              ? void 0
              : "sv-invite-glint 5s ease-in-out ".concat(s, "s infinite"),
          },
          children: t,
        });
      }
      function tn(e) {
        let t = (0, r.useRef)(null),
          a = (0, r.useRef)(null);
        return (
          (0, r.useEffect)(() => {
            var e;
            let s = t.current,
              i = a.current;
            if (!s || !i) return;
            let n = () => {
              let e = i.querySelectorAll("[data-fit-rows]");
              for (
                let t = 100;
                t >= 70 &&
                (s.style.setProperty("--fit", String(t / 100)),
                !(
                  i.offsetHeight <= s.clientHeight &&
                  i.scrollWidth <= s.clientWidth &&
                  [...e].every((e) => e.scrollHeight <= e.clientHeight + 1)
                ));
                t -= 3
              );
            };
            n();
            let r = new ResizeObserver(n);
            return (
              r.observe(s),
              null === (e = document.fonts) || void 0 === e || e.ready.then(n),
              () => r.disconnect()
            );
          }, [e]),
          { box: t, content: a }
        );
      }
      function tr(e) {
        let { line: t, style: a, motionProps: s } = e,
          i = tn("".concat(t.value, "|").concat(t.note));
        return (0, n.jsx)(p.E.div, {
          ref: i.box,
          className:
            "sv-display absolute flex flex-col justify-center overflow-hidden text-left uppercase",
          style: a,
          ...s,
          children: (0, n.jsxs)("div", {
            ref: i.content,
            className: "flex min-w-0 flex-col items-start",
            children: [
              (0, n.jsx)("span", {
                className: "sv-venue-label font-semibold",
                children: "Venue",
              }),
              (0, n.jsx)("span", {
                "data-fit-rows": !0,
                className: "sv-venue-name font-bold ".concat(
                  t.href
                    ? "underline-offset-[0.15em] group-hover/loc:underline"
                    : "",
                ),
                children: t.value,
              }),
              t.note &&
                (0, n.jsx)("span", {
                  "data-fit-rows": !0,
                  className: "sv-venue-note sv-serif font-bold normal-case",
                  children: t.note,
                }),
            ],
          }),
        });
      }
      function tl(e) {
        let { line: t, style: a, motionProps: s } = e,
          i = tn(t.value);
        return (0, n.jsx)(p.E.div, {
          ref: i.box,
          className:
            "absolute flex flex-col justify-center overflow-hidden text-left",
          style: a,
          ...s,
          children: (0, n.jsxs)("div", {
            ref: i.content,
            className: "flex min-w-0 flex-col items-start",
            children: [
              (0, n.jsx)("span", {
                className:
                  "sv-display sv-guest-note-label font-semibold uppercase",
                children: t.label,
              }),
              (0, n.jsx)("span", {
                "data-fit-rows": !0,
                className: "sv-serif sv-guest-note font-bold",
                children: (0, n.jsx)(e4.Z, { text: t.value }),
              }),
            ],
          }),
        });
      }
      function to(e) {
        var t;
        let { details: a, n: s, shown: i, reduceMotion: r, sway: l } = e,
          o = a[s];
        if (!o) return null;
        let { board: c } = o,
          [d, h] = c.text,
          m = null === (t = a[s - 1]) || void 0 === t ? void 0 : t.board,
          x = m
            ? {
                left: 0,
                top: "100%",
                width: "100%",
                height: e7(c.height, m.height),
              }
            : {
                left: e7(S.boardX.left, S.width),
                top: e7(S.boards.date.top, S.height),
                width: e7(te, S.width),
                height: e7(c.height, S.height),
              },
          u = {
            left: e7(S.textX.left - S.boardX.left, te),
            right: e7(S.boardX.right - S.textX.right, te),
            top: e7(d - c.top, c.height),
            bottom: e7(c.top + c.height - h, c.height),
          },
          f = {
            initial: !r && {
              opacity: 0,
              transform: "translate3d(-6%, 0px, 0px)",
            },
            animate: i
              ? {
                  opacity: 1,
                  transform: "translate3d(0%, 0px, 0px)",
                  transitionEnd: Y,
                }
              : {},
            transition: { duration: 0.7, delay: 0.6 + 0.2 * s, ease: g },
          },
          v =
            "place" === o.key
              ? (0, n.jsx)(tr, { line: o, style: u, motionProps: f })
              : "note" === o.key
                ? (0, n.jsx)(tl, { line: o, style: u, motionProps: f })
                : (0, n.jsxs)(p.E.div, {
                    className:
                      "sv-display absolute flex flex-col justify-center text-left uppercase leading-[1.12]",
                    style: u,
                    ...f,
                    children: [
                      (0, n.jsxs)("span", {
                        className: "sr-only",
                        children: [o.label, ": "],
                      }),
                      (0, n.jsx)("span", {
                        className: "truncate font-semibold tracking-[0.01em] "
                          .concat(ts, " ")
                          .concat(
                            o.href
                              ? "underline-offset-[0.15em] group-hover/loc:underline"
                              : "",
                          ),
                        style: { fontSize: tt(o.value, 6.2, 60) },
                        children: o.value,
                      }),
                      o.note &&
                        (0, n.jsx)("span", {
                          className:
                            "truncate tracking-[0.04em] opacity-90 ".concat(ts),
                          style: { fontSize: tt(o.note, 3.4, 78) },
                          children: o.note,
                        }),
                    ],
                  }),
          b = (0, n.jsxs)(n.Fragment, {
            children: [
              (0, n.jsx)("img", {
                src: c.src,
                alt: "",
                className:
                  "pointer-events-none absolute inset-0 h-full w-full select-none",
              }),
              c.medallion &&
                (0, n.jsx)(eK.Z, {
                  "aria-hidden": !0,
                  strokeWidth: 2.2,
                  className:
                    "pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 text-[oklch(0.86_0.13_80)] [filter:drop-shadow(0_0.15cqw_0_oklch(0.25_0.06_40))]",
                  style: {
                    left: c.medallion.left,
                    top: c.medallion.top,
                    width: c.medallion.size,
                    height: "auto",
                  },
                }),
              v,
            ],
          });
        return (0, n.jsx)(p.E.div, {
          className:
            "absolute [transform-origin:50%_0] [transform-style:preserve-3d]",
          style: x,
          initial: !r && { transform: "rotateX(-95deg)", opacity: 0 },
          animate: i
            ? {
                transform: [
                  "rotateX(-95deg)",
                  "rotateX(26deg)",
                  "rotateX(-12deg)",
                  "rotateX(5deg)",
                  "rotateX(0deg)",
                ],
                opacity: 1,
                transitionEnd: Y,
              }
            : {},
          transition: {
            opacity: { duration: 0.2, delay: 0.25 + 0.18 * s },
            transform: {
              duration: 1.2,
              delay: 0.25 + 0.18 * s,
              times: [0, 0.35, 0.6, 0.8, 1],
              ease: "easeOut",
            },
          },
          children: (0, n.jsxs)(p.E.div, {
            className:
              "sv-cq relative h-full w-full [transform-origin:50%_0] [transform-style:preserve-3d]",
            animate:
              i && !r && l ? { rotateX: [0, 7, 0, -5, 0] } : { rotateX: 0 },
            transition: l
              ? {
                  duration: 4.6 + 0.4 * s,
                  repeat: 1 / 0,
                  ease: "easeInOut",
                  delay: 2.6 + 0.32 * s,
                }
              : { duration: 0.6 },
            children: [
              o.href
                ? (0, n.jsx)("a", {
                    href: o.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "group/loc absolute inset-0 block transition-[filter] duration-300 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sv-gold",
                    title: 'Open "'.concat(o.value, '" in Google Maps'),
                    "aria-label": 'Open venue "'.concat(
                      o.value,
                      '" in Google Maps',
                    ),
                    children: b,
                  })
                : b,
              (0, n.jsx)(to, {
                details: a,
                n: s + 1,
                shown: i,
                reduceMotion: r,
                sway: l,
              }),
            ],
          }),
        });
      }
      function tc(e) {
        var t;
        let { e: a } = e,
          s = (0, r.useRef)(null),
          i = null !== (t = (0, O.J)()) && void 0 !== t && t,
          l = (0, z.Y)(s, T) || i,
          c = (0, z.Y)(s, { margin: "300px 0px" }) || i,
          d = c && !i && !Z,
          h = (0, o.q)(0, { stiffness: 120, damping: 18 }),
          m = (0, o.q)(0, { stiffness: 120, damping: 18 }),
          x = (0, eb.H)(h, [-0.5, 0.5], [-10, 10]),
          u = (0, eb.H)(m, [-0.5, 0.5], [8, -8]),
          f = (0, eb.H)(h, (e) => -10 * e),
          v = (0, eb.H)(m, (e) => -8 * e),
          b = (0, eb.H)(h, [-0.5, 0.5], ["20%", "80%"]),
          y = (0, eb.H)(m, [-0.5, 0.5], ["15%", "85%"]),
          w = (0, ez.Y)(e3(), b, y),
          { title: j, subtitle: N, details: k, longNote: E } = a.sign,
          _ = S.title,
          C = Math.max(
            0,
            S.boards.date.top +
              k.reduce((e, t) => e + t.board.height, 0) +
              12 -
              S.height,
          ),
          I = function (e) {
            let t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 1;
            return {
              initial: !i && {
                opacity: 0,
                ...U(6),
                transform: "translate3d(0px, "
                  .concat(1 === t ? 30 : 0, "%, 0px) scale(")
                  .concat(t, ")"),
              },
              animate: l
                ? {
                    opacity: 1,
                    ...Q,
                    transform: "translate3d(0px, 0%, 0px) scale(1)",
                    transitionEnd: { ...Q.transitionEnd, ...Y },
                  }
                : {},
              transition: { duration: 0.8, delay: e, ease: g },
            };
          };
        return (0, n.jsxs)("div", {
          ref: s,
          onPointerMove: (e) => {
            if (i || !s.current || "mouse" !== e.pointerType) return;
            let t = s.current.getBoundingClientRect();
            (h.set((e.clientX - t.left) / t.width - 0.5),
              m.set((e.clientY - t.top) / t.height - 0.5));
          },
          onPointerLeave: () => {
            (h.set(0), m.set(0));
          },
          role: "group",
          "aria-label": "".concat(a.name, " invitation"),
          "data-offscreen": c ? void 0 : "",
          className:
            "relative mx-auto w-full max-w-[430px] [perspective:1200px]",
          children: [
            (0, n.jsx)("div", {
              "aria-hidden": !0,
              className:
                "pointer-events-none absolute inset-x-[8%] bottom-[20%] top-[18%] rounded-full bg-[radial-gradient(closest-side,oklch(0.86_0.13_75/0.45),transparent)] blur-2xl",
            }),
            (0, n.jsxs)(p.E.div, {
              className: "sv-cq relative w-full [transform-style:preserve-3d]",
              style: {
                aspectRatio: "".concat(S.width, " / ").concat(S.height),
                marginBottom: e7(C, S.width),
                rotateX: u,
                rotateY: x,
              },
              animate: i ? {} : d ? { y: [0, -7, 0] } : { y: 0 },
              transition: d
                ? { duration: 6, repeat: 1 / 0, ease: "easeInOut" }
                : { duration: 0.6 },
              children: [
                (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "absolute inset-x-[12%] bottom-[-1.5%] h-[4%] rounded-[50%] bg-[oklch(0.3_0.05_40/0.25)] blur-xl",
                }),
                (0, n.jsx)("div", {
                  className:
                    "pointer-events-none absolute inset-0 drop-shadow-[0_14px_18px_oklch(0.3_0.06_40/0.28)]",
                  children: (0, n.jsx)("img", {
                    src: S.frame,
                    alt: "",
                    loading: "lazy",
                    className: "h-full w-full select-none",
                  }),
                }),
                (0, n.jsxs)("div", {
                  className:
                    "sv-cq absolute flex flex-col items-center justify-center text-center",
                  style: {
                    left: e7(_.left, S.width),
                    right: e7(S.width - _.right, S.width),
                    top: e7(_.top, S.height),
                    bottom: e7(S.height - _.bottom, S.height),
                  },
                  children: [
                    (0, n.jsx)(p.E.p, {
                      className:
                        "sv-display m-0 whitespace-nowrap font-bold uppercase leading-[1.02] tracking-[0.01em]",
                      style: { fontSize: tt(j, 19, 122) },
                      ...I(0.15, 0.7),
                      children: (0, n.jsx)(ti, { children: j }),
                    }),
                    N &&
                      (0, n.jsx)(p.E.p, {
                        className:
                          "sv-display m-0 whitespace-nowrap font-semibold uppercase leading-[1.15] tracking-[0.1em] ".concat(
                            ts,
                          ),
                        style: { fontSize: tt(N, 7.6, 84) },
                        ...I(0.3),
                        children: N,
                      }),
                    (0, n.jsxs)("svg", {
                      viewBox: "0 0 200 16",
                      "aria-hidden": !0,
                      className:
                        "mt-[1.5cqw] h-[4cqw] w-[62%] overflow-visible",
                      children: [
                        [1, -1].map((e) =>
                          (0, n.jsx)(
                            p.E.path,
                            {
                              d: "M100 8 C 88 8, 82 2, 70 4 S 50 13, 36 8 S 14 3, 4 8",
                              transform:
                                e < 0 ? "translate(200 0) scale(-1 1)" : "",
                              fill: "none",
                              stroke: "oklch(0.84 0.15 82)",
                              strokeWidth: "1.6",
                              strokeLinecap: "round",
                              className: ta,
                              initial: !i && { pathLength: 0, opacity: 0 },
                              animate: l ? { pathLength: 1, opacity: 1 } : {},
                              transition: {
                                duration: 1,
                                delay: 0.4,
                                ease: "easeInOut",
                              },
                            },
                            e,
                          ),
                        ),
                        (0, n.jsx)(p.E.path, {
                          d: "M100 2 L105 8 L100 14 L95 8 Z",
                          fill: "oklch(0.88 0.15 85)",
                          initial: !i && { scale: 0, rotate: -90 },
                          animate: l ? { scale: 1, rotate: 0 } : {},
                          transition: {
                            type: "spring",
                            stiffness: 200,
                            damping: 12,
                            delay: 0.4,
                          },
                          style: { transformOrigin: "100px 8px" },
                        }),
                      ],
                    }),
                  ],
                }),
                (0, n.jsx)(p.E.div, {
                  className: "absolute inset-0 [transform-style:preserve-3d]",
                  style: { x: f, y: v },
                  children: (0, n.jsx)(to, {
                    details: k,
                    n: 0,
                    shown: l,
                    reduceMotion: i,
                    sway: d,
                  }),
                }),
                d &&
                  S.glints.map((e, t) =>
                    (0, n.jsx)(
                      p.E.span,
                      {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute h-[7%] w-[7%] mix-blend-screen",
                        style: {
                          ...e,
                          x: "-50%",
                          y: "-50%",
                          background:
                            "conic-gradient(from 45deg, transparent 0 20%, oklch(1 0.06 95) 25%, transparent 30% 45%, oklch(1 0.06 95) 50%, transparent 55% 70%, oklch(1 0.06 95) 75%, transparent 80% 95%, oklch(1 0.06 95) 100%)",
                          maskImage:
                            "radial-gradient(circle, black 10%, transparent 60%)",
                          WebkitMaskImage:
                            "radial-gradient(circle, black 10%, transparent 60%)",
                        },
                        initial: { opacity: 0, scale: 0.2, rotate: 0 },
                        animate: {
                          opacity: [0, 1, 0],
                          scale: [0.2, 1, 0.2],
                          rotate: [0, 90],
                        },
                        transition: {
                          duration: 1.6,
                          repeat: 1 / 0,
                          repeatDelay: 4 + 1.3 * t,
                          delay: 2.5 + 1.7 * t,
                        },
                      },
                      e.left + e.top,
                    ),
                  ),
                (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute inset-0 overflow-hidden",
                  children:
                    d &&
                    Array.from({ length: 10 }).map((e, t) =>
                      (0, n.jsx)(
                        p.E.span,
                        {
                          className: "absolute rounded-[60%_40%_60%_40%]",
                          style: {
                            left: "".concat((29 * t + 8) % 92, "%"),
                            top: "-3%",
                            width: "2.4cqw",
                            height: "1.6cqw",
                            background: [
                              "#f59e0b",
                              "#fb923c",
                              "#facc15",
                              "#f43f5e",
                              "#fff7e6",
                            ][t % 5],
                          },
                          animate: {
                            y: ["0cqw", "155cqw"],
                            x: [0, (t % 2 ? 1 : -1) * 18, 0],
                            rotate: [0, (t % 2 ? 1 : -1) * 540],
                            opacity: [0, 1, 1, 0],
                          },
                          transition: {
                            duration: 9 + (t % 4) * 2,
                            repeat: 1 / 0,
                            delay: 1.2 * t,
                            ease: "linear",
                          },
                        },
                        t,
                      ),
                    ),
                }),
                (0, n.jsx)(p.E.div, {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute inset-0 mix-blend-soft-light",
                  style: {
                    background: w,
                    maskImage: "url(".concat(S.frame, ")"),
                    WebkitMaskImage: "url(".concat(S.frame, ")"),
                    maskSize: "100% 100%",
                    WebkitMaskSize: "100% 100%",
                  },
                }),
              ],
            }),
            E &&
              (0, n.jsxs)("p", {
                className:
                  "relative mx-[8%] mt-3 rounded-2xl border border-sv-gold/60 bg-[#fff8e8]/90 px-4 py-3 text-center md:hidden",
                children: [
                  (0, n.jsx)("span", {
                    className:
                      "sv-display block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sv-gold-deep",
                    children: "Note for guests",
                  }),
                  (0, n.jsx)("span", {
                    className:
                      "sv-serif mt-1 block break-words text-base font-semibold leading-snug text-sv-primary",
                    children: (0, n.jsx)(e4.Z, { text: E }),
                  }),
                ],
              }),
          ],
        });
      }
      function td(e) {
        let { e: t, i: a } = e,
          s = a % 2 == 0,
          i = [
            { Icon: e0.Z, text: t.dateLong },
            { Icon: e1.Z, text: t.time },
            { Icon: e2.Z, text: t.venue, href: t.mapUrl },
            {
              Icon: e5.Z,
              text: t.dressCode && "Dress code: ".concat(t.dressCode),
            },
            { Icon: eK.Z, text: t.note && "Note for guests: ".concat(t.note) },
          ].filter((e) => e.text);
        return (0, n.jsxs)("li", {
          className:
            "relative grid grid-cols-[2.5rem_1fr] items-center gap-3 md:grid-cols-[1fr_5rem_1fr] md:gap-10",
          children: [
            (0, n.jsx)(p.E.div, {
              "aria-hidden": !0,
              className:
                "col-start-1 row-start-1 h-3.5 w-3.5 justify-self-center rounded-full bg-sv-gold ring-4 ring-sv-bg md:col-start-2",
              initial: { scale: 0 },
              whileInView: { scale: 1 },
              viewport: T,
              transition: { type: "spring", stiffness: 140, damping: 14 },
            }),
            (0, n.jsx)(G, {
              x: s ? -70 : 70,
              className: "col-start-2 row-start-1 min-w-0 ".concat(
                s ? "md:col-start-1" : "md:col-start-3",
              ),
              children: (0, n.jsx)(tc, { e: t }),
            }),
            (0, n.jsx)(G, {
              x: s ? 70 : -70,
              delay: 0.15,
              className:
                "row-start-1 hidden flex-col justify-center md:flex ".concat(
                  s
                    ? "md:col-start-3 md:items-start md:text-left"
                    : "md:col-start-1 md:items-end md:text-right",
                ),
              children: (0, n.jsxs)(p.E.div, {
                className: "max-w-md space-y-3.5",
                initial: "hidden",
                whileInView: "show",
                viewport: T,
                transition: { staggerChildren: 0.14, delayChildren: 0.35 },
                children: [
                  (0, n.jsxs)(p.E.span, {
                    variants: ee,
                    className:
                      "relative inline-block overflow-hidden rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
                    style: {
                      backgroundColor: "color-mix(in oklab, ".concat(
                        t.color,
                        " 15%, transparent)",
                      ),
                      color: t.color,
                    },
                    children: [
                      (0, n.jsx)(eo, { delay: 1.5 + 0.4 * a }),
                      "Event ",
                      String(a + 1).padStart(2, "0"),
                    ],
                  }),
                  (0, n.jsxs)(p.E.h3, {
                    variants: $,
                    className:
                      "sv-serif text-4xl font-bold leading-tight lg:text-5xl",
                    style: { color: t.color },
                    children: [
                      (0, n.jsx)(en, { text: t.name, delay: 0.25 }),
                      (0, n.jsx)(p.E.span, {
                        "aria-hidden": !0,
                        className: "inline-block",
                        animate: { y: [0, -6, 0], rotate: [0, -8, 8, 0] },
                        transition: {
                          duration: 3.2,
                          repeat: 1 / 0,
                          ease: "easeInOut",
                          delay: 0.3 * a,
                        },
                        children: t.icon,
                      }),
                    ],
                  }),
                  (0, n.jsx)(p.E.div, {
                    variants: et,
                    className:
                      "h-0.5 w-28 from-sv-gold via-sv-gold-deep to-transparent ".concat(
                        s
                          ? "origin-left bg-gradient-to-r"
                          : "ml-auto origin-right bg-gradient-to-l",
                      ),
                  }),
                  (0, n.jsx)("div", {
                    className:
                      "space-y-2 text-sm font-medium text-sv-fg/90 lg:text-base ".concat(
                        s ? "" : "text-right",
                      ),
                    children: i.map((e) => {
                      let { Icon: t, text: a, href: i } = e,
                        r = (0, n.jsx)(p.E.span, {
                          variants: ee,
                          className: "inline-flex",
                          children: (0, n.jsx)(t, {
                            className: "h-4 w-4 shrink-0 text-sv-gold-deep",
                            "aria-hidden": !0,
                          }),
                        }),
                        l = (0, n.jsxs)(n.Fragment, {
                          children: [
                            s && r,
                            (0, n.jsx)("span", {
                              className: i
                                ? "underline-offset-4 group-hover/loc:text-sv-gold-deep group-hover/loc:underline"
                                : "",
                              children: (0, n.jsx)(e4.Z, { text: a }),
                            }),
                            !s && r,
                          ],
                        });
                      return (0, n.jsx)(
                        p.E.p,
                        {
                          variants: {
                            hidden: { opacity: 0, x: s ? -30 : 30, ...U(4) },
                            show: {
                              opacity: 1,
                              x: 0,
                              ...Q,
                              transition: {
                                duration: 0.7,
                                ease: g,
                                staggerChildren: 0.1,
                              },
                            },
                          },
                          className: "flex items-center gap-2.5 ".concat(
                            s ? "justify-start" : "justify-end",
                          ),
                          children: i
                            ? (0, n.jsx)("a", {
                                href: i,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className:
                                  "group/loc inline-flex items-center gap-2.5 transition-colors hover:text-sv-gold-deep",
                                title: 'Open "'.concat(a, '" in Google Maps'),
                                children: l,
                              })
                            : l,
                        },
                        a,
                      );
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      }
      function tp(e) {
        let { events: t } = e,
          a = (0, r.useRef)(null),
          { scrollYProgress: s } = (0, l.v)({
            target: a,
            offset: ["start 70%", "end 60%"],
          }),
          i = (0, o.q)(s, { stiffness: 90, damping: 24, restDelta: 0.001 }),
          c = Z ? s : i,
          d = (0, eb.H)(c, (e) => "".concat(100 * e, "%")),
          h = (0, eb.H)(c, [0, 1], [0, 1080]);
        return (0, n.jsxs)("section", {
          className: "overflow-hidden px-4 py-16 md:px-6 md:py-28",
          children: [
            (0, n.jsx)(ed, {
              kicker: "Sacred Rituals & Celebrations",
              children: "Wedding Events & Festivities",
            }),
            (0, n.jsxs)("div", {
              ref: a,
              className: "relative mx-auto max-w-6xl",
              children: [
                (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "absolute inset-y-0 left-5 w-px -translate-x-1/2 bg-sv-gold/30 md:left-1/2",
                  children: (0, n.jsx)(p.E.div, {
                    style: { scaleY: c, x: -1 },
                    className:
                      "sv-bg-gold-grad h-full w-[3px] origin-top rounded-full",
                  }),
                }),
                (0, n.jsx)(p.E.div, {
                  "aria-hidden": !0,
                  style: { y: d },
                  className:
                    "pointer-events-none absolute inset-y-0 left-5 z-10 w-0 will-change-transform md:left-1/2",
                  children: (0, n.jsx)(p.E.div, {
                    style: { rotate: h, x: "-50%", y: "-50%" },
                    className:
                      "absolute left-0 top-0 h-10 w-10 md:h-24 md:w-24",
                    children: (0, n.jsx)(p.E.div, {
                      className: "h-full w-full",
                      animate: Z ? {} : { scale: [1, 1.12, 1] },
                      transition: {
                        duration: 3,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                      },
                      children: (0, n.jsx)(e9, {}),
                    }),
                  }),
                }),
                (0, n.jsx)("ul", {
                  className: "space-y-7 md:space-y-16",
                  children: t.map((e, t) =>
                    (0, n.jsx)(td, { e: e, i: t }, e.id),
                  ),
                }),
              ],
            }),
          ],
        });
      }
      var th = a(54887),
        tm = a(54891),
        tx = a(56562),
        tu = a(41119),
        tf = a(85349);
      function tg(e) {
        let { photos: t, index: a, onStep: s, onClose: i } = e,
          l = t[a],
          o = (0, r.useRef)(null);
        if (
          ((0, r.useEffect)(() => {
            var e;
            null === (e = o.current) || void 0 === e || e.focus();
            let t = (e) => {
              ("Escape" === e.key && i(),
                "ArrowLeft" === e.key && s(-1),
                "ArrowRight" === e.key && s(1));
            };
            return (
              window.addEventListener("keydown", t),
              (document.body.style.overflow = "hidden"),
              () => {
                (window.removeEventListener("keydown", t),
                  (document.body.style.overflow = ""));
              }
            );
          }, [i, s]),
          !l)
        )
          return null;
        let c =
          "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sv-gold/70 bg-sv-night/60 text-sv-gold backdrop-blur transition hover:bg-sv-primary md:h-14 md:w-14";
        return (0, n.jsxs)(p.E.div, {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": l.caption,
          className:
            "sv-vars fixed inset-0 z-[80] flex flex-col items-center justify-center bg-sv-night/90 p-4 md:p-10",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.4 },
          onClick: i,
          children: [
            (0, n.jsx)("button", {
              ref: o,
              type: "button",
              "aria-label": "Close",
              className:
                "absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sv-gold/70 bg-sv-night/60 text-sv-gold transition hover:bg-sv-primary md:right-8 md:top-8",
              onClick: i,
              children: (0, n.jsx)(tm.Z, { className: "h-5 w-5" }),
            }),
            t.length > 1 &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)("button", {
                    type: "button",
                    "aria-label": "Previous photo",
                    className: "".concat(c, " left-3 md:left-8"),
                    onClick: (e) => {
                      (e.stopPropagation(), s(-1));
                    },
                    children: (0, n.jsx)(tx.Z, { className: "h-6 w-6" }),
                  }),
                  (0, n.jsx)("button", {
                    type: "button",
                    "aria-label": "Next photo",
                    className: "".concat(c, " right-3 md:right-8"),
                    onClick: (e) => {
                      (e.stopPropagation(), s(1));
                    },
                    children: (0, n.jsx)(tu.Z, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            (0, n.jsx)(d.M, {
              mode: "wait",
              children: (0, n.jsxs)(
                p.E.figure,
                {
                  className: "m-0 flex max-h-full flex-col items-center",
                  initial: { opacity: 0, scale: 0.94 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.97 },
                  transition: { duration: 0.45, ease: g },
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    (0, n.jsx)("img", {
                      src: l.src,
                      alt: l.caption,
                      className:
                        "max-h-[78vh] max-w-[88vw] rounded-2xl border-2 border-sv-gold object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]",
                    }),
                    (0, n.jsx)("figcaption", {
                      className:
                        "sv-script mt-4 text-3xl text-sv-gold md:text-4xl",
                      children: l.caption,
                    }),
                  ],
                },
                a,
              ),
            }),
          ],
        });
      }
      let tv = "w-[66%] px-2 sm:w-[38%] md:px-4 lg:w-[25%]";
      function tb(e) {
        let { gallery: t, showGallery: a = !0 } = e,
          s = (t || [])
            .filter((e) => y(null == e ? void 0 : e.url))
            .map((e, t) => ({
              src: e.url,
              caption: v(e.caption) || "Moment ".concat(t + 1),
            })),
          i = s.length ? s : I,
          l = i.length,
          [o, c] = (0, r.useState)(0),
          [h, m] = (0, r.useState)(!1),
          [x, u] = (0, r.useState)(null),
          [f, b] = (0, r.useState)(!1),
          w = (0, r.useRef)(!1),
          j = (0, O.J)();
        ((0, r.useEffect)(() => b(!0), []),
          (0, r.useEffect)(() => c((e) => (e < l ? e : 0)), [l]));
        let N = (0, r.useCallback)((e) => c(((e % l) + l) % l), [l]),
          k = !h && null === x && !j && l > 1;
        (0, r.useEffect)(() => {
          if (!k) return;
          let e = setTimeout(() => N(o + 1), 4500);
          return () => clearTimeout(e);
        }, [k, o, N]);
        let E = (0, r.useCallback)(
            (e) => u((t) => (null === t ? t : (t + e + l) % l)),
            [l],
          ),
          _ = (0, r.useCallback)(() => u(null), []);
        if (!a) return null;
        let C =
            "sv-shadow-royal group relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-sv-gold bg-sv-primary text-sv-gold md:h-14 md:w-14",
          S = i[o] || i[0];
        return (0, n.jsxs)("section", {
          className: "overflow-hidden py-16 md:py-28",
          children: [
            (0, n.jsx)(ed, {
              kicker: "Places to explore",
              children: "Gallery",
            }),
            (0, n.jsx)(G, {
              children: (0, n.jsxs)("div", {
                role: "region",
                "aria-roledescription": "carousel",
                "aria-label": "Wedding gallery",
                onMouseEnter: () => m(!0),
                onMouseLeave: () => m(!1),
                onFocus: () => m(!0),
                onBlur: () => m(!1),
                children: [
                  (0, n.jsx)("svg", {
                    "aria-hidden": !0,
                    width: "0",
                    height: "0",
                    className: "absolute",
                    children: (0, n.jsx)("clipPath", {
                      id: "sv-gallery-arch",
                      clipPathUnits: "objectBoundingBox",
                      children: (0, n.jsx)("path", {
                        d: "M0,1 V0.3 C0,0.15 0.33,0.13 0.47,0.03 L0.5,0 L0.53,0.03 C0.67,0.13 1,0.15 1,0.3 V1 Z",
                      }),
                    }),
                  }),
                  (0, n.jsxs)(p.E.div, {
                    className:
                      "relative cursor-grab touch-pan-y overflow-visible pb-10 pt-14 active:cursor-grabbing",
                    drag: l > 1 && "x",
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    dragSnapToOrigin: !0,
                    onDragStart: () => {
                      w.current = !0;
                    },
                    onDragEnd: (e, t) => {
                      let a = t.offset.x + 0.2 * t.velocity.x;
                      (a < -50 ? N(o + 1) : a > 50 && N(o - 1),
                        setTimeout(() => {
                          w.current = !1;
                        }, 0));
                    },
                    children: [
                      (0, n.jsx)("div", {
                        "aria-hidden": !0,
                        className: "invisible mx-auto ".concat(tv),
                        children: (0, n.jsx)("div", {
                          className: "aspect-[3/4]",
                        }),
                      }),
                      i.map((e, t) => {
                        let a;
                        let s =
                            ((a = (((t - o) % l) + l) % l) > l / 2 && (a -= l),
                            a),
                          i = Math.min(Math.abs(s), 3),
                          r = 0 === s;
                        return (0, n.jsx)(
                          p.E.div,
                          {
                            className:
                              "absolute bottom-10 left-1/2 top-14 ".concat(tv),
                            style: { zIndex: 10 - i },
                            initial: !1,
                            animate: {
                              transform: "translate3d(".concat(
                                100 * s - 50,
                                "%, 0px, 0px)",
                              ),
                            },
                            transition: { duration: 0.8, ease: g },
                            "aria-hidden": i > 1,
                            children: (0, n.jsxs)(p.E.div, {
                              className: "relative will-change-transform",
                              initial: !1,
                              animate: {
                                transform: "translate3d(0px, "
                                  .concat(18 * i, "px, 0px) scale(")
                                  .concat(1 - 0.12 * i, ")"),
                                opacity: i > 2 ? 0 : 1 - 0.25 * i,
                              },
                              transition: { duration: 0.8, ease: g },
                              children: [
                                (0, n.jsx)(p.E.span, {
                                  "aria-hidden": !0,
                                  className:
                                    "pointer-events-none absolute -inset-[12%] rounded-full bg-[radial-gradient(closest-side,oklch(0.9_0.13_80/0.75),transparent)]",
                                  animate: { opacity: r ? 1 : 0 },
                                  transition: { duration: 0.8 },
                                }),
                                (0, n.jsxs)("svg", {
                                  "aria-hidden": !0,
                                  viewBox: "0 0 24 32",
                                  className:
                                    "absolute left-1/2 top-0 z-10 w-[9%] -translate-x-1/2 -translate-y-[85%] drop-shadow-[0_2px_3px_rgba(120,60,10,0.4)]",
                                  children: [
                                    (0, n.jsx)("defs", {
                                      children: (0, n.jsxs)("linearGradient", {
                                        id: "sv-kalash-".concat(t),
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "1",
                                        children: [
                                          (0, n.jsx)("stop", {
                                            offset: "0",
                                            stopColor: "oklch(0.9 0.11 88)",
                                          }),
                                          (0, n.jsx)("stop", {
                                            offset: "1",
                                            stopColor: "oklch(0.6 0.13 68)",
                                          }),
                                        ],
                                      }),
                                    }),
                                    (0, n.jsx)("path", {
                                      fill: "url(#sv-kalash-".concat(t, ")"),
                                      d: "M12 0c1.6 2.4 2.4 4 2.4 5.4A2.4 2.4 0 0 1 12 7.8a2.4 2.4 0 0 1-2.4-2.4C9.6 4 10.4 2.4 12 0Zm-5 9h10l-1.2 2.4h-7.6Zm-1.5 3.6h13c1.6 2.6 2.4 5 2.4 7.4 0 4.6-3.6 8-10.9 8S2.1 24.6 2.1 20c0-2.4.8-4.8 2.4-7.4Zm3.5 16.6h6l1.6 2.8H7.4Z",
                                    }),
                                  ],
                                }),
                                (0, n.jsx)("button", {
                                  type: "button",
                                  tabIndex: i > 1 ? -1 : 0,
                                  "aria-label": r
                                    ? "View ".concat(e.caption, " full screen")
                                    : "Show ".concat(e.caption),
                                  onClick: () => {
                                    w.current || (r ? u(t) : N(t));
                                  },
                                  className:
                                    "group relative block w-full outline-none [filter:drop-shadow(0_18px_28px_oklch(0.35_0.12_30/0.35))] focus-visible:[filter:drop-shadow(0_0_0.5rem_var(--sv-primary))]",
                                  children: (0, n.jsx)("span", {
                                    className:
                                      "sv-bg-gold-grad relative block aspect-[3/4] p-[6px]",
                                    style: {
                                      clipPath: "url(#sv-gallery-arch)",
                                    },
                                    children: (0, n.jsx)("span", {
                                      className:
                                        "relative block h-full bg-sv-primary p-[2px]",
                                      style: {
                                        clipPath: "url(#sv-gallery-arch)",
                                      },
                                      children: (0, n.jsx)("span", {
                                        className:
                                          "sv-bg-gold-grad relative block h-full p-[2px]",
                                        style: {
                                          clipPath: "url(#sv-gallery-arch)",
                                        },
                                        children: (0, n.jsxs)("span", {
                                          className:
                                            "relative block h-full overflow-hidden",
                                          style: {
                                            clipPath: "url(#sv-gallery-arch)",
                                          },
                                          children: [
                                            (0, n.jsx)(p.E.img, {
                                              src: e.src,
                                              alt: e.caption,
                                              loading: "lazy",
                                              draggable: !1,
                                              className:
                                                "h-full w-full object-cover will-change-transform",
                                              animate:
                                                r && !j
                                                  ? {
                                                      transform: [
                                                        "scale(1)",
                                                        "scale(1.1)",
                                                      ],
                                                    }
                                                  : { transform: "scale(1)" },
                                              transition: r
                                                ? {
                                                    duration: 6.5,
                                                    ease: "linear",
                                                  }
                                                : { duration: 0.8, ease: g },
                                            }),
                                            (0, n.jsx)("span", {
                                              className:
                                                "pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-sv-night/45 to-transparent",
                                            }),
                                            r && (0, n.jsx)(eo, { delay: 0.6 }),
                                            r &&
                                              (0, n.jsx)(p.E.span, {
                                                style: { x: "-50%" },
                                                className:
                                                  "absolute bottom-4 left-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-sv-gold/80 bg-sv-night/50 text-sv-gold opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100",
                                                initial: { scale: 0.6 },
                                                animate: { scale: 1 },
                                                children: (0, n.jsx)(tf.Z, {
                                                  className: "h-4 w-4",
                                                }),
                                              }),
                                          ],
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          },
                          "".concat(e.src, "-").concat(t),
                        );
                      }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className:
                      "-mt-2 flex flex-col items-center px-6 text-center",
                    children: [
                      (0, n.jsx)(d.M, {
                        mode: "wait",
                        children: (0, n.jsx)(
                          p.E.div,
                          {
                            className:
                              "sv-shadow-royal relative rounded-full border-2 border-sv-gold bg-sv-primary px-8 py-2 md:px-12",
                            initial: { opacity: 0, y: 14, scale: 0.95 },
                            animate: { opacity: 1, y: 0, scale: 1 },
                            exit: { opacity: 0, y: -10, scale: 0.97 },
                            transition: { duration: 0.5, ease: g },
                            children: (0, n.jsx)("p", {
                              className:
                                "sv-script text-2xl leading-tight text-sv-primary-fg md:text-3xl",
                              children: null == S ? void 0 : S.caption,
                            }),
                          },
                          o,
                        ),
                      }),
                      (0, n.jsxs)("p", {
                        className:
                          "sv-display mt-3 text-xs tracking-[0.35em] text-sv-gold-deep",
                        "aria-live": "polite",
                        children: [
                          String(o + 1).padStart(2, "0"),
                          " / ",
                          String(l).padStart(2, "0"),
                        ],
                      }),
                    ],
                  }),
                  l > 1 &&
                    (0, n.jsxs)(n.Fragment, {
                      children: [
                        (0, n.jsxs)("div", {
                          className:
                            "mx-auto mt-6 flex max-w-4xl items-center justify-center gap-3 px-4 md:gap-5",
                          children: [
                            (0, n.jsx)(p.E.button, {
                              type: "button",
                              "aria-label": "Previous photo",
                              className: C,
                              whileHover: { scale: 1.08 },
                              whileTap: { scale: 0.92 },
                              onClick: () => N(o - 1),
                              children: (0, n.jsx)(tx.Z, {
                                className:
                                  "relative h-6 w-6 transition-transform group-hover:-translate-x-0.5",
                              }),
                            }),
                            (0, n.jsx)("div", {
                              className:
                                "flex min-w-0 items-end gap-2 overflow-x-auto px-1 py-2 [scrollbar-width:none] md:gap-3",
                              children: i.map((e, t) => {
                                let a = t === o;
                                return (0, n.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    "aria-label": "Show photo "
                                      .concat(t + 1, ": ")
                                      .concat(e.caption),
                                    "aria-current": a,
                                    onClick: () => N(t),
                                    className:
                                      "relative shrink-0 overflow-hidden rounded-b-md rounded-t-full border-2 transition-all duration-500 ".concat(
                                        a
                                          ? "sv-shadow-royal h-16 w-12 border-sv-gold md:h-20 md:w-14"
                                          : "h-12 w-9 border-sv-gold/40 opacity-60 hover:opacity-100 md:h-14 md:w-10",
                                      ),
                                    children: (0, n.jsx)("img", {
                                      src: e.src,
                                      alt: "",
                                      loading: "lazy",
                                      className: "h-full w-full object-cover",
                                    }),
                                  },
                                  "".concat(e.src, "-").concat(t),
                                );
                              }),
                            }),
                            (0, n.jsx)(p.E.button, {
                              type: "button",
                              "aria-label": "Next photo",
                              className: C,
                              whileHover: { scale: 1.08 },
                              whileTap: { scale: 0.92 },
                              onClick: () => N(o + 1),
                              children: (0, n.jsx)(tu.Z, {
                                className:
                                  "relative h-6 w-6 transition-transform group-hover:translate-x-0.5",
                              }),
                            }),
                          ],
                        }),
                        (0, n.jsx)("div", {
                          className:
                            "mx-auto mt-4 h-0.5 w-40 overflow-hidden rounded-full bg-sv-gold/25 md:w-56",
                          "aria-hidden": !0,
                          children: (0, n.jsx)(
                            p.E.div,
                            {
                              className: "sv-bg-gold-grad h-full origin-left",
                              initial: { scaleX: 0 },
                              animate: { scaleX: k ? 1 : 0 },
                              transition: {
                                duration: k ? 4.5 : 0.3,
                                ease: "linear",
                              },
                            },
                            "".concat(o, "-").concat(k),
                          ),
                        }),
                      ],
                    }),
                ],
              }),
            }),
            f &&
              (0, th.createPortal)(
                (0, n.jsx)(d.M, {
                  children:
                    null !== x &&
                    (0, n.jsx)(tg, {
                      photos: i,
                      index: x,
                      onStep: E,
                      onClose: _,
                    }),
                }),
                document.body,
              ),
          ],
        });
      }
      var ty = a(82271);
      function tw(e) {
        let { className: t = "" } = e;
        return (0, n.jsxs)("svg", {
          viewBox: "0 0 54 54",
          className: "h-8 w-8 text-[#c69a5a] md:h-10 md:w-10 ".concat(t),
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.2",
          "aria-hidden": !0,
          children: [
            (0, n.jsx)("path", {
              d: "M4 50V14C4 8.477 8.477 4 14 4H50",
              strokeWidth: "1.6",
            }),
            (0, n.jsx)("path", {
              d: "M10 50V18C10 13.582 13.582 10 18 10H50",
              strokeWidth: "0.8",
              strokeDasharray: "2 2",
            }),
            (0, n.jsx)("path", { d: "M4 14C12 14 18 20 18 28" }),
            (0, n.jsx)("path", { d: "M14 4C14 12 20 18 28 18" }),
            (0, n.jsx)("circle", {
              cx: "18",
              cy: "18",
              r: "3",
              fill: "#c69a5a",
            }),
            (0, n.jsx)("circle", {
              cx: "32",
              cy: "4",
              r: "2",
              fill: "#d4af37",
            }),
            (0, n.jsx)("circle", {
              cx: "4",
              cy: "32",
              r: "2",
              fill: "#d4af37",
            }),
            (0, n.jsx)("circle", {
              cx: "18",
              cy: "18",
              r: "1.2",
              fill: "#fff",
            }),
          ],
        });
      }
      function tj() {
        return (0, n.jsxs)("svg", {
          viewBox: "-120 -120 240 240",
          className:
            "pointer-events-none h-full w-full select-none text-[#b3833b] opacity-[0.05]",
          fill: "none",
          stroke: "currentColor",
          "aria-hidden": !0,
          children: [
            (0, n.jsx)("circle", {
              r: "110",
              strokeWidth: "1",
              strokeDasharray: "3 3",
            }),
            (0, n.jsx)("circle", { r: "102", strokeWidth: "1.5" }),
            (0, n.jsx)("circle", { r: "92", strokeWidth: "0.8" }),
            (0, n.jsx)("circle", { r: "74", strokeWidth: "1.2" }),
            (0, n.jsx)("circle", { r: "56", strokeWidth: "0.8" }),
            (0, n.jsx)("circle", { r: "36", strokeWidth: "1.2" }),
            (0, n.jsx)("circle", { r: "18", strokeWidth: "1" }),
            (0, n.jsx)("circle", { r: "4", fill: "currentColor" }),
            [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((e) =>
              (0, n.jsxs)(
                "g",
                {
                  transform: "rotate(".concat(e, ")"),
                  children: [
                    (0, n.jsx)("path", {
                      d: "M0 -102 C10 -90 10 -78 0 -74 C-10 -78 -10 -90 0 -102 Z",
                      strokeWidth: "0.9",
                    }),
                    (0, n.jsx)("path", {
                      d: "M0 -74 C8 -64 8 -56 0 -52 C-8 -56 -8 -64 0 -74 Z",
                      strokeWidth: "0.8",
                    }),
                    (0, n.jsx)("circle", {
                      cx: "0",
                      cy: "-88",
                      r: "2.2",
                      fill: "currentColor",
                    }),
                    (0, n.jsx)("circle", {
                      cx: "0",
                      cy: "-44",
                      r: "1.6",
                      fill: "currentColor",
                    }),
                  ],
                },
                e,
              ),
            ),
          ],
        });
      }
      function tN() {
        return (0, n.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          className:
            "h-full w-full drop-shadow-[0_2px_6px_rgba(140,80,20,0.28)]",
          "aria-hidden": !0,
          children: [
            [0, 45, 90, 135, 180, 225, 270, 315].map((e) =>
              (0, n.jsx)(
                "ellipse",
                {
                  cx: "0",
                  cy: "-10",
                  rx: "5.5",
                  ry: "9",
                  transform: "rotate(".concat(e, ")"),
                  fill: "#fbf1db",
                  stroke: "#c69a5a",
                  strokeWidth: "0.9",
                },
                e,
              ),
            ),
            (0, n.jsx)("circle", {
              r: "6.5",
              fill: "#8c2b38",
              stroke: "#d4af37",
              strokeWidth: "0.8",
            }),
            (0, n.jsx)("circle", { r: "3.5", fill: "#eed59b" }),
            (0, n.jsx)("circle", { r: "1.5", fill: "#60131d" }),
          ],
        });
      }
      function tk(e) {
        let { events: t, weddingDate: a, weddingTime: s } = e,
          i = !B(),
          r = (0, u.Hb)((0, u.Br)(t), a),
          l = v(null == r ? void 0 : r.venueName),
          o = v(null == r ? void 0 : r.address);
        if (!l && !o) return null;
        let c = l || o,
          d = (0, u.HY)(r),
          h = (0, u.v_)(r),
          m = (0, u.vX)((null == r ? void 0 : r.date) || a, "long"),
          x = v(null == r ? void 0 : r.time) || v(s),
          y = [
            { Icon: e2.Z, label: "Address", text: l && o ? o : "" },
            { Icon: e0.Z, label: "Date", text: m },
            { Icon: e1.Z, label: "Time", text: x },
          ].filter((e) => e.text);
        return (0, n.jsxs)("section", {
          className:
            "relative mx-auto max-w-7xl overflow-hidden px-4 py-16 md:px-6 md:py-28",
          children: [
            (0, n.jsx)(em, {}),
            (0, n.jsx)(ed, {
              kicker: "Where hearts unite",
              children: "The Venue",
            }),
            (0, n.jsx)(G, {
              children: (0, n.jsxs)("div", {
                className:
                  "relative overflow-hidden rounded-[2rem] border-2 border-[#d4af37]/60 bg-gradient-to-br from-[#fffdfa] via-[#fcf8f0] to-[#f6eedd] shadow-[0_30px_70px_-20px_rgba(120,70,30,0.16)]",
                children: [
                  (0, n.jsx)("div", {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply",
                    style: {
                      backgroundImage: "url(".concat(
                        f("paper-texture.svg"),
                        "), radial-gradient(circle at 10% 20%, rgba(212,175,55,0.12), transparent 45%), radial-gradient(circle at 90% 85%, rgba(198,154,90,0.15), transparent 45%)",
                      ),
                      backgroundSize: "420px 420px, 100% 100%, 100% 100%",
                    },
                  }),
                  (0, n.jsx)("div", {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] md:right-1/4 md:top-1/2 md:h-[700px] md:w-[700px] md:-translate-y-1/2",
                    children: (0, n.jsx)(tj, {}),
                  }),
                  (0, n.jsx)(p.E.div, {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute inset-3 rounded-[1.6rem] border border-[#c69a5a]/45 md:inset-4",
                    initial: { opacity: 0, scale: 1.02 },
                    whileInView: { opacity: 1, scale: 1 },
                    viewport: T,
                    transition: { duration: 0.9, delay: 0.1, ease: g },
                  }),
                  (0, n.jsxs)("div", {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute inset-3 md:inset-4",
                    children: [
                      (0, n.jsx)(tw, {
                        className: "absolute left-1.5 top-1.5",
                      }),
                      (0, n.jsx)(tw, {
                        className: "absolute right-1.5 top-1.5 rotate-90",
                      }),
                      (0, n.jsx)(tw, {
                        className: "absolute bottom-1.5 left-1.5 -rotate-90",
                      }),
                      (0, n.jsx)(tw, {
                        className: "absolute bottom-1.5 right-1.5 rotate-180",
                      }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className:
                      "relative grid gap-10 px-6 py-12 md:items-center md:gap-12 md:px-12 md:py-16 lg:py-20 ".concat(
                        h ? "md:grid-cols-[1.1fr_1fr]" : "",
                      ),
                    children: [
                      (0, n.jsxs)(p.E.div, {
                        className: "min-w-0 text-center ".concat(
                          h ? "md:text-left" : "",
                        ),
                        initial: "hidden",
                        whileInView: "show",
                        viewport: T,
                        transition: {
                          staggerChildren: 0.15,
                          delayChildren: 0.3,
                        },
                        children: [
                          (0, n.jsx)(p.E.p, {
                            variants: K,
                            className:
                              "sv-script text-4xl text-[#852331] lg:text-5xl",
                            children: "Join us at",
                          }),
                          (0, n.jsx)(p.E.h3, {
                            variants: $,
                            className:
                              "mt-2 break-words font-bold tracking-tight text-[#54121c] ".concat(
                                b.test(c)
                                  ? "sv-marathi text-5xl md:text-6xl lg:text-7xl"
                                  : "sv-display text-3xl uppercase md:text-5xl lg:text-6xl",
                              ),
                            style: {
                              textShadow: "0 2px 4px rgba(180,120,60,0.15)",
                            },
                            children: c,
                          }),
                          (0, n.jsxs)(p.E.div, {
                            "aria-hidden": !0,
                            className:
                              "mt-6 flex items-center justify-center gap-3 ".concat(
                                h ? "md:justify-start" : "",
                              ),
                            variants: {
                              hidden: {},
                              show: { transition: { staggerChildren: 0.15 } },
                            },
                            children: [
                              (0, n.jsx)(p.E.span, {
                                variants: et,
                                className:
                                  "h-px w-16 origin-right bg-gradient-to-r from-transparent to-[#c69a5a]",
                              }),
                              (0, n.jsx)(p.E.span, {
                                variants: ee,
                                className: "text-sm text-[#b38640]",
                                children: "❖",
                              }),
                              (0, n.jsx)(p.E.span, {
                                variants: et,
                                className:
                                  "h-px w-16 origin-left bg-gradient-to-l from-transparent to-[#c69a5a]",
                              }),
                            ],
                          }),
                          y.length > 0 &&
                            (0, n.jsx)("ul", {
                              className: "mt-8 space-y-6 text-left ".concat(
                                h ? "" : "mx-auto max-w-md",
                              ),
                              children: y.map((e, t) => {
                                let { Icon: a, label: s, text: r } = e;
                                return (0, n.jsxs)(
                                  p.E.li,
                                  {
                                    className: "flex items-center gap-5",
                                    variants: {
                                      hidden: { opacity: 0, x: -30, ...U(4) },
                                      show: {
                                        opacity: 1,
                                        x: 0,
                                        ...Q,
                                        transition: { duration: 0.8, ease: g },
                                      },
                                    },
                                    children: [
                                      (0, n.jsxs)("span", {
                                        className:
                                          "relative flex h-14 w-14 shrink-0 items-center justify-center lg:h-16 lg:w-16",
                                        children: [
                                          !i &&
                                            (0, n.jsx)(p.E.span, {
                                              "aria-hidden": !0,
                                              className:
                                                "absolute inset-0 rounded-full border",
                                              style: {
                                                borderColor:
                                                  "rgba(198, 154, 90, 0.45)",
                                              },
                                              animate: {
                                                scale: [1, 1.45],
                                                opacity: [0.7, 0],
                                              },
                                              transition: {
                                                duration: 2.4,
                                                repeat: 1 / 0,
                                                delay: 0.8 * t,
                                                ease: "easeOut",
                                              },
                                            }),
                                          (0, n.jsx)(p.E.span, {
                                            className:
                                              "flex h-full w-full items-center justify-center rounded-full border border-[#c69a5a]/70 bg-gradient-to-br from-[#fffdfa] to-[#f4e7d0] text-[#852331] shadow-[0_4px_12px_rgba(180,120,40,0.14)]",
                                            variants: ee,
                                            children: (0, n.jsx)(a, {
                                              className:
                                                "h-6 w-6 lg:h-7 lg:w-7",
                                              "aria-hidden": !0,
                                            }),
                                          }),
                                        ],
                                      }),
                                      (0, n.jsxs)("span", {
                                        className: "min-w-0",
                                        children: [
                                          (0, n.jsx)("span", {
                                            className:
                                              "sv-display block text-xs font-semibold uppercase tracking-[0.3em] text-[#966b35]",
                                            children: s,
                                          }),
                                          (0, n.jsx)("span", {
                                            className:
                                              "sv-serif mt-0.5 block break-words text-xl font-semibold leading-snug text-[#2b1810] lg:text-2xl",
                                            children: r,
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  s,
                                );
                              }),
                            }),
                          d &&
                            (0, n.jsx)(p.E.div, {
                              variants: $,
                              children: (0, n.jsxs)(p.E.a, {
                                href: d,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className:
                                  "sv-display group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#e5be7a]/80 bg-gradient-to-r from-[#7a1c27] via-[#942735] to-[#7a1c27] px-9 py-3.5 text-sm tracking-[0.25em] text-[#fff9f0] shadow-[0_12px_28px_-6px_rgba(122,28,39,0.38)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(122,28,39,0.5)] lg:text-base",
                                whileHover: { scale: 1.04 },
                                whileTap: { scale: 0.97 },
                                children: [
                                  (0, n.jsx)(eo, {}),
                                  (0, n.jsx)(ty.Z, {
                                    className: "h-4 w-4",
                                    "aria-hidden": !0,
                                  }),
                                  "GET DIRECTIONS",
                                  (0, n.jsx)(tu.Z, {
                                    className:
                                      "h-4 w-4 transition-transform group-hover:translate-x-1",
                                    "aria-hidden": !0,
                                  }),
                                ],
                              }),
                            }),
                        ],
                      }),
                      h &&
                        (0, n.jsxs)(p.E.div, {
                          className:
                            "relative rounded-[1.6rem] border border-[#c69a5a]/60 bg-gradient-to-b from-[#fffefc] to-[#fcf7ee] p-2.5 shadow-[0_20px_50px_-15px_rgba(110,65,20,0.18)]",
                          initial: {
                            opacity: 0,
                            scale: 0.88,
                            rotateY: -12,
                            transformPerspective: 1200,
                          },
                          whileInView: { opacity: 1, scale: 1, rotateY: 0 },
                          viewport: T,
                          transition: { duration: 0.9, delay: 0.15, ease: g },
                          whileHover: { y: -4 },
                          children: [
                            ["-top-5", "-bottom-5"].map((e, t) =>
                              (0, n.jsx)(
                                p.E.div,
                                {
                                  "aria-hidden": !0,
                                  className: "absolute ".concat(
                                    e,
                                    " left-1/2 z-10 h-10 w-10",
                                  ),
                                  style: { x: "-50%" },
                                  initial: { scale: 0 },
                                  whileInView: { scale: 1 },
                                  viewport: T,
                                  transition: {
                                    type: "spring",
                                    stiffness: 180,
                                    damping: 12,
                                    delay: 0.5 + 0.15 * t,
                                  },
                                  children: (0, n.jsx)(p.E.div, {
                                    className: "h-full w-full",
                                    animate: i
                                      ? {}
                                      : { rotate: t ? -360 : 360 },
                                    transition: {
                                      duration: 16,
                                      repeat: 1 / 0,
                                      ease: "linear",
                                    },
                                    children: (0, n.jsx)(tN, {}),
                                  }),
                                },
                                e,
                              ),
                            ),
                            (0, n.jsx)("iframe", {
                              title: "Map of ".concat(c),
                              className:
                                "block h-72 w-full rounded-2xl border border-[#e0c69d]/50 md:h-96 lg:h-[28rem]",
                              loading: "lazy",
                              referrerPolicy: "no-referrer-when-downgrade",
                              src: h,
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var tE = a(32809),
        t_ = a(46124),
        tC = a(31338),
        tI = a(46129),
        tS = a(16325),
        tq = a(80498),
        tM = a(92009);
      function tF(e) {
        let { flip: t = !1 } = e,
          a = !B();
        return (0, n.jsxs)(p.E.svg, {
          "aria-hidden": !0,
          viewBox: "0 0 100 100",
          className:
            "pointer-events-none absolute -top-4 z-10 h-28 w-28 md:-top-6 md:h-40 md:w-40 ".concat(
              t ? "-right-3 md:-right-5" : "-left-3 md:-left-5",
            ),
          style: { scaleX: t ? -1 : 1, originX: 0, originY: 0 },
          initial: { opacity: 0, scale: 0.6, rotate: -15 },
          whileInView: { opacity: 1, scale: 1, rotate: 0 },
          viewport: T,
          transition: {
            type: "spring",
            stiffness: 70,
            damping: 12,
            delay: 0.3,
          },
          children: [
            (0, n.jsx)("defs", {
              children: (0, n.jsxs)("radialGradient", {
                id: "sv-jasmine-".concat(t ? "r" : "l"),
                cx: "50%",
                cy: "80%",
                r: "80%",
                children: [
                  (0, n.jsx)("stop", { offset: "0", stopColor: "#fff9e8" }),
                  (0, n.jsx)("stop", { offset: "1", stopColor: "#ffffff" }),
                ],
              }),
            }),
            (0, n.jsxs)(p.E.g, {
              style: { originX: 0, originY: 0 },
              animate: a ? {} : { rotate: [-2, 2, -2] },
              transition: { duration: 5, repeat: 1 / 0, ease: "easeInOut" },
              children: [
                (0, n.jsx)("path", {
                  d: "M4 96C14 70 26 50 44 36S80 14 96 6",
                  stroke: "#8b8a4e",
                  strokeWidth: "1.6",
                  fill: "none",
                }),
                (0, n.jsx)("path", {
                  d: "M30 46C34 60 40 70 50 74",
                  stroke: "#8b8a4e",
                  strokeWidth: "1.2",
                  fill: "none",
                }),
                [
                  [30, 40, -40],
                  [52, 34, 20],
                  [64, 56, -10],
                  [36, 70, 30],
                  [80, 38, 50],
                  [18, 66, -60],
                ].map((e) => {
                  let [t, a, s] = e;
                  return (0, n.jsx)(
                    "ellipse",
                    {
                      cx: t,
                      cy: a,
                      rx: "6",
                      ry: "2.6",
                      transform: "rotate("
                        .concat(s, " ")
                        .concat(t, " ")
                        .concat(a, ")"),
                      fill: "#9c9a5a",
                      opacity: "0.9",
                    },
                    "".concat(t, "-").concat(a),
                  );
                }),
                [
                  [38, 30, 1],
                  [58, 46, 0.8],
                  [24, 52, 0.9],
                  [72, 24, 0.7],
                  [46, 66, 0.65],
                ].map((e, s) => {
                  let [i, r, l] = e;
                  return (0, n.jsx)(
                    "g",
                    {
                      transform: "translate("
                        .concat(i, " ")
                        .concat(r, ") scale(")
                        .concat(l, ")"),
                      children: (0, n.jsxs)(p.E.g, {
                        animate: a
                          ? {}
                          : { scale: [1, 1.1, 1], rotate: [0, 12, 0] },
                        transition: {
                          duration: 3,
                          repeat: 1 / 0,
                          delay: 0.5 * s,
                          ease: "easeInOut",
                        },
                        children: [
                          [0, 72, 144, 216, 288].map((e) =>
                            (0, n.jsx)(
                              "ellipse",
                              {
                                cx: "0",
                                cy: "-6.5",
                                rx: "4.6",
                                ry: "7",
                                transform: "rotate(".concat(e, ")"),
                                fill: "url(#sv-jasmine-".concat(
                                  t ? "r" : "l",
                                  ")",
                                ),
                                stroke: "#cdb98a",
                                strokeWidth: "0.7",
                              },
                              e,
                            ),
                          ),
                          (0, n.jsx)("circle", { r: "2.4", fill: "#e0b84e" }),
                        ],
                      }),
                    },
                    "".concat(i, "-").concat(r),
                  );
                }),
              ],
            }),
          ],
        });
      }
      function tW() {
        return (0, n.jsxs)("svg", {
          viewBox: "0 0 64 44",
          className: "h-full w-full",
          "aria-hidden": !0,
          children: [
            (0, n.jsxs)("g", {
              fill: "none",
              stroke: "#c39a45",
              strokeWidth: "1.4",
              strokeLinejoin: "round",
              children: [
                (0, n.jsx)("path", {
                  d: "M32 4C26 12 26 24 32 34C38 24 38 12 32 4Z",
                }),
                (0, n.jsx)("path", {
                  d: "M32 34C26 26 18 20 10 20C12 30 20 35 32 34Z",
                }),
                (0, n.jsx)("path", {
                  d: "M32 34C38 26 46 20 54 20C52 30 44 35 32 34Z",
                }),
                (0, n.jsx)("path", {
                  d: "M32 34C22 30 10 30 3 34C12 38 22 38 32 34Z",
                }),
                (0, n.jsx)("path", {
                  d: "M32 34C42 30 54 30 61 34C52 38 42 38 32 34Z",
                }),
                (0, n.jsx)("path", { d: "M18 40H46" }),
              ],
            }),
            (0, n.jsx)("circle", {
              cx: "32",
              cy: "22",
              r: "1.6",
              fill: "#c39a45",
            }),
          ],
        });
      }
      let tD =
          "M4 140V70Q4 56 18 56H190C212 56 220 44 232 32C262 4 338 4 368 32C380 44 388 56 410 56H582Q596 56 596 70V140",
        tO = [
          {
            value: !0,
            Icon: eZ.Z,
            title: "Joyfully accept",
            note: "We will be there",
          },
          {
            value: !1,
            Icon: tE.Z,
            title: "Regretfully decline",
            note: "With you in spirit",
          },
        ];
      function tz() {
        return (0, n.jsx)(p.E.span, {
          variants: ee,
          "aria-hidden": !0,
          className: "inline-flex",
          children: (0, n.jsx)("span", {
            className:
              "inline-block h-2.5 w-2.5 rotate-45 border-2 border-[#c39a45]",
          }),
        });
      }
      function tZ(e) {
        let { htmlFor: t, id: a, children: s } = e;
        return (0, n.jsxs)("label", {
          htmlFor: t,
          id: a,
          className:
            "sv-display mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#6b3a1f] md:text-sm",
          children: [(0, n.jsx)(tz, {}), s],
        });
      }
      function tT(e) {
        let {
            subdomain: t,
            isPreview: a = !1,
            showGuestCount: s = !0,
            coupleLine: i,
            dateLabel: l,
          } = e,
          o = (0, O.J)(),
          c = B(),
          [h, m] = (0, r.useState)(""),
          [x, u] = (0, r.useState)(!0),
          [f, v] = (0, r.useState)(1),
          [b, y] = (0, r.useState)(""),
          [w, j] = (0, r.useState)("idle"),
          [N, k] = (0, r.useState)(""),
          E = async (e) => {
            if ((e.preventDefault(), h.trim() && "sending" !== w)) {
              if ((k(""), a || !t)) {
                j("done");
                return;
              }
              j("sending");
              try {
                (await (0, tM.$T)(t, {
                  guestName: h.trim().slice(0, 120),
                  attending: x ? "yes" : "no",
                  guestCount: x && s ? Math.min(12, Math.max(1, f)) : void 0,
                  message: b.trim().slice(0, 500),
                }),
                  j("done"));
              } catch (e) {
                (k(
                  e instanceof tM.MS
                    ? e.message
                    : "Something went wrong. Please try again.",
                ),
                  j("error"));
              }
            }
          },
          _ =
            "sv-serif w-full rounded-2xl border border-[#e2c58f] bg-[#fffaf3] px-5 py-4 text-lg text-sv-fg outline-none transition placeholder:text-[#9a8a7a] focus:border-[#8a1a2b] focus:shadow-[0_0_0_4px_rgba(138,26,43,0.12)]",
          C =
            "flex h-9 w-9 items-center justify-center rounded-full bg-[#f8d9d6] text-[#8a1a2b] transition hover:bg-[#f3c4c0] disabled:opacity-40 sm:h-11 sm:w-11";
        return (0, n.jsxs)("section", {
          className: "relative overflow-hidden px-4 py-16 md:px-6 md:py-28",
          children: [
            (0, n.jsx)(em, {}),
            (0, n.jsx)(ed, { kicker: "", children: "A Note From Us" }),
            (0, n.jsx)(G, {
              className: "mx-auto max-w-2xl",
              children: (0, n.jsxs)("div", {
                className:
                  "relative drop-shadow-[0_30px_40px_rgba(120,70,30,0.18)]",
                children: [
                  (0, n.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, n.jsxs)("svg", {
                        "aria-hidden": !0,
                        viewBox: "0 0 600 140",
                        className: "block w-full",
                        children: [
                          (0, n.jsx)("path", {
                            d: "".concat(tD, "Z"),
                            fill: "#fdf6ec",
                          }),
                          [
                            tD,
                            "M12 140V72Q12 64 20 64H186C210 64 222 52 234 40C264 14 336 14 366 40C378 52 390 64 414 64H580Q588 64 588 72V140",
                          ].map((e, t) =>
                            (0, n.jsx)(
                              p.E.path,
                              {
                                d: e,
                                fill: "none",
                                stroke: "#cfa964",
                                strokeWidth: t ? 1.2 : 2,
                                initial: { pathLength: 0, opacity: 0 },
                                whileInView: { pathLength: 1, opacity: 1 },
                                viewport: T,
                                transition: {
                                  duration: 1.3,
                                  delay: 0.1 + 0.2 * t,
                                  ease: "easeInOut",
                                },
                              },
                              e,
                            ),
                          ),
                        ],
                      }),
                      (0, n.jsx)(p.E.div, {
                        className: "absolute left-1/2 top-[12%] w-[12%]",
                        style: { x: "-50%" },
                        initial: { opacity: 0, scale: 0.4, y: 10 },
                        whileInView: { opacity: 1, scale: 1, y: 0 },
                        viewport: T,
                        transition: {
                          type: "spring",
                          stiffness: 120,
                          damping: 12,
                          delay: 0.6,
                        },
                        children: (0, n.jsx)(p.E.div, {
                          animate: c
                            ? {
                                filter: [
                                  "drop-shadow(0 0 0px #f5d48a)",
                                  "drop-shadow(0 0 8px #f5d48a)",
                                  "drop-shadow(0 0 0px #f5d48a)",
                                ],
                              }
                            : {},
                          transition: {
                            duration: 3,
                            repeat: 1 / 0,
                            ease: "easeInOut",
                          },
                          children: (0, n.jsx)(tW, {}),
                        }),
                      }),
                      (0, n.jsx)(tF, {}),
                      (0, n.jsx)(tF, { flip: !0 }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className:
                      "relative -mt-px rounded-b-[1.5rem] bg-[#fdf6ec]",
                    style: { marginInline: "".concat((4 / 600) * 100, "%") },
                    children: [
                      [
                        { inset: "0", width: 2 },
                        { inset: "".concat((8 / 592) * 100, "%"), width: 1.2 },
                      ].map((e, t) => {
                        let { inset: a, width: s } = e;
                        return (0, n.jsx)(
                          p.E.span,
                          {
                            "aria-hidden": !0,
                            className:
                              "pointer-events-none absolute top-0 origin-top rounded-b-[1.4rem] border-x border-b border-[#cfa964]",
                            style: {
                              left: a,
                              right: a,
                              bottom: t ? "8px" : "0",
                              borderWidth: "0 "
                                .concat(s, "px ")
                                .concat(s, "px"),
                            },
                            initial: { scaleY: 0, opacity: 0 },
                            whileInView: { scaleY: 1, opacity: 1 },
                            viewport: T,
                            transition: {
                              duration: 1.1,
                              delay: 0.7 + 0.2 * t,
                              ease: "easeInOut",
                            },
                          },
                          t,
                        );
                      }),
                      (0, n.jsx)(p.E.span, {
                        "aria-hidden": !0,
                        className:
                          "absolute -bottom-2.5 left-1/2 z-10 h-5 w-5 border-2 border-[#c39a45] bg-[#fdf6ec]",
                        style: { x: "-50%", rotate: 45 },
                        initial: { scale: 0 },
                        whileInView: { scale: 1 },
                        viewport: T,
                        transition: {
                          type: "spring",
                          stiffness: 200,
                          damping: 12,
                          delay: 1.4,
                        },
                      }),
                      (0, n.jsx)("div", {
                        className:
                          "relative px-6 pb-12 pt-2 sm:px-10 md:px-14 md:pb-14",
                        children:
                          "done" === w
                            ? (0, n.jsxs)(p.E.div, {
                                className: "py-10 text-center",
                                initial: { opacity: 0, scale: 0.8 },
                                animate: { opacity: 1, scale: 1 },
                                transition: {
                                  type: "spring",
                                  stiffness: 160,
                                  damping: 14,
                                },
                                children: [
                                  (0, n.jsx)(p.E.div, {
                                    className:
                                      "sv-shadow-royal mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f8d9d6] text-[#8a1a2b]",
                                    animate: o ? {} : { scale: [1, 1.12, 1] },
                                    transition: {
                                      duration: 1.6,
                                      repeat: 1 / 0,
                                      ease: "easeInOut",
                                    },
                                    "aria-hidden": !0,
                                    children: (0, n.jsx)(eZ.Z, {
                                      className: "h-9 w-9",
                                      fill: "currentColor",
                                    }),
                                  }),
                                  (0, n.jsx)("p", {
                                    className:
                                      "sv-serif mt-6 text-5xl font-semibold text-[#7a1020]",
                                    children: "Thank You!",
                                  }),
                                  (0, n.jsx)("p", {
                                    className: "mt-3 text-xl text-[#6b3a1f]",
                                    children:
                                      "Your response has been received with joy.",
                                  }),
                                  (0, n.jsx)("p", {
                                    className: "mt-1 italic text-sv-muted",
                                    children: x
                                      ? l
                                        ? "We look forward to celebrating with you on ".concat(
                                            l,
                                            ".",
                                          )
                                        : "We look forward to celebrating with you."
                                      : "You will be missed, and remembered in our prayers.",
                                  }),
                                ],
                              })
                            : (0, n.jsxs)(p.E.form, {
                                onSubmit: E,
                                className: "rsvp-note-only mt-4 space-y-7",
                                initial: "hidden",
                                whileInView: "show",
                                viewport: T,
                                transition: {
                                  staggerChildren: 0.13,
                                  delayChildren: 0.9,
                                },
                                children: [
                                  (0, n.jsxs)("div", {
                                    className: "text-center",
                                    children: [
                                      (0, n.jsx)("h3", {
                                        className:
                                          "sv-serif text-4xl font-semibold leading-tight text-[#7a1020] sm:text-5xl md:text-6xl",
                                        children: (0, n.jsx)(er, {
                                          text: "A Note From Us",
                                          delay: 0.4,
                                        }),
                                      }),
                                      (0, n.jsx)(p.E.p, {
                                        variants: $,
                                        className:
                                          "sv-serif mt-4 break-words text-center text-base italic leading-relaxed text-[#6b3a1f] md:text-lg",
                                        children:
                                          "We can't wait to celebrate this special day with you. Thank you for being part of our journey.",
                                      }),
                                      (0, n.jsx)("p", {
                                        className:
                                          "sv-serif mt-5 text-center text-xl font-bold uppercase tracking-[0.08em] text-[#6b3a1f]",
                                        children:
                                          "Your Presence Means the World to Us",
                                      }),
                                      (0, n.jsxs)(p.E.div, {
                                        "aria-hidden": !0,
                                        className:
                                          "mt-4 flex items-center justify-center gap-2",
                                        variants: {
                                          hidden: {},
                                          show: {
                                            transition: {
                                              staggerChildren: 0.12,
                                            },
                                          },
                                        },
                                        children: [
                                          (0, n.jsx)(p.E.span, {
                                            variants: et,
                                            className:
                                              "h-px w-24 origin-right bg-gradient-to-r from-transparent to-[#cfa964] md:w-40",
                                          }),
                                          (0, n.jsx)(tz, {}),
                                          (0, n.jsx)(p.E.span, {
                                            variants: et,
                                            className:
                                              "h-px w-24 origin-left bg-gradient-to-l from-transparent to-[#cfa964] md:w-40",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, n.jsxs)(p.E.div, {
                                    variants: $,
                                    children: [
                                      (0, n.jsx)(tZ, {
                                        htmlFor: "sv-rsvp-name",
                                        children: "Your name",
                                      }),
                                      (0, n.jsxs)("div", {
                                        className: "relative flex items-center",
                                        children: [
                                          (0, n.jsx)(t_.Z, {
                                            className:
                                              "pointer-events-none absolute left-5 h-6 w-6 text-[#6b3a1f]",
                                            "aria-hidden": !0,
                                          }),
                                          (0, n.jsx)("input", {
                                            id: "sv-rsvp-name",
                                            className: "".concat(_, " pl-14"),
                                            placeholder: "Full name",
                                            value: h,
                                            maxLength: 120,
                                            onChange: (e) => m(e.target.value),
                                            required: !0,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, n.jsxs)(p.E.fieldset, {
                                    variants: $,
                                    children: [
                                      (0, n.jsx)("legend", {
                                        className: "sr-only",
                                        children: "Will you attend?",
                                      }),
                                      (0, n.jsx)(tZ, {
                                        children: "Will you attend?",
                                      }),
                                      (0, n.jsx)("div", {
                                        className:
                                          "grid grid-cols-2 gap-3 md:gap-4",
                                        children: tO.map((e) => {
                                          let {
                                              value: t,
                                              Icon: a,
                                              title: s,
                                              note: i,
                                            } = e,
                                            r = x === t;
                                          return (0, n.jsxs)(
                                            p.E.button,
                                            {
                                              type: "button",
                                              "aria-pressed": r,
                                              onClick: () => u(t),
                                              whileHover: { y: -3 },
                                              whileTap: { scale: 0.96 },
                                              className:
                                                "relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border px-2 py-6 text-center transition-colors duration-300 ".concat(
                                                  r
                                                    ? "border-[#d9a99a] text-[#7a1020] shadow-[0_14px_30px_-14px_rgba(138,26,43,0.45)]"
                                                    : "border-[#e2c58f] bg-[#fffaf3] text-[#6b3a1f]",
                                                ),
                                              children: [
                                                r &&
                                                  (0, n.jsx)(p.E.span, {
                                                    layoutId: "sv-rsvp-choice",
                                                    "aria-hidden": !0,
                                                    className:
                                                      "absolute inset-0 bg-gradient-to-br from-[#fbe3df] to-[#f6d2cc]",
                                                    transition: {
                                                      type: "spring",
                                                      stiffness: 300,
                                                      damping: 30,
                                                    },
                                                  }),
                                                (0, n.jsx)(p.E.span, {
                                                  className:
                                                    "relative inline-flex",
                                                  animate:
                                                    r && !o
                                                      ? { scale: [1, 1.25, 1] }
                                                      : { scale: 1 },
                                                  transition: {
                                                    duration: 1.1,
                                                    repeat: r ? 1 / 0 : 0,
                                                    ease: "easeInOut",
                                                  },
                                                  children: (0, n.jsx)(a, {
                                                    className:
                                                      "h-9 w-9 text-[#8a1a2b]",
                                                    fill: r
                                                      ? "currentColor"
                                                      : "none",
                                                    "aria-hidden": !0,
                                                  }),
                                                }),
                                                (0, n.jsx)("span", {
                                                  className:
                                                    "sv-display relative text-xs uppercase leading-tight tracking-[0.2em] sm:text-sm",
                                                  children: s,
                                                }),
                                                (0, n.jsx)("span", {
                                                  className:
                                                    "sv-serif relative text-base italic text-[#6b4a3a] sm:text-lg",
                                                  children: i,
                                                }),
                                              ],
                                            },
                                            s,
                                          );
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, n.jsx)(d.M, {
                                    initial: !1,
                                    children:
                                      x &&
                                      s &&
                                      (0, n.jsxs)(
                                        p.E.div,
                                        {
                                          initial: { opacity: 0, height: 0 },
                                          animate: {
                                            opacity: 1,
                                            height: "auto",
                                          },
                                          exit: { opacity: 0, height: 0 },
                                          transition: {
                                            duration: 0.5,
                                            ease: g,
                                          },
                                          className: "overflow-hidden",
                                          children: [
                                            (0, n.jsx)(tZ, {
                                              id: "sv-rsvp-guests",
                                              children: "Number of guests",
                                            }),
                                            (0, n.jsxs)("div", {
                                              role: "group",
                                              "aria-labelledby":
                                                "sv-rsvp-guests",
                                              className:
                                                "flex items-center justify-between rounded-2xl border border-[#e2c58f] bg-[#fffaf3] py-2.5 pl-5 pr-3",
                                              children: [
                                                (0, n.jsxs)("span", {
                                                  className:
                                                    "flex items-center gap-3 whitespace-nowrap text-base text-[#9a8a7a] sm:text-lg",
                                                  children: [
                                                    (0, n.jsx)(tC.Z, {
                                                      className:
                                                        "h-6 w-6 shrink-0 text-[#6b3a1f]",
                                                      "aria-hidden": !0,
                                                    }),
                                                    "Including you",
                                                  ],
                                                }),
                                                (0, n.jsxs)("span", {
                                                  className:
                                                    "flex items-center gap-3",
                                                  children: [
                                                    (0, n.jsx)(p.E.button, {
                                                      type: "button",
                                                      "aria-label":
                                                        "Fewer guests",
                                                      className: C,
                                                      whileTap: { scale: 0.85 },
                                                      disabled: f <= 1,
                                                      onClick: () =>
                                                        v((e) =>
                                                          Math.max(1, e - 1),
                                                        ),
                                                      children: (0, n.jsx)(
                                                        tI.Z,
                                                        {
                                                          className: "h-4 w-4",
                                                        },
                                                      ),
                                                    }),
                                                    (0, n.jsx)(d.M, {
                                                      mode: "popLayout",
                                                      initial: !1,
                                                      children: (0, n.jsx)(
                                                        p.E.span,
                                                        {
                                                          "aria-live": "polite",
                                                          className:
                                                            "sv-serif w-8 text-center text-2xl text-[#6b3a1f]",
                                                          initial: {
                                                            y: -14,
                                                            opacity: 0,
                                                          },
                                                          animate: {
                                                            y: 0,
                                                            opacity: 1,
                                                          },
                                                          exit: {
                                                            y: 14,
                                                            opacity: 0,
                                                          },
                                                          transition: {
                                                            duration: 0.25,
                                                          },
                                                          children: f,
                                                        },
                                                        f,
                                                      ),
                                                    }),
                                                    (0, n.jsx)(p.E.button, {
                                                      type: "button",
                                                      "aria-label":
                                                        "More guests",
                                                      className: C,
                                                      whileTap: { scale: 0.85 },
                                                      disabled: f >= 12,
                                                      onClick: () =>
                                                        v((e) =>
                                                          Math.min(12, e + 1),
                                                        ),
                                                      children: (0, n.jsx)(
                                                        tS.Z,
                                                        {
                                                          className: "h-4 w-4",
                                                        },
                                                      ),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        "guests",
                                      ),
                                  }),
                                  (0, n.jsxs)(p.E.div, {
                                    variants: $,
                                    children: [
                                      (0, n.jsx)(tZ, {
                                        htmlFor: "sv-rsvp-message",
                                        children: "Blessings for the couple",
                                      }),
                                      (0, n.jsx)("textarea", {
                                        id: "sv-rsvp-message",
                                        className: _,
                                        rows: 4,
                                        maxLength: 500,
                                        placeholder: "Write your wishes…",
                                        value: b,
                                        onChange: (e) => y(e.target.value),
                                      }),
                                    ],
                                  }),
                                  (0, n.jsxs)(p.E.button, {
                                    type: "submit",
                                    variants: ea,
                                    whileHover: { scale: 1.02, y: -2 },
                                    whileTap: { scale: 0.98 },
                                    disabled: "sending" === w,
                                    className:
                                      "sv-display relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#d9b36a] bg-gradient-to-b from-[#94182c] to-[#6e0f1e] py-4 text-base uppercase tracking-[0.35em] text-[#fdf2e4] shadow-[0_16px_30px_-12px_rgba(110,15,30,0.6)] disabled:opacity-60",
                                    children: [
                                      (0, n.jsx)(eo, {}),
                                      (0, n.jsx)(tq.Z, {
                                        className: "h-5 w-5",
                                        "aria-hidden": !0,
                                      }),
                                      "sending" === w
                                        ? "Sending…"
                                        : "Send RSVP",
                                    ],
                                  }),
                                  "error" === w &&
                                    (0, n.jsx)("p", {
                                      role: "alert",
                                      className: "text-center text-sv-danger",
                                      children:
                                        N ||
                                        "Something went wrong. Please try again.",
                                    }),
                                ],
                              }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var tA = a(69811),
        tP = a(59002),
        tH = a(61598);
      let tX = [
        {
          key: "bride",
          title: "The Bride's Family",
          test: /\b(bride|bride's|vadhu|navri|mulgi)\b/i,
        },
        {
          key: "groom",
          title: "The Groom's Family",
          test: /\b(groom|groom's|var|navra|mulga)\b/i,
        },
      ];
      function tV(e) {
        let { c: t, i: a } = e,
          s = (0, tH.zy)(t.phone),
          i = (0, tH.Ah)(t.phone),
          r =
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sv-gold/70 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sv-gold sm:h-11 sm:w-11";
        return (0, n.jsxs)(p.E.li, {
          className:
            "sv-shadow-royal relative flex min-w-0 items-center gap-3 rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#fffdfa] to-[#f6eedd] p-3.5 sm:gap-4 sm:p-4",
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: T,
          transition: { duration: 0.8, delay: (a % 6) * 0.08, ease: g },
          whileHover: { y: -3 },
          children: [
            (0, n.jsx)("span", {
              "aria-hidden": !0,
              className:
                "sv-display relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3283a,#5e0f1c)] text-base text-[#f8e3b0] shadow-[0_0_0_2px_#d4af37,0_0_0_4px_#fffaf0] sm:h-14 sm:w-14",
              children:
                v(t.name || t.relation)
                  .split(/\s+/)
                  .filter(
                    (e) =>
                      e &&
                      !/^(shri|shree|smt\.?|sau\.?|mr\.?|mrs\.?|dr\.?)$/i.test(
                        e,
                      ),
                  )
                  .slice(0, 2)
                  .map((e) => {
                    var t, a;
                    return null !==
                      (a =
                        null === (t = e[0]) || void 0 === t
                          ? void 0
                          : t.toUpperCase()) && void 0 !== a
                      ? a
                      : "";
                  })
                  .join("") || "❁",
            }),
            (0, n.jsxs)("span", {
              className: "min-w-0 flex-1",
              children: [
                t.name &&
                  (0, n.jsx)("span", {
                    className:
                      "sv-display block text-base leading-snug text-sv-primary [overflow-wrap:anywhere] sm:text-lg",
                    children: t.name,
                  }),
                t.relation &&
                  (0, n.jsx)("span", {
                    className:
                      "sv-serif block text-base italic leading-snug text-sv-gold-deep",
                    children: t.relation,
                  }),
                t.phone &&
                  (s
                    ? (0, n.jsx)("a", {
                        href: s,
                        className:
                          "sv-serif mt-0.5 block whitespace-nowrap text-base tabular-nums tracking-wide text-sv-fg/80 hover:text-sv-primary",
                        children: (0, tH.RG)(t.phone),
                      })
                    : (0, n.jsx)("span", {
                        className:
                          "sv-serif mt-0.5 block text-base text-sv-fg/80",
                        children: t.phone,
                      })),
              ],
            }),
            (s || i) &&
              (0, n.jsxs)("span", {
                className: "flex shrink-0 gap-1.5 sm:gap-2",
                children: [
                  s &&
                    (0, n.jsx)("a", {
                      href: s,
                      "aria-label": "Call ".concat(t.name || t.phone),
                      className: "".concat(
                        r,
                        " bg-[radial-gradient(circle_at_35%_30%,#a3283a,#5e0f1c)] text-[#f8e3b0]",
                      ),
                      children: (0, n.jsx)(tA.Z, {
                        className: "h-[18px] w-[18px]",
                        "aria-hidden": !0,
                      }),
                    }),
                  i &&
                    (0, n.jsx)("a", {
                      href: i,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "WhatsApp ".concat(t.name || t.phone),
                      className: "".concat(
                        r,
                        " bg-[radial-gradient(circle_at_35%_30%,oklch(0.62_0.15_150),oklch(0.42_0.11_155))] text-white",
                      ),
                      children: (0, n.jsx)(tP.Z, {
                        className: "h-[18px] w-[18px]",
                        "aria-hidden": !0,
                      }),
                    }),
                ],
              }),
          ],
        });
      }
      function tB(e) {
        let { contacts: t = [], order: a } = e,
          s = t
            .map((e) => ({
              name: v(null == e ? void 0 : e.name),
              relation: v(null == e ? void 0 : e.relation),
              phone: v(null == e ? void 0 : e.phone),
            }))
            .filter((e) => e.name || e.phone);
        if (!s.length) return null;
        let i = (function (e, t) {
          let a = t.map((e) => ({
              ...tX.find((t) => t.key === e),
              people: [],
            })),
            s = { key: "other", title: "Family & Friends", people: [] };
          e.forEach((e) => {
            (a.find((t) => t.test.test(e.relation)) || s).people.push(e);
          });
          let i = a.filter((e) => e.people.length);
          return i.length
            ? s.people.length
              ? [...i, s]
              : i
            : [{ ...s, title: "" }];
        })(s, a);
        return (0, n.jsxs)("section", {
          className: "px-4 py-16 md:px-6 md:py-24",
          children: [
            (0, n.jsx)(ed, {
              kicker: "For any help or directions",
              children: "Get in Touch",
            }),
            (0, n.jsxs)(G, {
              className: "mx-auto max-w-5xl",
              children: [
                (0, n.jsx)("p", {
                  className:
                    "sv-serif mx-auto max-w-2xl px-2 text-center text-lg italic text-sv-primary/85 md:text-xl",
                  children:
                    "Have a question, need directions or help with travel? Our families are just a call away.",
                }),
                (0, n.jsx)("div", {
                  className:
                    "mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-12 md:gap-12 ".concat(
                      i.length > 1 ? "lg:grid-cols-2" : "",
                    ),
                  children: i.map((e) =>
                    (0, n.jsxs)(
                      "div",
                      {
                        className:
                          1 === i.length ? "mx-auto w-full max-w-3xl" : "",
                        children: [
                          e.title &&
                            (0, n.jsxs)("div", {
                              className: "mb-5 flex items-center gap-3",
                              children: [
                                (0, n.jsx)("span", {
                                  className:
                                    "h-px min-w-4 flex-1 bg-gradient-to-r from-transparent to-sv-gold/70",
                                }),
                                (0, n.jsx)("h3", {
                                  className:
                                    "sv-script text-center text-3xl text-sv-gold-deep md:text-4xl",
                                  children: e.title,
                                }),
                                (0, n.jsx)("span", {
                                  className:
                                    "h-px min-w-4 flex-1 bg-gradient-to-l from-transparent to-sv-gold/70",
                                }),
                              ],
                            }),
                          (0, n.jsx)("ul", {
                            className:
                              "grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2 ".concat(
                                i.length > 1
                                  ? "lg:grid-cols-[minmax(0,1fr)]"
                                  : "",
                              ),
                            children: e.people.map((e, t) =>
                              (0, n.jsx)(
                                tV,
                                { c: e, i: t },
                                ""
                                  .concat(e.name, "-")
                                  .concat(e.phone, "-")
                                  .concat(t),
                              ),
                            ),
                          }),
                        ],
                      },
                      e.key,
                    ),
                  ),
                }),
              ],
            }),
          ],
        });
      }
      var tL = a(74250);
      function tR(e) {
        let { coupleLine: t, dateLabel: a, hashtag: s } = e,
          i = v(s);
        return (0, n.jsx)(ep, {
          children: (0, n.jsxs)(p.E.div, {
            className: "text-center",
            initial: "hidden",
            whileInView: "show",
            viewport: T,
            transition: { staggerChildren: 0.2 },
            children: [
              (0, n.jsx)(p.E.p, {
                variants: K,
                className: "text-4xl text-sv-gold-deep lg:text-6xl",
                style: { fontFamily: "'Pinyon Script', cursive" },
                children: [
                    (0, n.jsx)("style", {
                    children:
                        "@import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap');",
                    }),
                    "We await your gracious presence",
                ],
                // children: "We await your gracious presence",
              }),
              (0, n.jsx)("h2", {
                className: "sv-display mt-3 break-words text-sv-primary",
                style: {
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "clamp(2.5rem, 5vw, 5rem)",
                    lineHeight: 1.2,
                },
                children: [
                    (0, n.jsx)("style", {
                    children:
                        "@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');",
                    }, "font"),
                    ...t.split(/\s*(&)\s*/).map((part, idx) =>
                    (0, n.jsx)(
                        "span",
                        {
                        className: "flex justify-center",
                        children: (0, n.jsx)(er, { text: part, delay: 0.5 + idx * 0.3 }),
                        },
                        idx
                    )
                    ),
                ],
                }),
              (0, n.jsx)("div", {
                className: "mt-4",
                children: (0, n.jsx)(ec, {}),
              }),
              a &&
                (0, n.jsx)(p.E.div, {
                  variants: $,
                  children: (0, n.jsx)(p.E.p, {
                    className:
                      "sv-display mt-4 tracking-widest text-sv-gold-deep",
                    animate: {
                      opacity: [0.6, 1, 0.6],
                      letterSpacing: ["0.1em", "0.18em", "0.1em"],
                    },
                    transition: {
                      duration: 5,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                      delay: 2.5,
                    },
                    children: a,
                  }),
                }),
              (0, n.jsx)(tL.ZP, {
                tag: i,
                as: p.E.p,
                variants: $,
                className:
                  "sv-display mt-3 text-sm font-bold tracking-[0.18em] text-sv-primary/80",
              }),
            ],
          }),
        });
      }
      function tY(e) {
        let { progress: t } = e,
          a = (0, eb.H)(t, [0, 0.05], [1, 0.5]);
        return (0, n.jsx)(p.E.div, {
          style: { opacity: a },
          className: "pointer-events-none fixed inset-0 z-40 overflow-hidden",
          "aria-hidden": !0,
          children: Array.from({ length: Z ? 6 : 14 }).map((e, t) =>
            (0, n.jsx)(
              "span",
              {
                className: "sv-petal absolute -top-8 text-lg text-sv-accent",
                style: {
                  left: "".concat((37 * t) % 100, "%"),
                  animationDuration: "".concat(12 + (t % 5) * 2, "s"),
                  animationDelay: "".concat(0.9 * t, "s"),
                },
                children: "✿",
              },
              t,
            ),
          ),
        });
      }
      var tG = a(20960),
        tJ = a(99852),
        tU = a(55804),
        tQ = a(72315),
        t$ = a(43769),
        tK = a(1437);
      function t0(e) {
        var t;
        let {
            content: a = {},
            settings: s = {},
            subdomain: i,
            isPreview: h = !1,
            wishes: m = [],
          } = e,
          [x, g] = (0, r.useState)(!1),
          { scrollY: b, scrollYProgress: y } = (0, l.v)(),
          N = (0, o.q)(y, { stiffness: 90, damping: 24, restDelta: 0.001 }),
          k = (0, r.useRef)(null);
        (0, r.useEffect)(() => {
          let e = setTimeout(M, 1e3);
          return () => clearTimeout(e);
        }, []);
        let E = (function (e) {
            let t = {};
            return (
              ["groom", "bride"].forEach((a) => {
                let s = (null == e ? void 0 : e[a]) || {},
                  i = v(s.firstName);
                t[a] = {
                  first: i || j[a].first,
                  full:
                    [i, v(s.lastName)].filter(Boolean).join(" ") || j[a].full,
                };
              }),
              t
            );
          })(a),
          _ = w(a),
          C = (0, tJ.eU)(a, i),
          I = (0, u.vX)(a.weddingDate, "long"),
          q = (0, u.Hb)((0, u.Br)(a.events), a.weddingDate),
          O =
            v(null == q ? void 0 : q.venueName) ||
            v(null == q ? void 0 : q.address)
              .split(",")
              .map((e) => e.trim())
              .filter(Boolean)
              .slice(0, 2)
              .join(", "),
          z = (a.events || []).map((e, t) => {
            let a = (0, u.ip)(e, t),
              s = (function (e, t) {
                let a = W.find((t) => {
                  let [a] = t;
                  return a.test(e || "");
                });
                return a ? a[1] : D[t % D.length];
              })(a.name, t),
              i = F[s],
              n = a.venueName || a.address,
              [r, l] = (function (e) {
                let t = v(e);
                return /\bonwards?\b/i.test(t)
                  ? [
                      t.replace(/\s*\bonwards?\b\.?/i, "").trim() || t,
                      "Onwards",
                    ]
                  : [t, ""];
              })(a.time),
              [o, c] = (function (e, t) {
                let a = v(e).split(/\s+/).filter(Boolean);
                return a.length >= 2
                  ? [a[0], a.slice(1).join(" ")]
                  : [a[0] || "Celebration", t.second];
              })(a.name, i),
              d = [
                {
                  key: "date",
                  label: "Date",
                  value: a.dateShort,
                  note: (function (e) {
                    if (!e) return "";
                    let t = new Date(e);
                    return Number.isNaN(t.getTime())
                      ? ""
                      : t.toLocaleDateString("en-IN", {
                          weekday: "long",
                          timeZone: "UTC",
                        });
                  })(null == e ? void 0 : e.date),
                },
                {
                  key: "time",
                  label: i.timeLabel || "Time",
                  value: r,
                  note: l,
                },
                {
                  key: "place",
                  label: "Venue",
                  value: n,
                  note:
                    a.venueName && a.address !== a.venueName ? a.address : "",
                  href: a.mapUrl,
                },
                {
                  key: "dress",
                  label: "Dress Code",
                  value: a.dressCode,
                  note: "",
                },
                {
                  key: "note",
                  label: "Note for guests",
                  value: a.note.length > 78 ? "" : a.note,
                  note: "",
                },
              ]
                .filter((e) => e.value)
                .map((e) => ({ ...e, board: S.boards[e.key] }));
            return {
              ...a,
              id:
                (null == e ? void 0 : e._id) ||
                "".concat(t, "-").concat(a.name),
              key: s,
              icon: v(null == e ? void 0 : e.icon) || i.icon,
              marathi: i.marathi,
              color: i.color,
              place: n,
              sign: {
                title: o,
                subtitle: c,
                details: d,
                longNote: a.note.length > 78 ? a.note : "",
              },
            };
          }),
          T = (function (e, t) {
            if (!e) return null;
            let a = new Date(e);
            if (Number.isNaN(a.getTime())) return null;
            let s = 0,
              i = 0,
              n = v(t).match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/i);
            if (n) {
              ((s = Number(n[1])), (i = Number(n[2] || 0)));
              let e = (n[3] || "").toLowerCase();
              ("pm" === e && s < 12 && (s += 12),
                "am" === e && 12 === s && (s = 0),
                (s > 23 || i > 59) && ((s = 0), (i = 0)));
            }
            return new Date(
              a.getUTCFullYear(),
              a.getUTCMonth(),
              a.getUTCDate(),
              s,
              i,
            ).getTime();
          })(a.weddingDate, a.weddingTime),
          A = "".concat(E[_[0]].first, " & ").concat(E[_[1]].first);
        return (0, n.jsx)(H, {
          value: b,
          children: (0, n.jsx)(c.A, {
            reducedMotion: "user",
            children: (0, n.jsxs)("main", {
              className:
                "sv-root sv-bg-page relative isolate min-h-screen overflow-x-clip",
              style: {
                "--sv-paper": "url(".concat(f("paper-texture.svg"), ")"),
              },
              children: [
                !h && i && (0, n.jsx)(tQ.Z, { subdomain: i }),
                (0, n.jsx)(d.M, {
                  children:
                    !x &&
                    (0, n.jsx)(ev, { names: E, order: _, onOpen: () => g(!0) }),
                }),
                x &&
                  (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(tY, { progress: y }),
                      (0, n.jsx)(p.E.div, {
                        style: { scaleX: Z ? y : N },
                        className:
                          "sv-bg-gold-grad fixed inset-x-0 top-0 z-50 h-1 origin-left",
                      }),
                      h &&
                        // (0, n.jsx)("div", {
                        //   className:
                        //     "sticky top-0 z-40 bg-[#8a1f2b]/95 py-1.5 text-center font-inter text-xs tracking-wide text-[#fdf2e4] shadow-sm backdrop-blur-md",
                        //   children: "PREVIEW — Shubh Vivah Template",
                        // }),
                      (0, n.jsx)(eS, {
                        sectionRef: k,
                        first: E[_[0]].first,
                        second: E[_[1]].first,
                        dateLabel: I,
                        placeLabel: O,
                      }),
                      !1 !== s.showCountdown &&
                        T &&
                        (0, n.jsx)(el, {
                          children: (0, n.jsx)(eW, { target: T }),
                        }),
                      (null === (t = a.scratchSection) || void 0 === t
                        ? void 0
                        : t.enabled) !== !1 &&
                        a.weddingDate &&
                        (0, n.jsx)("div", {
                          className: "px-4 pb-10",
                          children: (0, n.jsx)("div", {
                            className:
                              "sv-shadow-royal mx-auto max-w-2xl rounded-3xl border-2 border-[#d4af37]/60 bg-gradient-to-br from-[#fffdfa] via-[#fcf8f0] to-[#f6eedd] py-6",
                            children: (0, n.jsx)(tG.Z, {
                              subdomain: i,
                              weddingDate: a.weddingDate,
                              weddingTime: a.weddingTime,
                              scratchSection: a.scratchSection,
                              theme: t$.default.theme,
                            }),
                          }),
                        }),
                      (0, n.jsx)(el, {
                        children: (0, n.jsx)(eH, { content: a, names: E }),
                      }),
                      // (0, n.jsx)(el, {
                      //   children: (0, n.jsx)(e$, { content: a }),
                      // }),
                      (0, n.jsx)(el, {
                        children: (0, n.jsx)(eJ, { content: a }),
                      }),
                      z.length > 0 &&
                        (0, n.jsx)(el, {
                          children: (0, n.jsx)(tp, { events: z }),
                        }),
                      (0, n.jsx)(el, {
                        children: (0, n.jsx)(tb, {
                          gallery: a.gallery,
                          showGallery: !1 !== s.showGallery,
                        }),
                      }),
                      (0, n.jsx)(el, {
                        children: (0, n.jsx)(tk, {
                          events: a.events,
                          weddingDate: a.weddingDate,
                          weddingTime: a.weddingTime,
                        }),
                      }),
                      !1 !== s.showRsvp &&
                        (0, n.jsx)(el, {
                          children: (0, n.jsx)(tT, {
                            subdomain: i,
                            isPreview: h,
                            showGuestCount: !1 !== s.showGuestCount,
                            coupleLine: A,
                            dateLabel: I,
                          }),
                        }),
                      // !1 !== s.showWishes &&
                      //   (0, n.jsx)("div", {
                      //     className: "px-4 py-10",
                      //     children: (0, n.jsx)("div", {
                      //       className:
                      //         "sv-shadow-royal mx-auto max-w-3xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/60 bg-[#fffdfa]",
                      //       children: (0, n.jsx)(tU.Z, {
                      //         wishes: m,
                      //         theme: t$.default.theme,
                      //         showWishes: s.showWishes,
                      //         subdomain: i,
                      //         isPreview: h,
                      //       }),
                      //     }),
                      //   }),
                      // (0, n.jsx)(el, {
                      //   children: (0, n.jsx)(tB, {
                      //     contacts: a.contacts || [],
                      //     order: _,
                      //   }),
                      // }),
                      (0, n.jsx)(el, {
                        children: (0, n.jsx)(tR, {
                          coupleLine: A,
                          dateLabel: I,
                          hashtag: a.hashtag,
                        }),
                      }),
                      (0, n.jsx)(tK.Z, {}),
                    ],
                  }),
              ],
            }),
          }),
        });
      }
    },
    18223: function () {},
  },
]);
