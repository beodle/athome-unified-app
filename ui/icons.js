const shapes={
home:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
folder:'<path d="M3 18V6q0-2 2-2h5l2 3h7q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM3 10h18"/>',
tasks:'<rect x="3" y="4" width="17" height="17" rx="3"/><path d="m7 12 4 4L22 4"/>',
book:'<path d="M5 19V5q0-2 2-2h13v14H7a2 2 0 0 0 0 4h13M10 3v14M19 17v4"/>',
clip:'<path d="M21 11 12 20A6 6 0 0 1 3.5 11.5L13 2a4 4 0 0 1 5.7 5.7L9 17.4a2 2 0 0 1-2.8-2.8L15 6"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m15.2 15.2 6 6"/>',
date:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
star:'<path d="M12 2.5 15 9l7 .8-5.2 5 .9 6.6L12 18l-6 3.4 1-6.6-5-5L9 9z"/>',
archive:'<path d="M4 8v12h16V8M2 4h20v4H2zM10 12h4"/>',
down:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M12 4v16M4 12h16"/>',more:'<g fill="currentColor"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></g>',
user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/>',
office:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M2 21h20M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-5h4v5"/>',
doc:'<path d="M5 21V3h9l5 5v13zM14 3v6h5M9 13h6m-6 4h4"/>',
mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8"/>',
chart:'<path d="M4 3v17h17M9 15v-4m5 4V5m5 10V8"/>',
award:'<path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10"/>',
in:'<path fill="currentColor" stroke="none" d="M3 8h4v13H3zm0-5h4v3.7H3zm7 5h3.8v1.7c2-3.2 7.6-2.6 7.6 3.4V21h-4v-7.2c0-3.4-3.5-3.4-3.5 0V21H10Z"/>',
mail:'<rect x="2" y="5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
audio:'<path d="M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4"/>',
menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',
data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
sliders:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
pause:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6m4-6v6"/>',list:'<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 .2-1 2m0 3v.1"/>'
};
const icon=(k,n=19)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+shapes[k]+'</svg>';
const art=i=>'<svg aria-hidden="true" class="art" viewBox="0 0 150 116" fill="none" stroke="#302e32" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+[
'<ellipse stroke="none" fill="#f2c4a7" cx="80" cy="99" rx="48" ry="6"/><g transform="rotate(-10 70 60)"><rect x="36" y="19" width="69" height="82" rx="7" fill="#ff8043"/><rect x="32" y="15" width="69" height="82" rx="6" fill="#fffdfa"/><path d="M45 10v12m14-12v12m14-12v12m14-12v12" stroke-width="4"/><path d="M43 39l4 4 8-9m-12 23 4 4 8-9" stroke="#ea5717" stroke-width="3.5"/><rect x="44" y="72" width="9" height="9" rx="2"/><path d="M62 40h24M62 58h18M62 77h12"/></g><g transform="rotate(34 107 54)"><path fill="#ff793b" d="M102 19q6-4 12 0v60l-6 15-6-15z"/><path fill="#ffe5c8" d="M102 79h12l-6 15z"/><path d="M108 34v44m-6-52h12v7h-12z" fill="white"/><path d="M108 93v-5" stroke-width="4"/></g><path d="M16 46h-6m8-8-7-5m14 1-2-8M128 77h10m-5-5v10"/>',
'<ellipse stroke="none" fill="#ecda99" cx="78" cy="98" rx="51" ry="6"/><path fill="#eba834" d="M29 92 20 34q0-5 5-5l31-4 10 9 48-6q5 0 6 6l7 54z"/><g transform="rotate(7 78 56)"><rect x="45" y="15" width="64" height="68" fill="#fffef6" rx="3"/><path d="M56 26h35M56 34h24"/></g><path d="M30 92 33 49q1-5 5-5l87-5q5 0 5 5l-6 46q0 5-5 5l-84 1q-5 0-5-4Z" fill="#ffda74"/><circle fill="#fffbef" cx="80" cy="69" r="16"/><path d="M76 63v12m8-12v12" stroke-width="4"/><path d="M17 60 9 57m6 11H8M121 17l4-8m1 13 9-4"/>',
'<ellipse stroke="none" fill="#cdc9e6" cx="78" cy="99" rx="50" ry="6"/><g transform="rotate(-10 63 60)"><rect x="29" y="21" width="66" height="79" rx="4" fill="#bca6f6"/><path fill="#fff" d="M37 15h47l17 17v63H37z"/><path fill="#e7ddff" d="M84 15v17h17Z"/><path d="M48 32h20M48 44h34M48 56h38M48 68h23M48 80h30"/></g><g transform="rotate(-42 93 56)"><path d="M90 77v13h6V77" fill="#eee"/><rect x="87" y="86" width="12" height="26" rx="5" fill="#9676da"/><circle cx="93" cy="54" r="26" fill="#b297f6"/><circle cx="93" cy="54" r="20" fill="#f9f7ff"/><path d="M80 53q0-9 10-12" stroke="#b297f6" stroke-width="4"/></g><path d="M123 23h12m-6-6v12M20 60h-9m4.5-4.5v9M120 39l8-3"/>',
'<ellipse stroke="none" fill="#ecda99" cx="77" cy="100" rx="51" ry="6"/><rect x="29" y="20" width="94" height="77" rx="8" fill="#fffef6"/><path fill="#ffc94d" d="M29 42V28q0-8 8-8h78q8 0 8 8v14z"/><path d="M50 12v15m52-15v15" stroke-width="4"/><g fill="#ffe6a3" stroke-width="2"><rect x="41" y="51" width="12" height="10" rx="2"/><rect x="61" y="51" width="12" height="10" rx="2"/><rect x="81" y="51" width="12" height="10" rx="2"/><rect x="101" y="51" width="12" height="10" rx="2"/><rect x="41" y="66" width="12" height="10" rx="2"/><rect x="61" y="66" width="12" height="10" rx="2" fill="#ff8043"/><rect x="81" y="66" width="12" height="10" rx="2"/><rect x="101" y="66" width="12" height="10" rx="2"/><rect x="41" y="81" width="12" height="10" rx="2"/><rect x="61" y="81" width="12" height="10" rx="2"/></g><path d="M18 57 9 54m7 11H8M133 21l4-8m1 14 8-3"/>',
'<ellipse stroke="none" fill="#cdc9e6" cx="74" cy="100" rx="50" ry="6"/><rect x="20" y="22" width="86" height="74" rx="8" fill="#fff"/><path fill="#b297f6" d="M20 43V30q0-8 8-8h70q8 0 8 8v13z"/><path d="M39 14v15m48-15v15" stroke-width="4"/><path d="M32 56h62" stroke="#cfc6ea" stroke-width="5"/><rect x="29" y="67" width="68" height="16" rx="5" fill="#e7ddff"/><circle cx="110" cy="75" r="22" fill="#9676da"/><path d="M100 75h19m-8-8 8 8-8 8" stroke="#fff" stroke-width="4"/><path d="M123 25h12m-6-6v12M12 58H4"/>'
][i]+'</svg>';
shapes.pen='<path d="m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zm10-10 4 4"/>'
shapes.dateNext='<path d="M21 12V7q0-2-2-2H5Q3 5 3 7v12q0 2 2 2h7M7 3v4m10-4v4M3 10h18M14 18h7m-3-3 3 3-3 3"/>'
Object.assign(shapes,{insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.1"/>',press:'<path d="M4 10v4h4l10 5V5L8 10zM8 14l2 6h3l-2-4.5M21 10v4"/>'});
