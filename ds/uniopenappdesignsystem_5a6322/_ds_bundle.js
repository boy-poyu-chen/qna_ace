/* @ds-bundle: {"format":4,"namespace":"UniopenAppDesignSystem_5a6322","components":[],"sourceHashes":{"ui_kits/app/components-sa.jsx":"8b75350ddc51","ui_kits/app/components.jsx":"b9ca0a6bffeb","ui_kits/app/icons-data.js":"f24dd6b9d917","ui_kits/app/ios-frame.jsx":"d67eb3ffe562","ui_kits/app/screens-sa.jsx":"9a92a7a8411d","ui_kits/app/screens.jsx":"248cae6b1511"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.UniopenAppDesignSystem_5a6322 = window.UniopenAppDesignSystem_5a6322 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/app/components-sa.jsx
try { (() => {
// Components for uniopen UI kit — post bubbles, lists, chat, etc.
// Uses styles from colors_and_type.css (loaded in index.html).

// ── Post bubble (map pin) ─────────────────────────────────────
function PostBubble({
  kind = 'single',
  text,
  count,
  badge,
  variant = 'light',
  onClick,
  style = {}
}) {
  const isCluster = kind === 'cluster';
  const bg = isCluster ? 'var(--gt-purple-500)' : '#fff';
  const fg = isCluster ? '#fff' : 'var(--fg-primary)';
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      position: 'relative',
      width: 104,
      height: 104,
      borderRadius: '50%',
      background: bg,
      color: fg,
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: 10,
      boxSizing: 'border-box',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform 180ms cubic-bezier(.2,.8,.2,1)',
      ...style
    }
  }, badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -4,
      right: -2,
      fontFamily: 'var(--font-en)',
      fontWeight: 700,
      fontSize: 10,
      letterSpacing: '.08em',
      padding: '4px 8px',
      borderRadius: 999,
      background: badge === 'HOT' ? 'var(--gt-orange-500)' : badge === 'NEW' ? 'var(--gt-green-400)' : 'var(--gt-purple-500)',
      color: badge === 'NEW' ? '#111' : '#fff',
      boxShadow: 'var(--shadow-sm)'
    }
  }, badge), isCluster ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 34px/1 'Concert One', var(--font-en)"
    }
  }, count) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sys)',
      fontWeight: 700,
      fontSize: 11,
      lineHeight: 1.25,
      textAlign: 'center',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, text), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -8,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 0,
      height: 0,
      borderLeft: '9px solid transparent',
      borderRight: '9px solid transparent',
      borderTop: `10px solid ${isCluster ? '#7B5BE8' : '#fff'}`,
      filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.08))'
    }
  }));
}

// ── User avatar pin ───────────────────────────────────────────
function UserPin({
  color = 'linear-gradient(135deg,#C4B1FF,#714EFF)',
  initial = 'Y',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      background: color,
      border: '3px solid #fff',
      boxShadow: 'var(--shadow-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      font: '700 18px/1 var(--font-en)',
      ...style
    }
  }, initial);
}

// ── Circle avatar ─────────────────────────────────────────────
function Avatar({
  size = 40,
  initial,
  color = 'linear-gradient(135deg,#FFBA8C,#FF8A3D)',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      font: `700 ${Math.round(size * 0.38)}px/1 var(--font-en)`,
      flex: `0 0 ${size}px`,
      ...style
    }
  }, initial);
}

// ── Top bar (app headers) ─────────────────────────────────────
function TopBar({
  title,
  leading,
  trailing,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '58px 16px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(255,255,255,.95)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '0.5px solid var(--gt-neutral-200)'
    }
  }, /*#__PURE__*/React.createElement("div", null, leading), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 17px/1.2 var(--font-sys)',
      color: 'var(--fg-primary)',
      textAlign: 'center'
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.2 var(--font-sys)',
      color: 'var(--fg-secondary)',
      textAlign: 'center',
      marginTop: 2
    }
  }, sub)), /*#__PURE__*/React.createElement("div", null, trailing));
}

// ── Icon button (round, glassy) ───────────────────────────────
function IconButton({
  src,
  bg = '#fff',
  onClick,
  size = 40,
  alt = ''
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      border: 0,
      background: bg,
      boxShadow: 'var(--shadow-sm)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, typeof src === 'string' ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: 20,
      height: 20
    }
  }) : src);
}

// ── Filter chip row ───────────────────────────────────────────
function FilterChips({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      padding: '10px 16px',
      overflowX: 'auto'
    }
  }, options.map(opt => {
    const on = opt.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.id,
      onClick: () => onChange(opt.id),
      style: {
        flex: '0 0 auto',
        font: '700 13px/1 var(--font-sys)',
        padding: '10px 14px',
        borderRadius: 999,
        cursor: 'pointer',
        background: on ? 'var(--gt-green-100)' : '#fff',
        border: `1.5px solid ${on ? 'var(--gt-green-600)' : 'var(--gt-neutral-300)'}`,
        color: on ? 'var(--gt-green-800)' : 'var(--fg-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6
      }
    }, opt.icon && /*#__PURE__*/React.createElement("img", {
      src: opt.icon,
      style: {
        width: 14,
        height: 14
      }
    }), opt.label);
  }));
}

// ── List row (post preview / chat / notif) ───────────────────
function ListRow({
  avatar,
  title,
  subtitle,
  meta,
  badge,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 16px',
      borderBottom: '1px solid var(--gt-neutral-200)',
      cursor: onClick ? 'pointer' : 'default',
      background: '#fff'
    }
  }, avatar, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.25 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.35 var(--font-sys)',
      color: 'var(--fg-secondary)',
      marginTop: 2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 4
    }
  }, meta && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)'
    }
  }, meta), badge != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 10px/1 var(--font-en)',
      padding: '3px 7px',
      borderRadius: 999,
      background: 'var(--gt-red-600)',
      color: '#fff',
      minWidth: 16,
      textAlign: 'center'
    }
  }, badge)));
}

// ── Post card (feed item / focused post) ─────────────────────
function PostCard({
  author,
  time,
  badge,
  body,
  likes,
  comments,
  onLike,
  liked
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 16,
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: 36,
    initial: author[0],
    color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.2 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, author), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.2 var(--font-sys)',
      color: 'var(--fg-tertiary)',
      marginTop: 2
    }
  }, time)), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 10px/1 var(--font-en)',
      padding: '4px 8px',
      borderRadius: 999,
      letterSpacing: '.08em',
      background: badge === 'HOT' ? 'var(--gt-orange-500)' : 'var(--gt-green-400)',
      color: badge === 'HOT' ? '#fff' : '#111'
    }
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 15px/1.5 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      borderTop: '1px solid var(--gt-neutral-200)',
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onLike,
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: liked ? 'var(--gt-red-600)' : 'var(--fg-secondary)',
      font: '700 13px/1 var(--font-sys)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ICON('heart'),
    style: {
      width: 18,
      height: 18,
      filter: liked ? 'invert(33%) sepia(99%) saturate(3800%) hue-rotate(345deg) brightness(97%) contrast(100%)' : 'none'
    }
  }), likes), /*#__PURE__*/React.createElement("button", {
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--fg-secondary)',
      font: '700 13px/1 var(--font-sys)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ICON('chat'),
    style: {
      width: 18,
      height: 18
    }
  }), comments)));
}

// ── FAB (compose post) ───────────────────────────────────────
function ComposeFAB({
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      position: 'absolute',
      bottom: 110,
      right: 20,
      zIndex: 40,
      width: 60,
      height: 60,
      borderRadius: '50%',
      border: 0,
      background: 'var(--gt-green-400)',
      boxShadow: 'var(--shadow-accent)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14",
    stroke: "#111",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  })));
}

// ── Tab bar (bottom nav) ─────────────────────────────────────
function TabBar({
  value,
  onChange
}) {
  const tabs = [{
    id: 'home',
    label: '首頁',
    icon: 'location'
  }, {
    id: 'feed',
    label: '動態',
    icon: 'recommend'
  }, {
    id: 'chat',
    label: '訊息',
    icon: 'chat'
  }, {
    id: 'me',
    label: '我的',
    icon: 'heart'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 30,
      background: 'rgba(255,255,255,.95)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderTop: '0.5px solid var(--gt-neutral-200)',
      padding: '8px 0 28px',
      display: 'flex'
    }
  }, tabs.map(t => {
    const on = t.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onChange(t.id),
      style: {
        flex: 1,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        padding: '4px 0',
        color: on ? 'var(--gt-purple-600)' : 'var(--fg-tertiary)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: ICON(t.icon),
      style: {
        width: 24,
        height: 24,
        filter: on ? 'invert(29%) sepia(69%) saturate(5360%) hue-rotate(247deg) brightness(95%) contrast(103%)' : 'invert(62%) sepia(9%) saturate(0%) hue-rotate(240deg) brightness(96%) contrast(89%)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: '600 10px/1 var(--font-sys)'
      }
    }, t.label));
  }));
}

// ── Map background (placeholder, soft green/beige) ───────────
function MapBG({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: `
        radial-gradient(ellipse 600px 400px at 30% 30%, #E4EED8 0%, transparent 60%),
        radial-gradient(ellipse 500px 500px at 80% 70%, #F5EEDD 0%, transparent 55%),
        linear-gradient(180deg, #ECF2E4 0%, #E6EFD8 100%)`,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      opacity: 0.35
    },
    viewBox: "0 0 400 800",
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M-20,180 Q120,140 200,220 T420,260",
    stroke: "#fff",
    strokeWidth: "22",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-20,420 Q150,380 260,440 T420,500",
    stroke: "#fff",
    strokeWidth: "16",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M80,-20 Q130,200 90,420 T140,820",
    stroke: "#fff",
    strokeWidth: "14",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M300,-20 Q260,220 320,500 T280,820",
    stroke: "#fff",
    strokeWidth: "12",
    fill: "none"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0
    }
  }, children));
}

// ── Chat bubble ──────────────────────────────────────────────
function ChatBubble({
  mine,
  text,
  time
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: mine ? 'flex-end' : 'flex-start',
      padding: '4px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '72%',
      padding: '10px 14px',
      borderRadius: 20,
      background: mine ? 'var(--gt-purple-500)' : '#fff',
      color: mine ? '#fff' : 'var(--fg-primary)',
      boxShadow: mine ? 'none' : 'var(--shadow-xs)',
      borderBottomRightRadius: mine ? 6 : 20,
      borderBottomLeftRadius: mine ? 20 : 6,
      font: '400 15px/1.4 var(--font-sys)'
    }
  }, text, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1 var(--font-sys)',
      marginTop: 4,
      opacity: .7
    }
  }, time)));
}

// ── Segmented control ────────────────────────────────────────
function Segmented({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: 3,
      margin: '0 16px'
    }
  }, options.map(o => {
    const on = o.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      onClick: () => onChange(o.id),
      style: {
        flex: 1,
        padding: '8px 0',
        border: 0,
        borderRadius: 999,
        cursor: 'pointer',
        background: on ? '#fff' : 'transparent',
        boxShadow: on ? 'var(--shadow-xs)' : 'none',
        font: `${on ? 700 : 500} 13px/1 var(--font-sys)`,
        color: on ? 'var(--fg-primary)' : 'var(--fg-secondary)'
      }
    }, o.label);
  }));
}
Object.assign(window, {
  PostBubble,
  UserPin,
  Avatar,
  TopBar,
  IconButton,
  FilterChips,
  ListRow,
  PostCard,
  ComposeFAB,
  TabBar,
  MapBG,
  ChatBubble,
  Segmented
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/components-sa.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/components.jsx
try { (() => {
// Components for uniopen UI kit — post bubbles, lists, chat, etc.
// Uses styles from colors_and_type.css (loaded in index.html).

// ── Post bubble (map pin) ─────────────────────────────────────
function PostBubble({
  kind = 'single',
  text,
  count,
  badge,
  variant = 'light',
  onClick,
  style = {}
}) {
  const isCluster = kind === 'cluster';
  const bg = isCluster ? 'var(--gt-purple-500)' : '#fff';
  const fg = isCluster ? '#fff' : 'var(--fg-primary)';
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      position: 'relative',
      width: 104,
      height: 104,
      borderRadius: '50%',
      background: bg,
      color: fg,
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: 10,
      boxSizing: 'border-box',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform 180ms cubic-bezier(.2,.8,.2,1)',
      ...style
    }
  }, badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -4,
      right: -2,
      fontFamily: 'var(--font-en)',
      fontWeight: 700,
      fontSize: 10,
      letterSpacing: '.08em',
      padding: '4px 8px',
      borderRadius: 999,
      background: badge === 'HOT' ? 'var(--gt-orange-500)' : badge === 'NEW' ? 'var(--gt-green-400)' : 'var(--gt-purple-500)',
      color: badge === 'NEW' ? '#111' : '#fff',
      boxShadow: 'var(--shadow-sm)'
    }
  }, badge), isCluster ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 34px/1 'Concert One', var(--font-en)"
    }
  }, count) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sys)',
      fontWeight: 700,
      fontSize: 11,
      lineHeight: 1.25,
      textAlign: 'center',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, text), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -8,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 0,
      height: 0,
      borderLeft: '9px solid transparent',
      borderRight: '9px solid transparent',
      borderTop: `10px solid ${isCluster ? '#7B5BE8' : '#fff'}`,
      filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.08))'
    }
  }));
}

// ── User avatar pin ───────────────────────────────────────────
function UserPin({
  color = 'linear-gradient(135deg,#C4B1FF,#714EFF)',
  initial = 'Y',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      background: color,
      border: '3px solid #fff',
      boxShadow: 'var(--shadow-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      font: '700 18px/1 var(--font-en)',
      ...style
    }
  }, initial);
}

// ── Circle avatar ─────────────────────────────────────────────
function Avatar({
  size = 40,
  initial,
  color = 'linear-gradient(135deg,#FFBA8C,#FF8A3D)',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      font: `700 ${Math.round(size * 0.38)}px/1 var(--font-en)`,
      flex: `0 0 ${size}px`,
      ...style
    }
  }, initial);
}

// ── Top bar (app headers) ─────────────────────────────────────
function TopBar({
  title,
  leading,
  trailing,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '58px 16px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(255,255,255,.95)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '0.5px solid var(--gt-neutral-200)'
    }
  }, /*#__PURE__*/React.createElement("div", null, leading), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 17px/1.2 var(--font-sys)',
      color: 'var(--fg-primary)',
      textAlign: 'center'
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.2 var(--font-sys)',
      color: 'var(--fg-secondary)',
      textAlign: 'center',
      marginTop: 2
    }
  }, sub)), /*#__PURE__*/React.createElement("div", null, trailing));
}

// ── Icon button (round, glassy) ───────────────────────────────
function IconButton({
  src,
  bg = '#fff',
  onClick,
  size = 40,
  alt = ''
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      border: 0,
      background: bg,
      boxShadow: 'var(--shadow-sm)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, typeof src === 'string' ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: 20,
      height: 20
    }
  }) : src);
}

// ── Filter chip row ───────────────────────────────────────────
function FilterChips({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      padding: '10px 16px',
      overflowX: 'auto'
    }
  }, options.map(opt => {
    const on = opt.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.id,
      onClick: () => onChange(opt.id),
      style: {
        flex: '0 0 auto',
        font: '700 13px/1 var(--font-sys)',
        padding: '10px 14px',
        borderRadius: 999,
        cursor: 'pointer',
        background: on ? 'var(--gt-green-100)' : '#fff',
        border: `1.5px solid ${on ? 'var(--gt-green-600)' : 'var(--gt-neutral-300)'}`,
        color: on ? 'var(--gt-green-800)' : 'var(--fg-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6
      }
    }, opt.icon && /*#__PURE__*/React.createElement("img", {
      src: opt.icon,
      style: {
        width: 14,
        height: 14
      }
    }), opt.label);
  }));
}

// ── List row (post preview / chat / notif) ───────────────────
function ListRow({
  avatar,
  title,
  subtitle,
  meta,
  badge,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 16px',
      borderBottom: '1px solid var(--gt-neutral-200)',
      cursor: onClick ? 'pointer' : 'default',
      background: '#fff'
    }
  }, avatar, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.25 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.35 var(--font-sys)',
      color: 'var(--fg-secondary)',
      marginTop: 2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 4
    }
  }, meta && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)'
    }
  }, meta), badge != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 10px/1 var(--font-en)',
      padding: '3px 7px',
      borderRadius: 999,
      background: 'var(--gt-red-600)',
      color: '#fff',
      minWidth: 16,
      textAlign: 'center'
    }
  }, badge)));
}

// ── Post card (feed item / focused post) ─────────────────────
function PostCard({
  author,
  time,
  badge,
  body,
  likes,
  comments,
  onLike,
  liked
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: 16,
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: 36,
    initial: author[0],
    color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.2 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, author), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.2 var(--font-sys)',
      color: 'var(--fg-tertiary)',
      marginTop: 2
    }
  }, time)), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 10px/1 var(--font-en)',
      padding: '4px 8px',
      borderRadius: 999,
      letterSpacing: '.08em',
      background: badge === 'HOT' ? 'var(--gt-orange-500)' : 'var(--gt-green-400)',
      color: badge === 'HOT' ? '#fff' : '#111'
    }
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 15px/1.5 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      borderTop: '1px solid var(--gt-neutral-200)',
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onLike,
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: liked ? 'var(--gt-red-600)' : 'var(--fg-secondary)',
      font: '700 13px/1 var(--font-sys)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/heart.svg",
    style: {
      width: 18,
      height: 18,
      filter: liked ? 'invert(33%) sepia(99%) saturate(3800%) hue-rotate(345deg) brightness(97%) contrast(100%)' : 'none'
    }
  }), likes), /*#__PURE__*/React.createElement("button", {
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--fg-secondary)',
      font: '700 13px/1 var(--font-sys)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/chat.svg",
    style: {
      width: 18,
      height: 18
    }
  }), comments)));
}

// ── FAB (compose post) ───────────────────────────────────────
function ComposeFAB({
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      position: 'absolute',
      bottom: 110,
      right: 20,
      zIndex: 40,
      width: 60,
      height: 60,
      borderRadius: '50%',
      border: 0,
      background: 'var(--gt-green-400)',
      boxShadow: 'var(--shadow-accent)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14",
    stroke: "#111",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  })));
}

// ── Tab bar (bottom nav) ─────────────────────────────────────
function TabBar({
  value,
  onChange
}) {
  const tabs = [{
    id: 'home',
    label: '首頁',
    icon: 'location'
  }, {
    id: 'feed',
    label: '動態',
    icon: 'recommend'
  }, {
    id: 'chat',
    label: '訊息',
    icon: 'chat'
  }, {
    id: 'me',
    label: '我的',
    icon: 'heart'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 30,
      background: 'rgba(255,255,255,.95)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderTop: '0.5px solid var(--gt-neutral-200)',
      padding: '8px 0 28px',
      display: 'flex'
    }
  }, tabs.map(t => {
    const on = t.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onChange(t.id),
      style: {
        flex: 1,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        padding: '4px 0',
        color: on ? 'var(--gt-purple-600)' : 'var(--fg-tertiary)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: `../../assets/icons/${t.icon}.svg`,
      style: {
        width: 24,
        height: 24,
        filter: on ? 'invert(29%) sepia(69%) saturate(5360%) hue-rotate(247deg) brightness(95%) contrast(103%)' : 'invert(62%) sepia(9%) saturate(0%) hue-rotate(240deg) brightness(96%) contrast(89%)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: '600 10px/1 var(--font-sys)'
      }
    }, t.label));
  }));
}

// ── Map background (placeholder, soft green/beige) ───────────
function MapBG({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: `
        radial-gradient(ellipse 600px 400px at 30% 30%, #E4EED8 0%, transparent 60%),
        radial-gradient(ellipse 500px 500px at 80% 70%, #F5EEDD 0%, transparent 55%),
        linear-gradient(180deg, #ECF2E4 0%, #E6EFD8 100%)`,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      opacity: 0.35
    },
    viewBox: "0 0 400 800",
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M-20,180 Q120,140 200,220 T420,260",
    stroke: "#fff",
    strokeWidth: "22",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-20,420 Q150,380 260,440 T420,500",
    stroke: "#fff",
    strokeWidth: "16",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M80,-20 Q130,200 90,420 T140,820",
    stroke: "#fff",
    strokeWidth: "14",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M300,-20 Q260,220 320,500 T280,820",
    stroke: "#fff",
    strokeWidth: "12",
    fill: "none"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0
    }
  }, children));
}

// ── Chat bubble ──────────────────────────────────────────────
function ChatBubble({
  mine,
  text,
  time
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: mine ? 'flex-end' : 'flex-start',
      padding: '4px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '72%',
      padding: '10px 14px',
      borderRadius: 20,
      background: mine ? 'var(--gt-purple-500)' : '#fff',
      color: mine ? '#fff' : 'var(--fg-primary)',
      boxShadow: mine ? 'none' : 'var(--shadow-xs)',
      borderBottomRightRadius: mine ? 6 : 20,
      borderBottomLeftRadius: mine ? 20 : 6,
      font: '400 15px/1.4 var(--font-sys)'
    }
  }, text, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1 var(--font-sys)',
      marginTop: 4,
      opacity: .7
    }
  }, time)));
}

// ── Segmented control ────────────────────────────────────────
function Segmented({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: 3,
      margin: '0 16px'
    }
  }, options.map(o => {
    const on = o.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      onClick: () => onChange(o.id),
      style: {
        flex: 1,
        padding: '8px 0',
        border: 0,
        borderRadius: 999,
        cursor: 'pointer',
        background: on ? '#fff' : 'transparent',
        boxShadow: on ? 'var(--shadow-xs)' : 'none',
        font: `${on ? 700 : 500} 13px/1 var(--font-sys)`,
        color: on ? 'var(--fg-primary)' : 'var(--fg-secondary)'
      }
    }, o.label);
  }));
}
Object.assign(window, {
  PostBubble,
  UserPin,
  Avatar,
  TopBar,
  IconButton,
  FilterChips,
  ListRow,
  PostCard,
  ComposeFAB,
  TabBar,
  MapBG,
  ChatBubble,
  Segmented
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/icons-data.js
try { (() => {
// Auto-generated: uniopen icon set as inline data URIs (offline-safe).
window.UNIOPEN_ICONS = {
  "heart": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2227.743%22%20height%3D%2224.080%22%20viewBox%3D%220%200%2027.743%2024.080%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2019.751%202.87%20C%2021.601%202.87%2023.381%203.76%2024.291%205.68%20C%2025.941%209.14%2024.581%2015.07%2014.471%2021.04%20C%2014.291%2021.15%2014.081%2021.2%2013.881%2021.2%20C%2013.681%2021.2%2013.471%2021.15%2013.291%2021.04%20C%203.171%2015.08%201.821%209.15%203.471%205.69%20C%204.381%203.77%206.171%202.88%208.011%202.88%20C%2010.001%202.88%2012.071%203.92%2013.191%205.82%20C%2013.341%206.07%2013.611%206.2%2013.881%206.2%20C%2014.151%206.2%2014.421%206.07%2014.571%205.82%20C%2015.691%203.92%2017.751%202.88%2019.751%202.88%20M%2019.751%200%20C%2017.561%200%2015.481%200.81%2013.881%202.2%20C%2012.281%200.81%2010.201%200%208.011%200%20C%204.871%200%202.201%201.67%200.871%204.46%20C%20-0.459%207.25%20-0.259%2010.56%201.421%2013.76%20C%203.251%2017.24%206.751%2020.52%2011.821%2023.52%20C%2012.441%2023.89%2013.151%2024.08%2013.871%2024.08%20C%2014.591%2024.08%2015.301%2023.89%2015.921%2023.52%20C%2021.001%2020.52%2024.501%2017.24%2026.321%2013.76%20C%2028.001%2010.55%2028.201%207.25%2026.871%204.45%20C%2025.561%201.67%2022.891%200%2019.751%200%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3C%2Fsvg%3E",
  "chat": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226.321%22%20height%3D%2226.321%22%20viewBox%3D%220%200%2026.321%2026.321%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%207.915%2011.861%20C%207.197%2011.861%206.615%2012.443%206.615%2013.161%20L%206.615%2013.163%20C%206.615%2013.869%207.179%2014.446%207.884%2014.463%20L%207.887%2014.463%20C%208.232%2014.471%208.566%2014.342%208.815%2014.104%20C%209.065%2013.866%209.21%2013.539%209.218%2013.194%20L%209.218%2013.191%20C%209.226%2012.841%209.093%2012.503%208.848%2012.252%20C%208.603%2012.002%208.268%2011.861%207.918%2011.861%20L%207.915%2011.861%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2013.161%2011.861%20C%2012.443%2011.861%2011.861%2012.443%2011.861%2013.161%20L%2011.861%2013.163%20C%2011.861%2013.869%2012.424%2014.446%2013.13%2014.463%20L%2013.132%2014.463%20C%2013.477%2014.471%2013.811%2014.342%2014.061%2014.104%20C%2014.31%2013.866%2014.455%2013.538%2014.463%2013.194%20L%2014.463%2013.191%20C%2014.471%2012.841%2014.338%2012.503%2014.093%2012.252%20C%2013.849%2012.002%2013.513%2011.861%2013.163%2011.861%20L%2013.161%2011.861%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2018.406%2011.861%20C%2017.688%2011.861%2017.106%2012.443%2017.106%2013.161%20L%2017.106%2013.163%20C%2017.106%2013.869%2017.669%2014.446%2018.375%2014.463%20L%2018.377%2014.463%20C%2018.722%2014.471%2019.056%2014.342%2019.306%2014.104%20C%2019.555%2013.866%2019.7%2013.538%2019.708%2013.194%20L%2019.708%2013.191%20C%2019.716%2012.841%2019.583%2012.503%2019.338%2012.252%20C%2019.094%2012.002%2018.758%2011.861%2018.408%2011.861%20L%2018.406%2011.861%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%200%2013.161%20C%200%205.892%205.892%200%2013.161%200%20C%2020.429%200%2026.321%205.892%2026.321%2013.161%20C%2026.321%2020.429%2020.428%2026.321%2013.16%2026.321%20C%2010.798%2026.321%208.577%2025.697%206.658%2024.605%20L%203.728%2025.582%20L%203.703%2025.59%20L%203.66%2025.605%20C%203.379%2025.699%203.089%2025.795%202.844%2025.853%20C%202.604%2025.909%202.16%2025.994%201.684%2025.825%20C%201.132%2025.628%200.694%2025.192%200.496%2024.637%20C%200.327%2024.161%200.413%2023.716%200.469%2023.476%20C%200.527%2023.23%200.623%2022.94%200.718%2022.657%20L%200.732%2022.614%20L%200.733%2022.61%20L%201.716%2019.662%20C%200.624%2017.743%200%2015.523%200%2013.161%20Z%20M%2013.161%202.6%20C%207.328%202.6%202.6%207.328%202.6%2013.161%20C%202.6%2015.081%203.112%2016.879%204.005%2018.428%20L%204.009%2018.435%20L%204.028%2018.468%20C%204.096%2018.583%204.234%2018.817%204.303%2019.07%20C%204.367%2019.298%204.383%2019.514%204.369%2019.726%20C%204.351%2019.987%204.268%2020.232%204.224%2020.359%20L%204.213%2020.392%20L%203.356%2022.965%20L%205.928%2022.108%20L%205.962%2022.096%20C%206.085%2022.054%206.334%2021.969%206.595%2021.951%20C%206.823%2021.936%207.037%2021.959%207.251%2022.018%20C%207.504%2022.088%207.738%2022.225%207.854%2022.293%20L%207.887%2022.313%20L%207.893%2022.316%20C%209.442%2023.209%2011.239%2023.721%2013.16%2023.721%20C%2018.993%2023.721%2023.721%2018.993%2023.721%2013.161%20C%2023.721%207.328%2018.993%202.6%2013.161%202.6%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "location": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2225.106%22%20height%3D%2228.707%22%20viewBox%3D%220%200%2025.106%2028.707%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2012.553%206.302%20C%209.101%206.302%206.302%209.101%206.302%2012.553%20C%206.302%2016.006%209.101%2018.805%2012.553%2018.805%20C%2016.006%2018.805%2018.805%2016.006%2018.805%2012.553%20C%2018.805%209.101%2016.006%206.302%2012.553%206.302%20Z%20M%208.902%2012.553%20C%208.902%2010.537%2010.537%208.902%2012.553%208.902%20C%2014.57%208.902%2016.205%2010.537%2016.205%2012.553%20C%2016.205%2014.57%2014.57%2016.205%2012.553%2016.205%20C%2010.537%2016.205%208.902%2014.57%208.902%2012.553%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3Cpath%20d%3D%22M%2011.822%2028.482%20L%2011.821%2028.481%20L%2011.818%2028.48%20L%2011.81%2028.474%20L%2011.782%2028.455%20C%2011.758%2028.438%2011.724%2028.415%2011.68%2028.384%20C%2011.592%2028.322%2011.466%2028.233%2011.306%2028.117%20C%2010.986%2027.885%2010.533%2027.547%209.991%2027.121%20C%208.909%2026.269%207.46%2025.053%206.007%2023.6%20C%204.559%2022.151%203.076%2020.438%201.948%2018.589%20C%200.827%2016.75%200%2014.683%200%2012.553%20C%200%205.508%205.894%200%2012.553%200%20C%2019.212%200%2025.106%205.508%2025.106%2012.553%20C%2025.106%2014.683%2024.279%2016.75%2023.158%2018.589%20C%2022.03%2020.438%2020.548%2022.151%2019.099%2023.6%20C%2017.646%2025.053%2016.198%2026.269%2015.115%2027.121%20C%2014.573%2027.547%2014.12%2027.885%2013.8%2028.117%20C%2013.64%2028.233%2013.514%2028.322%2013.426%2028.384%20C%2013.382%2028.415%2013.348%2028.438%2013.324%2028.455%20L%2013.296%2028.474%20L%2013.288%2028.48%20L%2013.286%2028.481%20L%2013.285%2028.482%20C%2012.844%2028.782%2012.263%2028.782%2011.822%2028.482%20Z%20M%2012.553%202.6%20C%207.28%202.6%202.6%206.994%202.6%2012.553%20C%202.6%2014.024%203.18%2015.615%204.168%2017.236%20C%205.151%2018.847%206.481%2020.397%207.846%2021.762%20C%209.206%2023.122%2010.571%2024.269%2011.599%2025.077%20C%2011.967%2025.367%2012.29%2025.612%2012.553%2025.807%20C%2012.816%2025.612%2013.139%2025.367%2013.508%2025.077%20C%2014.535%2024.269%2015.9%2023.122%2017.26%2021.762%20C%2018.625%2020.397%2019.955%2018.847%2020.938%2017.236%20C%2021.927%2015.615%2022.506%2014.024%2022.506%2012.553%20C%2022.506%206.994%2017.827%202.6%2012.553%202.6%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "camera": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2227.381%22%20height%3D%2223.328%22%20viewBox%3D%220%200%2027.381%2023.328%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2013.69%208.338%20C%2010.691%208.338%208.26%2010.769%208.26%2013.768%20C%208.26%2016.767%2010.691%2019.198%2013.69%2019.198%20C%2016.689%2019.198%2019.121%2016.767%2019.121%2013.768%20C%2019.121%2010.769%2016.689%208.338%2013.69%208.338%20Z%20M%2010.86%2013.768%20C%2010.86%2012.205%2012.127%2010.938%2013.69%2010.938%20C%2015.253%2010.938%2016.521%2012.205%2016.521%2013.768%20C%2016.521%2015.331%2015.253%2016.598%2013.69%2016.598%20C%2012.127%2016.598%2010.86%2015.331%2010.86%2013.768%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3Cpath%20d%3D%22M%2019.577%202.57%20C%2018.988%201.16%2017.657%200.201%2016.134%200.089%20C%2014.532%20-0.03%2012.848%20-0.029%2011.247%200.089%20C%209.725%200.201%208.392%201.159%207.804%202.57%20C%207.563%203.211%207.446%203.929%207.417%204.208%20L%205.655%204.208%20C%204.927%204.208%204.304%204.208%203.791%204.25%20C%203.252%204.294%202.721%204.39%202.213%204.65%20C%201.45%205.038%200.83%205.658%200.442%206.421%20C%200.183%206.929%200.086%207.459%200.042%207.999%20C%200%208.512%200%209.135%200%209.863%20L%200%2017.674%20C%200%2018.402%200%2019.025%200.042%2019.537%20C%200.086%2020.076%200.183%2020.606%200.442%2021.114%20C%200.83%2021.876%201.449%2022.497%202.213%2022.887%20C%202.721%2023.146%203.251%2023.242%203.79%2023.287%20C%204.302%2023.328%204.924%2023.328%205.651%2023.328%20L%2021.73%2023.328%20C%2022.457%2023.328%2023.079%2023.328%2023.591%2023.286%20C%2024.129%2023.242%2024.659%2023.146%2025.167%2022.887%20C%2025.93%2022.498%2026.551%2021.877%2026.939%2021.114%20C%2027.198%2020.606%2027.295%2020.077%2027.339%2019.538%20C%2027.381%2019.026%2027.381%2018.404%2027.381%2017.678%20L%2027.381%209.858%20C%2027.381%209.132%2027.381%208.509%2027.339%207.998%20C%2027.295%207.459%2027.198%206.929%2026.939%206.421%20C%2026.55%205.657%2025.928%205.037%2025.167%204.65%20C%2024.659%204.391%2024.129%204.294%2023.589%204.25%20C%2023.077%204.208%2022.454%204.208%2021.726%204.208%20L%2019.964%204.208%20C%2019.98%203.631%2019.754%202.994%2019.577%202.57%20Z%20M%2011.439%202.682%20C%2012.912%202.573%2014.468%202.573%2015.943%202.682%20C%2016.49%202.722%2016.967%203.066%2017.177%203.571%20C%2017.269%203.791%2017.332%203.971%2017.363%204.115%20C%2017.385%204.218%2017.256%204.212%2017.178%204.209%20C%2017.166%204.208%2017.155%204.208%2017.147%204.208%20L%2010.233%204.208%20C%2010.225%204.208%2010.214%204.208%2010.202%204.209%20C%2010.125%204.212%209.996%204.218%2010.018%204.114%20C%2010.049%203.972%2010.112%203.79%2010.203%203.571%20C%2010.414%203.066%2010.891%202.722%2011.439%202.682%20Z%20M%2021.676%206.808%20C%2022.468%206.808%2022.984%206.809%2023.378%206.841%20C%2023.756%206.872%2023.906%206.925%2023.986%206.966%20C%2024.261%207.106%2024.484%207.329%2024.623%207.601%20C%2024.664%207.681%2024.717%207.831%2024.748%208.209%20C%2024.78%208.603%2024.781%209.118%2024.781%209.909%20L%2024.781%2017.627%20C%2024.781%2018.418%2024.78%2018.933%2024.748%2019.326%20C%2024.717%2019.704%2024.664%2019.853%2024.623%2019.934%20C%2024.483%2020.207%2024.26%2020.431%2023.986%2020.57%20C%2023.906%2020.611%2023.756%2020.664%2023.379%2020.695%20C%2022.986%2020.727%2022.471%2020.728%2021.68%2020.728%20L%205.701%2020.728%20C%204.91%2020.728%204.395%2020.727%204.002%2020.695%20C%203.623%2020.664%203.474%2020.611%203.393%2020.57%20C%203.121%2020.432%202.898%2020.209%202.758%2019.934%20C%202.717%2019.853%202.664%2019.703%202.633%2019.325%20C%202.601%2018.931%202.6%2018.416%202.6%2017.623%20L%202.6%209.913%20C%202.6%209.121%202.601%208.605%202.633%208.211%20C%202.664%207.832%202.717%207.682%202.758%207.601%20C%202.898%207.328%203.12%207.105%203.393%206.966%20C%203.474%206.925%203.624%206.872%204.003%206.841%20C%204.397%206.809%204.913%206.808%205.706%206.808%20L%2021.676%206.808%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "emoji": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226.362%22%20height%3D%2226.362%22%20viewBox%3D%220%200%2026.362%2026.362%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2023.762%2013.181%20C%2023.762%2019.024%2019.024%2023.762%2013.181%2023.762%20C%207.337%2023.762%202.6%2019.024%202.6%2013.181%20C%202.6%207.337%207.337%202.6%2013.181%202.6%20C%2019.024%202.6%2023.762%207.337%2023.762%2013.181%20Z%20M%2026.362%2013.181%20C%2026.362%2020.46%2020.46%2026.362%2013.181%2026.362%20C%205.901%2026.362%200%2020.46%200%2013.181%20C%200%205.901%205.901%200%2013.181%200%20C%2020.46%200%2026.362%205.901%2026.362%2013.181%20Z%20M%209.395%2012.138%20C%2010.069%2012.138%2010.616%2011.592%2010.616%2010.917%20C%2010.616%2010.242%2010.069%209.695%209.395%209.695%20C%208.72%209.695%208.173%2010.242%208.173%2010.917%20C%208.173%2011.592%208.72%2012.138%209.395%2012.138%20Z%20M%2018.188%2010.917%20C%2018.188%2011.592%2017.642%2012.138%2016.967%2012.138%20C%2016.292%2012.138%2015.745%2011.592%2015.745%2010.917%20C%2015.745%2010.242%2016.292%209.695%2016.967%209.695%20C%2017.642%209.695%2018.188%2010.242%2018.188%2010.917%20Z%20M%2010.107%2014.708%20L%209.12%2013.863%20L%207.428%2015.837%20L%208.415%2016.683%20C%209.594%2017.693%2011.339%2018.258%2013.181%2018.258%20C%2015.023%2018.258%2016.768%2017.693%2017.947%2016.683%20L%2018.934%2015.837%20L%2017.242%2013.863%20L%2016.255%2014.708%20C%2015.644%2015.231%2014.544%2015.658%2013.181%2015.658%20C%2011.818%2015.658%2010.717%2015.231%2010.107%2014.708%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "emoji_filled": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226.362%22%20height%3D%2226.362%22%20viewBox%3D%220%200%2026.362%2026.362%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2013.181%2026.362%20C%2020.46%2026.362%2026.362%2020.46%2026.362%2013.181%20C%2026.362%205.901%2020.46%200%2013.181%200%20C%205.901%200%200%205.901%200%2013.181%20C%200%2020.46%205.901%2026.362%2013.181%2026.362%20Z%20M%2010.616%2010.917%20C%2010.616%2011.592%2010.069%2012.138%209.395%2012.138%20C%208.72%2012.138%208.173%2011.592%208.173%2010.917%20C%208.173%2010.242%208.72%209.695%209.395%209.695%20C%2010.069%209.695%2010.616%2010.242%2010.616%2010.917%20Z%20M%2016.967%2012.138%20C%2017.642%2012.138%2018.188%2011.592%2018.188%2010.917%20C%2018.188%2010.242%2017.642%209.695%2016.967%209.695%20C%2016.292%209.695%2015.745%2010.242%2015.745%2010.917%20C%2015.745%2011.592%2016.292%2012.138%2016.967%2012.138%20Z%20M%209.12%2013.863%20L%2010.107%2014.708%20C%2010.717%2015.231%2011.818%2015.658%2013.181%2015.658%20C%2014.544%2015.658%2015.644%2015.231%2016.255%2014.708%20L%2017.242%2013.863%20L%2018.934%2015.837%20L%2017.947%2016.683%20C%2016.768%2017.693%2015.023%2018.258%2013.181%2018.258%20C%2011.338%2018.258%209.593%2017.693%208.415%2016.683%20L%207.428%2015.837%20L%209.12%2013.863%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "recommend": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2227.353%22%20height%3D%2223.297%22%20viewBox%3D%220%200%2027.353%2023.297%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2017.122%203.682%20C%2017.505%200.305%2013.151%20-1.376%2011.165%201.382%20L%207.375%206.647%20C%206.97%207.209%206.753%207.883%206.753%208.575%20L%206.753%2019.93%20C%206.753%2021.753%208.23%2023.23%2010.053%2023.23%20L%2020.277%2023.23%20C%2021.578%2023.23%2022.757%2022.466%2023.289%2021.279%20L%2026.951%2013.104%20C%2027.216%2012.513%2027.353%2011.873%2027.353%2011.226%20C%2027.353%208.688%2025.295%206.63%2022.757%206.63%20L%2016.788%206.63%20L%2017.122%203.682%20Z%20M%2013.275%202.901%20C%2013.697%202.316%2014.62%202.673%2014.539%203.389%20L%2014.041%207.784%20C%2013.999%208.152%2014.116%208.52%2014.363%208.796%20C%2014.61%209.072%2014.962%209.23%2015.333%209.23%20L%2022.757%209.23%20C%2023.859%209.23%2024.753%2010.123%2024.753%2011.226%20C%2024.753%2011.507%2024.693%2011.785%2024.578%2012.041%20L%2020.916%2020.216%20C%2020.803%2020.468%2020.553%2020.63%2020.277%2020.63%20L%2010.053%2020.63%20C%209.666%2020.63%209.353%2020.317%209.353%2019.93%20L%209.353%208.575%20C%209.353%208.428%209.399%208.285%209.485%208.166%20L%2013.275%202.901%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3Cpath%20d%3D%22M%200%207.119%20C%200%207.119%200%208.014%200%209.119%20L%200%2021.297%20C%200%2022.401%200%2023.297%200%2023.297%20L%202.419%2023.297%20C%203.523%2023.297%204.419%2022.401%204.419%2021.297%20L%204.419%209.119%20C%204.419%208.014%203.523%207.119%202.419%207.119%20L%200%207.119%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3C%2Fsvg%3E",
  "recommend_filled": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2227.353%22%20height%3D%2223.518%22%20viewBox%3D%220%200%2027.353%2023.518%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2016.822%202.907%20C%2016.921%200.179%2013.456%20-1.062%2011.799%201.107%20L%207.43%206.825%20C%206.991%207.4%206.753%208.104%206.753%208.828%20L%206.753%2020.152%20C%206.753%2021.974%208.23%2023.452%2010.053%2023.452%20L%2020.277%2023.452%20C%2021.578%2023.452%2022.757%2022.688%2023.289%2021.501%20L%2026.951%2013.326%20C%2027.216%2012.735%2027.353%2012.095%2027.353%2011.447%20C%2027.353%208.909%2025.295%206.852%2022.757%206.852%20L%2016.68%206.852%20L%2016.822%202.907%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3Cpath%20d%3D%22M%200%207.341%20C%200%207.341%200%208.236%200%209.341%20L%200%2021.518%20C%200%2022.623%200%2023.518%200%2023.518%20L%202.419%2023.518%20C%203.523%2023.518%204.419%2022.623%204.419%2021.518%20L%204.419%209.341%20C%204.419%208.236%203.523%207.341%202.419%207.341%20L%200%207.341%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3C%2Fsvg%3E",
  "discount": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224.197%22%20height%3D%2225.993%22%20viewBox%3D%220%200%2024.197%2025.993%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2010.226%205.454%20C%2010.403%205.299%2010.598%205.162%2010.809%205.046%20L%2019.207%200.411%20C%2019.695%200.141%2020.244%200%2020.801%200%20L%2020.897%200%20C%2022.719%200%2024.197%201.477%2024.197%203.3%20L%2024.197%2018.969%20C%2024.197%2020.791%2022.719%2022.269%2020.897%2022.269%20L%2020.801%2022.269%20C%2020.244%2022.269%2019.695%2022.127%2019.207%2021.858%20L%2010.809%2017.223%20C%2010.658%2017.14%2010.515%2017.046%2010.382%2016.942%20L%2010.382%2023.693%20C%2010.382%2024.963%209.352%2025.993%208.082%2025.993%20L%205.82%2025.993%20C%204.55%2025.993%203.52%2024.963%203.52%2023.693%20L%203.52%2016.508%20C%201.469%2015.777%200%2013.817%200%2011.514%20L%200%2010.754%20C%200%207.827%202.373%205.454%205.3%205.454%20L%2010.226%205.454%20Z%20M%2020.463%202.687%20C%2020.567%202.63%2020.683%202.6%2020.801%202.6%20L%2020.897%202.6%20C%2021.283%202.6%2021.597%202.913%2021.597%203.3%20L%2021.597%2018.969%20C%2021.597%2019.355%2021.283%2019.669%2020.897%2019.669%20L%2020.801%2019.669%20C%2020.683%2019.669%2020.567%2019.639%2020.463%2019.581%20L%2012.065%2014.947%20C%2011.847%2014.826%2011.709%2014.599%2011.703%2014.351%20L%2011.703%207.917%20C%2011.709%207.669%2011.847%207.442%2012.065%207.322%20L%2020.463%202.687%20Z%20M%209.103%208.054%20L%205.3%208.054%20C%203.809%208.054%202.6%209.263%202.6%2010.754%20L%202.6%2011.514%20C%202.6%2012.997%203.794%2014.2%205.273%2014.214%20L%209.082%2014.214%20L%209.1%2014.214%20L%209.103%2014.214%20L%209.103%208.054%20Z%20M%207.782%2016.814%20L%206.12%2016.814%20L%206.12%2023.393%20L%207.782%2023.393%20L%207.782%2016.814%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "discount_filled": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224.197%22%20height%3D%2225.993%22%20viewBox%3D%220%200%2024.197%2025.993%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2010.226%205.454%20C%2010.403%205.299%2010.598%205.162%2010.809%205.046%20L%2019.207%200.411%20C%2019.695%200.141%2020.244%200%2020.801%200%20L%2020.897%200%20C%2022.719%200%2024.197%201.477%2024.197%203.3%20L%2024.197%2018.969%20C%2024.197%2020.791%2022.719%2022.269%2020.897%2022.269%20L%2020.801%2022.269%20C%2020.244%2022.269%2019.695%2022.127%2019.207%2021.858%20L%2010.809%2017.223%20C%2010.658%2017.14%2010.515%2017.046%2010.382%2016.942%20L%2010.382%2023.693%20C%2010.382%2024.963%209.352%2025.993%208.082%2025.993%20L%205.82%2025.993%20C%204.55%2025.993%203.52%2024.963%203.52%2023.693%20L%203.52%2016.508%20C%201.469%2015.777%200%2013.817%200%2011.514%20L%200%2010.754%20C%200%207.827%202.373%205.454%205.3%205.454%20L%2010.226%205.454%20Z%20M%207.782%2016.814%20L%206.12%2016.814%20L%206.12%2023.393%20L%207.782%2023.393%20L%207.782%2016.814%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "send": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226.789%22%20height%3D%2226.788%22%20viewBox%3D%220%200%2026.789%2026.788%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2024.039%202.636%20C%2023.739%202.699%2023.328%202.824%2022.667%203.027%20L%204.589%208.59%20C%203.754%208.846%203.212%209.014%202.84%209.166%20C%202.764%209.197%202.704%209.224%202.659%209.246%20C%202.7%209.275%202.754%209.311%202.824%209.354%20C%203.167%209.565%203.673%209.82%204.454%2010.21%20L%2011.311%2013.639%20L%2016.474%208.476%20L%2018.313%2010.314%20L%2013.15%2015.477%20L%2016.578%2022.334%20C%2016.969%2023.114%2017.224%2023.621%2017.435%2023.964%20C%2017.478%2024.034%2017.514%2024.088%2017.543%2024.129%20C%2017.565%2024.084%2017.591%2024.024%2017.622%2023.949%20C%2017.774%2023.576%2017.942%2023.034%2018.198%2022.2%20L%2023.761%204.122%20C%2023.763%204.114%2023.766%204.106%2023.768%204.099%20C%2023.968%203.45%2024.091%203.046%2024.153%202.749%20C%2024.165%202.692%2024.173%202.646%2024.178%202.61%20C%2024.142%202.616%2024.096%202.624%2024.039%202.636%20Z%20M%2010.596%2016.191%20C%2010.593%2016.189%2010.588%2016.187%2010.583%2016.184%20C%2010.539%2016.16%2010.477%2016.129%2010.354%2016.067%20L%203.241%2012.51%20C%202.527%2012.153%201.915%2011.847%201.461%2011.568%20C%201.038%2011.308%200.472%2010.912%200.203%2010.265%20C%20-0.127%209.47%20-0.051%208.566%200.404%207.837%20C%200.775%207.242%201.399%206.945%201.86%206.758%20C%202.353%206.557%203.008%206.356%203.772%206.121%20L%2021.954%200.526%20C%2022.545%200.344%2023.072%200.182%2023.504%200.091%20C%2023.935%200.001%2024.503%20-0.075%2025.074%200.134%20C%2025.807%200.403%2026.385%200.981%2026.654%201.714%20C%2026.864%202.285%2026.788%202.853%2026.697%203.284%20C%2026.607%203.715%2026.445%204.241%2026.263%204.83%20L%2026.247%204.885%20C%2026.244%204.893%2026.242%204.9%2026.239%204.908%20L%2020.666%2023.021%20C%2020.432%2023.782%2020.231%2024.436%2020.031%2024.928%20C%2019.843%2025.388%2019.546%2026.012%2018.952%2026.384%20C%2018.224%2026.839%2017.32%2026.916%2016.524%2026.585%20C%2015.877%2026.317%2015.481%2025.75%2015.22%2025.327%20C%2014.941%2024.873%2014.634%2024.259%2014.276%2023.544%20L%2010.73%2016.45%20C%2010.666%2016.322%2010.633%2016.257%2010.608%2016.211%20C%2010.603%2016.202%2010.599%2016.196%2010.596%2016.191%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "video": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230.100%22%20height%3D%2219.100%22%20viewBox%3D%220%200%2030.100%2019.100%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%202.6%204.05%20C%202.6%203.249%203.249%202.6%204.05%202.6%20L%2017.8%202.6%20C%2018.601%202.6%2019.25%203.249%2019.25%204.05%20L%2019.25%207.465%20C%2019.25%207.481%2019.25%207.497%2019.25%207.512%20L%2019.25%2010.905%20C%2019.25%2010.917%2019.25%2010.93%2019.25%2010.943%20L%2019.25%2015.05%20C%2019.25%2015.851%2018.601%2016.5%2017.8%2016.5%20L%204.05%2016.5%20C%203.249%2016.5%202.6%2015.851%202.6%2015.05%20L%202.6%204.05%20Z%20M%2021.85%2013.354%20L%2021.85%2015.05%20C%2021.85%2017.287%2020.037%2019.1%2017.8%2019.1%20L%204.05%2019.1%20C%201.813%2019.1%200%2017.287%200%2015.05%20L%200%204.05%20C%200%201.813%201.813%200%204.05%200%20L%2017.8%200%20C%2020.037%200%2021.85%201.813%2021.85%204.05%20L%2021.85%205.224%20L%2027.111%202.154%20C%2027.413%201.978%2027.756%201.885%2028.106%201.884%20C%2028.455%201.882%2028.799%201.973%2029.103%202.148%20C%2029.406%202.322%2029.658%202.573%2029.833%202.876%20C%2030.008%203.178%2030.1%203.522%2030.1%203.871%20L%2030.1%2015.141%20C%2030.1%2015.5%2030.002%2015.854%2029.817%2016.162%20C%2029.633%2016.47%2029.368%2016.723%2029.051%2016.893%20C%2028.734%2017.062%2028.377%2017.143%2028.018%2017.126%20C%2027.658%2017.108%2027.311%2016.994%2027.011%2016.795%20L%2021.85%2013.354%20Z%20M%2021.85%2010.229%20L%2027.5%2013.996%20L%2027.5%204.938%20L%2021.85%208.234%20L%2021.85%2010.229%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "stop": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2219.545%22%20height%3D%2226.293%22%20viewBox%3D%220%200%2019.545%2026.293%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%203.3%200%20C%201.477%200%200%201.477%200%203.3%20L%200%2022.993%20C%200%2024.816%201.477%2026.293%203.3%2026.293%20L%204.498%2026.293%20C%206.321%2026.293%207.798%2024.816%207.798%2022.993%20L%207.798%203.3%20C%207.798%201.477%206.321%200%204.498%200%20L%203.3%200%20Z%20M%202.6%203.3%20C%202.6%202.913%202.913%202.6%203.3%202.6%20L%204.498%202.6%20C%204.885%202.6%205.198%202.913%205.198%203.3%20L%205.198%2022.993%20C%205.198%2023.38%204.885%2023.693%204.498%2023.693%20L%203.3%2023.693%20C%202.913%2023.693%202.6%2023.38%202.6%2022.993%20L%202.6%203.3%20Z%20M%2015.047%200%20C%2013.224%200%2011.747%201.477%2011.747%203.3%20L%2011.747%2022.993%20C%2011.747%2024.816%2013.224%2026.293%2015.047%2026.293%20L%2016.245%2026.293%20C%2018.068%2026.293%2019.545%2024.816%2019.545%2022.993%20L%2019.545%203.3%20C%2019.545%201.477%2018.068%200%2016.245%200%20L%2015.047%200%20Z%20M%2014.347%203.3%20C%2014.347%202.913%2014.66%202.6%2015.047%202.6%20L%2016.245%202.6%20C%2016.632%202.6%2016.945%202.913%2016.945%203.3%20L%2016.945%2022.993%20C%2016.945%2023.38%2016.632%2023.693%2016.245%2023.693%20L%2015.047%2023.693%20C%2014.66%2023.693%2014.347%2023.38%2014.347%2022.993%20L%2014.347%203.3%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "freetalk": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2227.648%22%20height%3D%2227.791%22%20viewBox%3D%220%200%2027.648%2027.791%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2010.038%2017.569%20C%2010.713%2017.569%2011.259%2017.022%2011.259%2016.347%20C%2011.259%2015.673%2010.713%2015.126%2010.038%2015.126%20C%209.363%2015.126%208.816%2015.673%208.816%2016.347%20C%208.816%2017.022%209.363%2017.569%2010.038%2017.569%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2018.832%2016.347%20C%2018.832%2017.022%2018.285%2017.569%2017.61%2017.569%20C%2016.936%2017.569%2016.389%2017.022%2016.389%2016.347%20C%2016.389%2015.673%2016.936%2015.126%2017.61%2015.126%20C%2018.285%2015.126%2018.832%2015.673%2018.832%2016.347%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2010.75%2019.847%20L%209.763%2019.001%20L%208.071%2020.976%20L%209.058%2021.822%20C%2010.237%2022.832%2011.982%2023.397%2013.824%2023.397%20C%2015.667%2023.397%2017.412%2022.832%2018.59%2021.822%20L%2019.577%2020.976%20L%2017.885%2019.001%20L%2016.898%2019.847%20C%2016.288%2020.37%2015.187%2020.797%2013.824%2020.797%20C%2012.461%2020.797%2011.361%2020.37%2010.75%2019.847%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2022.718%207.624%20C%2024.824%207.624%2026.53%205.917%2026.53%203.812%20C%2026.53%201.707%2024.824%200%2022.718%200%20C%2021.499%200%2020.414%200.572%2019.716%201.463%20L%2015.737%200.11%20C%2015.563%200.051%2015.377%200.03%2015.194%200.05%20C%2015.011%200.07%2014.835%200.13%2014.678%200.226%20C%2014.52%200.321%2014.386%200.45%2014.284%200.604%20C%2014.182%200.757%2014.115%200.931%2014.088%201.113%20L%2012.795%209.733%20C%2011.213%209.809%209.705%2010.059%208.316%2010.454%20C%208.276%2010.405%208.236%2010.358%208.192%2010.312%20C%207.383%209.465%206.289%208.947%205.121%208.858%20C%203.952%208.768%202.792%209.114%201.864%209.829%20C%200.935%2010.544%200.304%2011.577%200.092%2012.729%20C%20-0.115%2013.848%200.087%2015.002%200.659%2015.982%20C%200.231%2016.854%200%2017.784%200%2018.749%20C%200%2023.743%206.189%2027.791%2013.824%2027.791%20C%2021.459%2027.791%2027.648%2023.743%2027.648%2018.749%20C%2027.648%2017.782%2027.416%2016.85%2026.986%2015.976%20C%2027.091%2015.802%2027.189%2015.623%2027.27%2015.436%20C%2027.763%2014.277%2027.775%2012.969%2027.303%2011.801%20C%2026.832%2010.633%2025.916%209.699%2024.756%209.206%20C%2023.778%208.792%2022.69%208.718%2021.665%208.997%20C%2020.759%209.243%2019.95%209.752%2019.337%2010.455%20C%2018.088%2010.1%2016.743%209.861%2015.334%209.761%20L%2016.353%202.973%20L%2018.906%203.842%20C%2018.922%205.933%2020.623%207.624%2022.718%207.624%20Z%20M%2022.718%205.024%20C%2023.388%205.024%2023.93%204.481%2023.93%203.812%20C%2023.93%203.143%2023.388%202.6%2022.718%202.6%20C%2022.049%202.6%2021.506%203.143%2021.506%203.812%20C%2021.506%204.481%2022.049%205.024%2022.718%205.024%20Z%20M%2025.048%2018.749%20C%2025.048%2020.083%2024.22%2021.63%2022.176%2022.967%20C%2020.155%2024.288%2017.21%2025.191%2013.824%2025.191%20C%2010.439%2025.191%207.493%2024.288%205.472%2022.967%20C%203.428%2021.63%202.6%2020.083%202.6%2018.749%20C%202.6%2017.416%203.428%2015.869%205.472%2014.532%20C%207.493%2013.21%2010.439%2012.308%2013.824%2012.308%20C%2017.21%2012.308%2020.155%2013.21%2022.176%2014.532%20C%2024.22%2015.869%2025.048%2017.416%2025.048%2018.749%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22evenodd%22%2F%3E%20%3C%2Fsvg%3E",
  "link_external": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2223.173%22%20height%3D%2223.288%22%20viewBox%3D%220%200%2023.173%2023.288%22%20fill%3D%22none%22%3E%20%3Cpath%20d%3D%22M%2020.255%2018.594%20C%2020.255%2019.659%2019.391%2020.523%2018.325%2020.523%20L%204.694%2020.523%20C%203.629%2020.523%202.765%2019.659%202.765%2018.594%20L%202.765%204.963%20C%202.765%203.897%203.629%203.033%204.694%203.033%20L%2011.442%203.033%20L%208.678%200.278%20L%204.684%200.278%20C%202.102%200.278%200%202.381%200%204.963%20L%200%2018.594%20C%200%2021.186%202.102%2023.288%204.694%2023.288%20L%2018.325%2023.288%20C%2020.917%2023.288%2023.019%2021.186%2023.019%2018.594%20L%2023.019%2014.601%20L%2020.255%2011.836%20L%2020.255%2018.594%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3Cpath%20d%3D%22M%2022.069%200%20L%2012.661%200%20L%2016.751%204.089%20L%207.737%2013.103%20L%2010.079%2015.445%20L%2019.093%206.432%20L%2023.173%2010.511%20L%2023.173%201.104%20C%2023.173%200.49%2022.683%200%2022.069%200%20Z%22%20fill%3D%22%23212121%22%20fill-rule%3D%22nonzero%22%2F%3E%20%3C%2Fsvg%3E"
};
window.ICON = function (n) {
  return window.UNIOPEN_ICONS[n] || '';
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/icons-data.js", error: String((e && e.message) || e) }); }

// ui_kits/app/ios-frame.jsx
try { (() => {
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports: IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/ios-frame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/screens-sa.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Screens for uniopen UI kit. Each screen is a full phone view.

function HomeMapScreen({
  onOpenBubble,
  onOpenCompose
}) {
  const [filter, setFilter] = React.useState('recommend');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(MapBG, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 180,
      left: 36
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "single",
    badge: "HOT",
    text: "\u65B0\u958B\u7684\u5496\u5561\u5E97 -20%",
    onClick: () => onOpenBubble('coffee')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 260,
      right: 28
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "cluster",
    count: "10+",
    badge: "NEW",
    onClick: () => onOpenBubble('cluster')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 420,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "cluster",
    count: "20+"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 500,
      right: 50
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "single",
    text: "\u60F3\u554F\u9644\u8FD1\u6709\u63A8\u85A6\u7684\u65E9\u9910\u55CE\uFF1F"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 360,
      left: '50%',
      transform: 'translate(-50%,-50%)'
    }
  }, /*#__PURE__*/React.createElement(UserPin, {
    initial: "Y"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      padding: '56px 16px 8px',
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      borderRadius: 999,
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ICON('location'),
    style: {
      width: 18,
      height: 18
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 14px/1 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, "\u4FE1\u7FA9\u5340 \xB7 Taipei"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)',
      marginLeft: 'auto'
    }
  }, "500m")), /*#__PURE__*/React.createElement(IconButton, {
    src: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M11 3a8 8 0 100 16 8 8 0 000-16zM21 21l-4.35-4.35",
      stroke: "#212121",
      strokeWidth: "2.2",
      strokeLinecap: "round"
    }))
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 108,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(FilterChips, {
    value: filter,
    onChange: setFilter,
    options: [{
      id: 'recommend',
      label: '我推',
      icon: ICON('recommend_filled')
    }, {
      id: 'discount',
      label: '好康',
      icon: ICON('discount')
    }, {
      id: 'event',
      label: '活動'
    }, {
      id: 'ask',
      label: '發問'
    }]
  })), /*#__PURE__*/React.createElement(ComposeFAB, {
    onClick: onOpenCompose
  }));
}
function FocusedPostScreen({
  onBack
}) {
  const [liked, setLiked] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "\u4E00\u5247\u8CBC\u6587",
    leading: /*#__PURE__*/React.createElement(IconButton, {
      onClick: onBack,
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l-6 6 6 6",
        stroke: "#212121",
        strokeWidth: "2.5",
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }))
    }),
    trailing: /*#__PURE__*/React.createElement(IconButton, {
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "16",
        height: "4",
        viewBox: "0 0 16 4"
      }, /*#__PURE__*/React.createElement("circle", {
        cx: "2",
        cy: "2",
        r: "2",
        fill: "#616161"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "8",
        cy: "2",
        r: "2",
        fill: "#616161"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "14",
        cy: "2",
        r: "2",
        fill: "#616161"
      }))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(PostCard, {
    author: "Yuki \u9673",
    time: "2 \u5206\u9418\u524D \xB7 \u4FE1\u7FA9\u5340",
    badge: "HOT",
    body: "\u65B0\u958B\u7684\u7CBE\u54C1\u5496\u5561\u5E97\uFF01\u624B\u6C96 9 \u6298\uFF0C\u4F4D\u7F6E\u5728\u677E\u83F8\u5C0D\u9762\uFF0C\u74B0\u5883\u8D85\u8212\u670D\uFF0C\u63A8\u85A6 V60 \u80AF\u4E9E\u8C46 \u2615\uFE0F",
    likes: liked ? 13 : 12,
    comments: 4,
    liked: liked,
    onLike: () => setLiked(v => !v)
  }), /*#__PURE__*/React.createElement(PostCard, {
    author: "Raymond",
    time: "12 \u5206\u9418\u524D \xB7 \u4FE1\u7FA9\u5340",
    body: "\u8ACB\u554F\u5927\u5BB6\u77E5\u9053\u9644\u8FD1\u6709\u597D\u5403\u7684\u725B\u8089\u9EB5\u55CE\uFF1F\u60F3\u4E2D\u5348\u5403\uFF5E",
    likes: 3,
    comments: 7
  }), /*#__PURE__*/React.createElement(PostCard, {
    author: "Mina \u6797",
    time: "1 \u5C0F\u6642\u524D \xB7 \u5E02\u653F\u5E9C",
    badge: "NEW",
    body: "\u4ECA\u665A\u4FE1\u7FA9\u5546\u5708\u6709\u5E02\u96C6\uFF01\u624B\u4F5C\u98FE\u54C1\u8DDF\u5C0F\u8FB2\u5E02\u96C6\u90FD\u6709\uFF0C\u5230 9 \u9EDE\u7D50\u675F \uD83C\uDFAA",
    likes: 28,
    comments: 9
  })));
}
function ChatListScreen({
  onOpenChat
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "\u8A0A\u606F",
    sub: "5 \u4F4D\u65B0\u670B\u53CB",
    trailing: /*#__PURE__*/React.createElement(IconButton, {
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M12 5v14M5 12h14",
        stroke: "#212121",
        strokeWidth: "2.5",
        strokeLinecap: "round"
      }))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: '10px 14px'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "#9E9E9E"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 14px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)'
    }
  }, "Search chats \xB7 \u641C\u5C0B\u8A0A\u606F"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    onClick: () => onOpenChat('yuki'),
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "Y",
      color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
    }),
    title: "Yuki \u9673",
    subtitle: "\u597D\u5594\uFF01\u7B49\u4E0B\u770B\u5230\u4F60\uD83D\uDE4C",
    meta: "2m",
    badge: "3"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "R"
    }),
    title: "Raymond",
    subtitle: "\u62CD\u8B1D\u525B\u624D\u6709\u4E8B \uD83D\uDE05",
    meta: "12m",
    badge: "1"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "M",
      color: "linear-gradient(135deg,#C8FB8A,#6EB714)"
    }),
    title: "Mina \u6797",
    subtitle: "\u597D\u554A\u4E0B\u6B21\u4E00\u8D77",
    meta: "1h"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "A",
      color: "linear-gradient(135deg,#FFC89A,#FF6F3C)"
    }),
    title: "Alex",
    subtitle: "Yeah let's do it tomorrow.",
    meta: "yesterday"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "J",
      color: "linear-gradient(135deg,#B3A7FF,#5A27F2)"
    }),
    title: "Jamie",
    subtitle: "\u525B\u770B\u5230\u4F60\u7684\u8CBC\u6587\uFF01",
    meta: "Mon"
  })));
}
function ChatScreen({
  onBack
}) {
  const [msgs, setMsgs] = React.useState([{
    mine: false,
    text: '你現在在信義區嗎？',
    time: '14:02'
  }, {
    mine: true,
    text: '對啊 剛到松菸',
    time: '14:03'
  }, {
    mine: false,
    text: '那要不要一起喝咖啡～',
    time: '14:03'
  }, {
    mine: true,
    text: '好喔！等下看到你🙌',
    time: '14:04'
  }]);
  const [input, setInput] = React.useState('');
  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, {
      mine: true,
      text: input,
      time: 'now'
    }]);
    setInput('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Yuki \u9673",
    sub: "\u5728\u7DDA\u4E0A",
    leading: /*#__PURE__*/React.createElement(IconButton, {
      onClick: onBack,
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l-6 6 6 6",
        stroke: "#212121",
        strokeWidth: "2.5",
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }))
    }),
    trailing: /*#__PURE__*/React.createElement(Avatar, {
      size: 32,
      initial: "Y",
      color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '10px 0'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement(ChatBubble, _extends({
    key: i
  }, m)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 12px 24px',
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      background: '#fff',
      borderTop: '1px solid var(--gt-neutral-200)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    src: ICON('camera'),
    bg: "var(--gt-neutral-200)",
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: '8px 14px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "\u50B3\u8A0A\u606F \xB7 Message",
    style: {
      flex: 1,
      border: 0,
      background: 'transparent',
      font: '400 14px/1 var(--font-sys)',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: ICON('emoji'),
    style: {
      width: 18,
      height: 18,
      opacity: .6
    }
  })), /*#__PURE__*/React.createElement(IconButton, {
    onClick: send,
    bg: "var(--gt-purple-500)",
    size: 36,
    src: /*#__PURE__*/React.createElement("svg", {
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      fill: "#fff"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M2 21l21-9L2 3v7l15 2-15 2z"
    }))
  })));
}
function ProfileScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      overflow: 'auto',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '64px 20px 20px',
      background: 'linear-gradient(160deg, #B3A7FF 0%, #7B5BE8 100%)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: 64,
    initial: "Y",
    color: "rgba(255,255,255,.28)",
    style: {
      border: '3px solid #fff'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 22px/1.2 var(--font-en)'
    }
  }, "Yuki \u9673"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.3 var(--font-sys)',
      opacity: .85,
      marginTop: 2
    }
  }, "@yuki_taipei \xB7 \u4FE1\u7FA9\u5340"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      marginTop: 16
    }
  }, [['貼文', '42'], ['朋友', '128'], ['收藏', '17']].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 22px/1 'Concert One', var(--font-en)"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-sys)',
      opacity: .8,
      marginTop: 4
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: ICON('recommend_filled'),
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: 'var(--gt-green-100)',
        borderRadius: 10
      }
    }),
    title: "\u6211\u63A8\u85A6\u7684\u5730\u9EDE",
    subtitle: "12 \u500B\u5730\u9EDE"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: ICON('discount_filled'),
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: 'var(--gt-orange-200)',
        borderRadius: 10
      }
    }),
    title: "\u597D\u5EB7\u7D00\u9304",
    subtitle: "5 \u5F35\u512A\u60E0"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: ICON('heart'),
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: '#FDE2E4',
        borderRadius: 10
      }
    }),
    title: "\u6536\u85CF",
    subtitle: "17 \u5247\u8CBC\u6587"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: 'var(--gt-neutral-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, "\u2699\uFE0E"),
    title: "\u8A2D\u5B9A",
    subtitle: "\u901A\u77E5 \xB7 \u96B1\u79C1 \xB7 \u5E33\u865F"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: 'var(--gt-neutral-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, "?"),
    title: "\u5E6B\u52A9 & \u610F\u898B"
  }))));
}
Object.assign(window, {
  HomeMapScreen,
  FocusedPostScreen,
  ChatListScreen,
  ChatScreen,
  ProfileScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/screens-sa.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/screens.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Screens for uniopen UI kit. Each screen is a full phone view.

function HomeMapScreen({
  onOpenBubble,
  onOpenCompose
}) {
  const [filter, setFilter] = React.useState('recommend');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(MapBG, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 180,
      left: 36
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "single",
    badge: "HOT",
    text: "\u65B0\u958B\u7684\u5496\u5561\u5E97 -20%",
    onClick: () => onOpenBubble('coffee')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 260,
      right: 28
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "cluster",
    count: "10+",
    badge: "NEW",
    onClick: () => onOpenBubble('cluster')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 420,
      left: 70
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "cluster",
    count: "20+"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 500,
      right: 50
    }
  }, /*#__PURE__*/React.createElement(PostBubble, {
    kind: "single",
    text: "\u60F3\u554F\u9644\u8FD1\u6709\u63A8\u85A6\u7684\u65E9\u9910\u55CE\uFF1F"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 360,
      left: '50%',
      transform: 'translate(-50%,-50%)'
    }
  }, /*#__PURE__*/React.createElement(UserPin, {
    initial: "Y"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      padding: '56px 16px 8px',
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      borderRadius: 999,
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/location.svg",
    style: {
      width: 18,
      height: 18
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 14px/1 var(--font-sys)',
      color: 'var(--fg-primary)'
    }
  }, "\u4FE1\u7FA9\u5340 \xB7 Taipei"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)',
      marginLeft: 'auto'
    }
  }, "500m")), /*#__PURE__*/React.createElement(IconButton, {
    src: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M11 3a8 8 0 100 16 8 8 0 000-16zM21 21l-4.35-4.35",
      stroke: "#212121",
      strokeWidth: "2.2",
      strokeLinecap: "round"
    }))
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 108,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(FilterChips, {
    value: filter,
    onChange: setFilter,
    options: [{
      id: 'recommend',
      label: '我推',
      icon: '../../assets/icons/recommend_filled.svg'
    }, {
      id: 'discount',
      label: '好康',
      icon: '../../assets/icons/discount.svg'
    }, {
      id: 'event',
      label: '活動'
    }, {
      id: 'ask',
      label: '發問'
    }]
  })), /*#__PURE__*/React.createElement(ComposeFAB, {
    onClick: onOpenCompose
  }));
}
function FocusedPostScreen({
  onBack
}) {
  const [liked, setLiked] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "\u4E00\u5247\u8CBC\u6587",
    leading: /*#__PURE__*/React.createElement(IconButton, {
      onClick: onBack,
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l-6 6 6 6",
        stroke: "#212121",
        strokeWidth: "2.5",
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }))
    }),
    trailing: /*#__PURE__*/React.createElement(IconButton, {
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "16",
        height: "4",
        viewBox: "0 0 16 4"
      }, /*#__PURE__*/React.createElement("circle", {
        cx: "2",
        cy: "2",
        r: "2",
        fill: "#616161"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "8",
        cy: "2",
        r: "2",
        fill: "#616161"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "14",
        cy: "2",
        r: "2",
        fill: "#616161"
      }))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(PostCard, {
    author: "Yuki \u9673",
    time: "2 \u5206\u9418\u524D \xB7 \u4FE1\u7FA9\u5340",
    badge: "HOT",
    body: "\u65B0\u958B\u7684\u7CBE\u54C1\u5496\u5561\u5E97\uFF01\u624B\u6C96 9 \u6298\uFF0C\u4F4D\u7F6E\u5728\u677E\u83F8\u5C0D\u9762\uFF0C\u74B0\u5883\u8D85\u8212\u670D\uFF0C\u63A8\u85A6 V60 \u80AF\u4E9E\u8C46 \u2615\uFE0F",
    likes: liked ? 13 : 12,
    comments: 4,
    liked: liked,
    onLike: () => setLiked(v => !v)
  }), /*#__PURE__*/React.createElement(PostCard, {
    author: "Raymond",
    time: "12 \u5206\u9418\u524D \xB7 \u4FE1\u7FA9\u5340",
    body: "\u8ACB\u554F\u5927\u5BB6\u77E5\u9053\u9644\u8FD1\u6709\u597D\u5403\u7684\u725B\u8089\u9EB5\u55CE\uFF1F\u60F3\u4E2D\u5348\u5403\uFF5E",
    likes: 3,
    comments: 7
  }), /*#__PURE__*/React.createElement(PostCard, {
    author: "Mina \u6797",
    time: "1 \u5C0F\u6642\u524D \xB7 \u5E02\u653F\u5E9C",
    badge: "NEW",
    body: "\u4ECA\u665A\u4FE1\u7FA9\u5546\u5708\u6709\u5E02\u96C6\uFF01\u624B\u4F5C\u98FE\u54C1\u8DDF\u5C0F\u8FB2\u5E02\u96C6\u90FD\u6709\uFF0C\u5230 9 \u9EDE\u7D50\u675F \uD83C\uDFAA",
    likes: 28,
    comments: 9
  })));
}
function ChatListScreen({
  onOpenChat
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "\u8A0A\u606F",
    sub: "5 \u4F4D\u65B0\u670B\u53CB",
    trailing: /*#__PURE__*/React.createElement(IconButton, {
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M12 5v14M5 12h14",
        stroke: "#212121",
        strokeWidth: "2.5",
        strokeLinecap: "round"
      }))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: '10px 14px'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "#9E9E9E"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 14px/1 var(--font-sys)',
      color: 'var(--fg-tertiary)'
    }
  }, "Search chats \xB7 \u641C\u5C0B\u8A0A\u606F"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    onClick: () => onOpenChat('yuki'),
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "Y",
      color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
    }),
    title: "Yuki \u9673",
    subtitle: "\u597D\u5594\uFF01\u7B49\u4E0B\u770B\u5230\u4F60\uD83D\uDE4C",
    meta: "2m",
    badge: "3"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "R"
    }),
    title: "Raymond",
    subtitle: "\u62CD\u8B1D\u525B\u624D\u6709\u4E8B \uD83D\uDE05",
    meta: "12m",
    badge: "1"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "M",
      color: "linear-gradient(135deg,#C8FB8A,#6EB714)"
    }),
    title: "Mina \u6797",
    subtitle: "\u597D\u554A\u4E0B\u6B21\u4E00\u8D77",
    meta: "1h"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "A",
      color: "linear-gradient(135deg,#FFC89A,#FF6F3C)"
    }),
    title: "Alex",
    subtitle: "Yeah let's do it tomorrow.",
    meta: "yesterday"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement(Avatar, {
      initial: "J",
      color: "linear-gradient(135deg,#B3A7FF,#5A27F2)"
    }),
    title: "Jamie",
    subtitle: "\u525B\u770B\u5230\u4F60\u7684\u8CBC\u6587\uFF01",
    meta: "Mon"
  })));
}
function ChatScreen({
  onBack
}) {
  const [msgs, setMsgs] = React.useState([{
    mine: false,
    text: '你現在在信義區嗎？',
    time: '14:02'
  }, {
    mine: true,
    text: '對啊 剛到松菸',
    time: '14:03'
  }, {
    mine: false,
    text: '那要不要一起喝咖啡～',
    time: '14:03'
  }, {
    mine: true,
    text: '好喔！等下看到你🙌',
    time: '14:04'
  }]);
  const [input, setInput] = React.useState('');
  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, {
      mine: true,
      text: input,
      time: 'now'
    }]);
    setInput('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Yuki \u9673",
    sub: "\u5728\u7DDA\u4E0A",
    leading: /*#__PURE__*/React.createElement(IconButton, {
      onClick: onBack,
      size: 36,
      src: /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l-6 6 6 6",
        stroke: "#212121",
        strokeWidth: "2.5",
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }))
    }),
    trailing: /*#__PURE__*/React.createElement(Avatar, {
      size: 32,
      initial: "Y",
      color: "linear-gradient(135deg,#C4B1FF,#714EFF)"
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '10px 0'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement(ChatBubble, _extends({
    key: i
  }, m)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 12px 24px',
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      background: '#fff',
      borderTop: '1px solid var(--gt-neutral-200)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    src: "../../assets/icons/camera.svg",
    bg: "var(--gt-neutral-200)",
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--gt-neutral-200)',
      borderRadius: 999,
      padding: '8px 14px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "\u50B3\u8A0A\u606F \xB7 Message",
    style: {
      flex: 1,
      border: 0,
      background: 'transparent',
      font: '400 14px/1 var(--font-sys)',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/emoji.svg",
    style: {
      width: 18,
      height: 18,
      opacity: .6
    }
  })), /*#__PURE__*/React.createElement(IconButton, {
    onClick: send,
    bg: "var(--gt-purple-500)",
    size: 36,
    src: /*#__PURE__*/React.createElement("svg", {
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      fill: "#fff"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M2 21l21-9L2 3v7l15 2-15 2z"
    }))
  })));
}
function ProfileScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      overflow: 'auto',
      background: 'var(--gt-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '64px 20px 20px',
      background: 'linear-gradient(160deg, #B3A7FF 0%, #7B5BE8 100%)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: 64,
    initial: "Y",
    color: "rgba(255,255,255,.28)",
    style: {
      border: '3px solid #fff'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 22px/1.2 var(--font-en)'
    }
  }, "Yuki \u9673"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.3 var(--font-sys)',
      opacity: .85,
      marginTop: 2
    }
  }, "@yuki_taipei \xB7 \u4FE1\u7FA9\u5340"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      marginTop: 16
    }
  }, [['貼文', '42'], ['朋友', '128'], ['收藏', '17']].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 22px/1 'Concert One', var(--font-en)"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-sys)',
      opacity: .8,
      marginTop: 4
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: "../../assets/icons/recommend_filled.svg",
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: 'var(--gt-green-100)',
        borderRadius: 10
      }
    }),
    title: "\u6211\u63A8\u85A6\u7684\u5730\u9EDE",
    subtitle: "12 \u500B\u5730\u9EDE"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: "../../assets/icons/discount_filled.svg",
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: 'var(--gt-orange-200)',
        borderRadius: 10
      }
    }),
    title: "\u597D\u5EB7\u7D00\u9304",
    subtitle: "5 \u5F35\u512A\u60E0"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("img", {
      src: "../../assets/icons/heart.svg",
      style: {
        width: 36,
        height: 36,
        padding: 8,
        background: '#FDE2E4',
        borderRadius: 10
      }
    }),
    title: "\u6536\u85CF",
    subtitle: "17 \u5247\u8CBC\u6587"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: 'var(--gt-neutral-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, "\u2699\uFE0E"),
    title: "\u8A2D\u5B9A",
    subtitle: "\u901A\u77E5 \xB7 \u96B1\u79C1 \xB7 \u5E33\u865F"
  }), /*#__PURE__*/React.createElement(ListRow, {
    avatar: /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: 'var(--gt-neutral-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, "?"),
    title: "\u5E6B\u52A9 & \u610F\u898B"
  }))));
}
Object.assign(window, {
  HomeMapScreen,
  FocusedPostScreen,
  ChatListScreen,
  ChatScreen,
  ProfileScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/screens.jsx", error: String((e && e.message) || e) }); }

})();
