(()=>{var rl=Object.defineProperty;var il=(Bt,vt,P)=>vt in Bt?rl(Bt,vt,{enumerable:!0,configurable:!0,writable:!0,value:P}):Bt[vt]=P;var nt=(Bt,vt,P)=>il(Bt,typeof vt!="symbol"?vt+"":vt,P);(()=>{var Bt={55950:((O,C,g)=>{"use strict";const _=g(92322),{MAX_LENGTH:h,MAX_SAFE_INTEGER:d}=g(76692),{safeRe:s,t:S}=g(15208),R=g(29901),{compareIdentifiers:v}=g(3229);class b{constructor(I,y){if(y=R(y),I instanceof b){if(I.loose===!!y.loose&&I.includePrerelease===!!y.includePrerelease)return I;I=I.version}else if(typeof I!="string")throw new TypeError(`Invalid version. Must be a string. Got type "${typeof I}".`);if(I.length>h)throw new TypeError(`version is longer than ${h} characters`);_("SemVer",I,y),this.options=y,this.loose=!!y.loose,this.includePrerelease=!!y.includePrerelease;const D=I.trim().match(y.loose?s[S.LOOSE]:s[S.FULL]);if(!D)throw new TypeError(`Invalid Version: ${I}`);if(this.raw=I,this.major=+D[1],this.minor=+D[2],this.patch=+D[3],this.major>d||this.major<0)throw new TypeError("Invalid major version");if(this.minor>d||this.minor<0)throw new TypeError("Invalid minor version");if(this.patch>d||this.patch<0)throw new TypeError("Invalid patch version");D[4]?this.prerelease=D[4].split(".").map(x=>{if(/^[0-9]+$/.test(x)){const m=+x;if(m>=0&&m<d)return m}return x}):this.prerelease=[],this.build=D[5]?D[5].split("."):[],this.format()}format(){return this.version=`${this.major}.${this.minor}.${this.patch}`,this.prerelease.length&&(this.version+=`-${this.prerelease.join(".")}`),this.version}toString(){return this.version}compare(I){if(_("SemVer.compare",this.version,this.options,I),!(I instanceof b)){if(typeof I=="string"&&I===this.version)return 0;I=new b(I,this.options)}return I.version===this.version?0:this.compareMain(I)||this.comparePre(I)}compareMain(I){return I instanceof b||(I=new b(I,this.options)),this.major<I.major?-1:this.major>I.major?1:this.minor<I.minor?-1:this.minor>I.minor?1:this.patch<I.patch?-1:this.patch>I.patch?1:0}comparePre(I){if(I instanceof b||(I=new b(I,this.options)),this.prerelease.length&&!I.prerelease.length)return-1;if(!this.prerelease.length&&I.prerelease.length)return 1;if(!this.prerelease.length&&!I.prerelease.length)return 0;let y=0;do{const D=this.prerelease[y],x=I.prerelease[y];if(_("prerelease compare",y,D,x),D===void 0&&x===void 0)return 0;if(x===void 0)return 1;if(D===void 0)return-1;if(D===x)continue;return v(D,x)}while(++y)}compareBuild(I){I instanceof b||(I=new b(I,this.options));let y=0;do{const D=this.build[y],x=I.build[y];if(_("build compare",y,D,x),D===void 0&&x===void 0)return 0;if(x===void 0)return 1;if(D===void 0)return-1;if(D===x)continue;return v(D,x)}while(++y)}inc(I,y,D){if(I.startsWith("pre")){if(!y&&D===!1)throw new Error("invalid increment argument: identifier is empty");if(y){const x=`-${y}`.match(this.options.loose?s[S.PRERELEASELOOSE]:s[S.PRERELEASE]);if(!x||x[1]!==y)throw new Error(`invalid identifier: ${y}`)}}switch(I){case"premajor":this.prerelease.length=0,this.patch=0,this.minor=0,this.major++,this.inc("pre",y,D);break;case"preminor":this.prerelease.length=0,this.patch=0,this.minor++,this.inc("pre",y,D);break;case"prepatch":this.prerelease.length=0,this.inc("patch",y,D),this.inc("pre",y,D);break;case"prerelease":this.prerelease.length===0&&this.inc("patch",y,D),this.inc("pre",y,D);break;case"release":if(this.prerelease.length===0)throw new Error(`version ${this.raw} is not a prerelease`);this.prerelease.length=0;break;case"major":(this.minor!==0||this.patch!==0||this.prerelease.length===0)&&this.major++,this.minor=0,this.patch=0,this.prerelease=[];break;case"minor":(this.patch!==0||this.prerelease.length===0)&&this.minor++,this.patch=0,this.prerelease=[];break;case"patch":this.prerelease.length===0&&this.patch++,this.prerelease=[];break;case"pre":{const x=Number(D)?1:0;if(this.prerelease.length===0)this.prerelease=[x];else{let m=this.prerelease.length;for(;--m>=0;)typeof this.prerelease[m]=="number"&&(this.prerelease[m]++,m=-2);if(m===-1){if(y===this.prerelease.join(".")&&D===!1)throw new Error("invalid increment argument: identifier already exists");this.prerelease.push(x)}}if(y){let m=[y,x];D===!1&&(m=[y]),v(this.prerelease[0],y)===0?isNaN(this.prerelease[1])&&(this.prerelease=m):this.prerelease=m}break}default:throw new Error(`invalid increment argument: ${I}`)}return this.raw=this.format(),this.build.length&&(this.raw+=`+${this.build.join(".")}`),this}}O.exports=b}),38064:((O,C,g)=>{"use strict";const _=g(55950),h=(d,s)=>new _(d,s).major;O.exports=h}),68690:((O,C,g)=>{"use strict";const _=g(55950),h=(d,s,S=!1)=>{if(d instanceof _)return d;try{return new _(d,s)}catch(R){if(!S)return null;throw R}};O.exports=h}),38711:((O,C,g)=>{"use strict";const _=g(68690),h=(d,s)=>{const S=_(d,s);return S?S.version:null};O.exports=h}),76692:(O=>{"use strict";const C="2.0.0",_=Number.MAX_SAFE_INTEGER||9007199254740991,h=16,d=250,s=["major","premajor","minor","preminor","patch","prepatch","prerelease"];O.exports={MAX_LENGTH:256,MAX_SAFE_COMPONENT_LENGTH:h,MAX_SAFE_BUILD_LENGTH:d,MAX_SAFE_INTEGER:_,RELEASE_TYPES:s,SEMVER_SPEC_VERSION:C,FLAG_INCLUDE_PRERELEASE:1,FLAG_LOOSE:2}}),92322:((O,C,g)=>{"use strict";var _=g(65606);const h=typeof _=="object"&&_.env&&_.env.NODE_DEBUG&&/\bsemver\b/i.test(_.env.NODE_DEBUG)?(...d)=>console.error("SEMVER",...d):()=>{};O.exports=h}),3229:(O=>{"use strict";const C=/^[0-9]+$/,g=(h,d)=>{if(typeof h=="number"&&typeof d=="number")return h===d?0:h<d?-1:1;const s=C.test(h),S=C.test(d);return s&&S&&(h=+h,d=+d),h===d?0:s&&!S?-1:S&&!s?1:h<d?-1:1},_=(h,d)=>g(d,h);O.exports={compareIdentifiers:g,rcompareIdentifiers:_}}),29901:(O=>{"use strict";const C=Object.freeze({loose:!0}),g=Object.freeze({}),_=h=>h?typeof h!="object"?C:h:g;O.exports=_}),15208:((O,C,g)=>{"use strict";const{MAX_SAFE_COMPONENT_LENGTH:_,MAX_SAFE_BUILD_LENGTH:h,MAX_LENGTH:d}=g(76692),s=g(92322);C=O.exports={};const S=C.re=[],R=C.safeRe=[],v=C.src=[],b=C.safeSrc=[],f=C.t={};let I=0;const y="[a-zA-Z0-9-]",D=[["\\s",1],["\\d",d],[y,h]],x=z=>{for(const[Y,ee]of D)z=z.split(`${Y}*`).join(`${Y}{0,${ee}}`).split(`${Y}+`).join(`${Y}{1,${ee}}`);return z},m=(z,Y,ee)=>{const J=x(Y),E=I++;s(z,E,Y),f[z]=E,v[E]=Y,b[E]=J,S[E]=new RegExp(Y,ee?"g":void 0),R[E]=new RegExp(J,ee?"g":void 0)};m("NUMERICIDENTIFIER","0|[1-9]\\d*"),m("NUMERICIDENTIFIERLOOSE","\\d+"),m("NONNUMERICIDENTIFIER",`\\d*[a-zA-Z-]${y}*`),m("MAINVERSION",`(${v[f.NUMERICIDENTIFIER]})\\.(${v[f.NUMERICIDENTIFIER]})\\.(${v[f.NUMERICIDENTIFIER]})`),m("MAINVERSIONLOOSE",`(${v[f.NUMERICIDENTIFIERLOOSE]})\\.(${v[f.NUMERICIDENTIFIERLOOSE]})\\.(${v[f.NUMERICIDENTIFIERLOOSE]})`),m("PRERELEASEIDENTIFIER",`(?:${v[f.NONNUMERICIDENTIFIER]}|${v[f.NUMERICIDENTIFIER]})`),m("PRERELEASEIDENTIFIERLOOSE",`(?:${v[f.NONNUMERICIDENTIFIER]}|${v[f.NUMERICIDENTIFIERLOOSE]})`),m("PRERELEASE",`(?:-(${v[f.PRERELEASEIDENTIFIER]}(?:\\.${v[f.PRERELEASEIDENTIFIER]})*))`),m("PRERELEASELOOSE",`(?:-?(${v[f.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${v[f.PRERELEASEIDENTIFIERLOOSE]})*))`),m("BUILDIDENTIFIER",`${y}+`),m("BUILD",`(?:\\+(${v[f.BUILDIDENTIFIER]}(?:\\.${v[f.BUILDIDENTIFIER]})*))`),m("FULLPLAIN",`v?${v[f.MAINVERSION]}${v[f.PRERELEASE]}?${v[f.BUILD]}?`),m("FULL",`^${v[f.FULLPLAIN]}$`),m("LOOSEPLAIN",`[v=\\s]*${v[f.MAINVERSIONLOOSE]}${v[f.PRERELEASELOOSE]}?${v[f.BUILD]}?`),m("LOOSE",`^${v[f.LOOSEPLAIN]}$`),m("GTLT","((?:<|>)?=?)"),m("XRANGEIDENTIFIERLOOSE",`${v[f.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`),m("XRANGEIDENTIFIER",`${v[f.NUMERICIDENTIFIER]}|x|X|\\*`),m("XRANGEPLAIN",`[v=\\s]*(${v[f.XRANGEIDENTIFIER]})(?:\\.(${v[f.XRANGEIDENTIFIER]})(?:\\.(${v[f.XRANGEIDENTIFIER]})(?:${v[f.PRERELEASE]})?${v[f.BUILD]}?)?)?`),m("XRANGEPLAINLOOSE",`[v=\\s]*(${v[f.XRANGEIDENTIFIERLOOSE]})(?:\\.(${v[f.XRANGEIDENTIFIERLOOSE]})(?:\\.(${v[f.XRANGEIDENTIFIERLOOSE]})(?:${v[f.PRERELEASELOOSE]})?${v[f.BUILD]}?)?)?`),m("XRANGE",`^${v[f.GTLT]}\\s*${v[f.XRANGEPLAIN]}$`),m("XRANGELOOSE",`^${v[f.GTLT]}\\s*${v[f.XRANGEPLAINLOOSE]}$`),m("COERCEPLAIN",`(^|[^\\d])(\\d{1,${_}})(?:\\.(\\d{1,${_}}))?(?:\\.(\\d{1,${_}}))?`),m("COERCE",`${v[f.COERCEPLAIN]}(?:$|[^\\d])`),m("COERCEFULL",v[f.COERCEPLAIN]+`(?:${v[f.PRERELEASE]})?(?:${v[f.BUILD]})?(?:$|[^\\d])`),m("COERCERTL",v[f.COERCE],!0),m("COERCERTLFULL",v[f.COERCEFULL],!0),m("LONETILDE","(?:~>?)"),m("TILDETRIM",`(\\s*)${v[f.LONETILDE]}\\s+`,!0),C.tildeTrimReplace="$1~",m("TILDE",`^${v[f.LONETILDE]}${v[f.XRANGEPLAIN]}$`),m("TILDELOOSE",`^${v[f.LONETILDE]}${v[f.XRANGEPLAINLOOSE]}$`),m("LONECARET","(?:\\^)"),m("CARETTRIM",`(\\s*)${v[f.LONECARET]}\\s+`,!0),C.caretTrimReplace="$1^",m("CARET",`^${v[f.LONECARET]}${v[f.XRANGEPLAIN]}$`),m("CARETLOOSE",`^${v[f.LONECARET]}${v[f.XRANGEPLAINLOOSE]}$`),m("COMPARATORLOOSE",`^${v[f.GTLT]}\\s*(${v[f.LOOSEPLAIN]})$|^$`),m("COMPARATOR",`^${v[f.GTLT]}\\s*(${v[f.FULLPLAIN]})$|^$`),m("COMPARATORTRIM",`(\\s*)${v[f.GTLT]}\\s*(${v[f.LOOSEPLAIN]}|${v[f.XRANGEPLAIN]})`,!0),C.comparatorTrimReplace="$1$2$3",m("HYPHENRANGE",`^\\s*(${v[f.XRANGEPLAIN]})\\s+-\\s+(${v[f.XRANGEPLAIN]})\\s*$`),m("HYPHENRANGELOOSE",`^\\s*(${v[f.XRANGEPLAINLOOSE]})\\s+-\\s+(${v[f.XRANGEPLAINLOOSE]})\\s*$`),m("STAR","(<|>)?=?\\s*\\*"),m("GTE0","^\\s*>=\\s*0\\.0\\.0\\s*$"),m("GTE0PRE","^\\s*>=\\s*0\\.0\\.0-0\\s*$")}),14456:((O,C,g)=>{"use strict";g.d(C,{A:()=>D});var _=g(71354),h=g.n(_),d=g(76314),s=g.n(d),S=g(4417),R=g.n(S),v=new URL(g(98383),g.b),b=new URL(g(39075),g.b),f=s()(h()),I=R()(v),y=R()(b);f.push([O.id,`/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
.toastify.dialogs {
  min-width: 200px;
  background: none;
  background-color: var(--color-main-background);
  color: var(--color-main-text);
  box-shadow: 0 0 6px 0 var(--color-box-shadow);
  padding: 0 12px;
  margin-top: 45px;
  position: fixed;
  z-index: 10100;
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  min-height: 50px;
}
.toastify.dialogs .toast-loader-container,
.toastify.dialogs .toast-undo-container {
  display: flex;
  align-items: center;
  width: 100%;
}
.toastify.dialogs .toast-undo-button,
.toastify.dialogs .toast-close {
  position: static;
  overflow: hidden;
  box-sizing: border-box;
  min-width: 44px;
  height: 100%;
  padding: 12px;
  white-space: nowrap;
  background-repeat: no-repeat;
  background-position: center;
  background-color: transparent;
  min-height: 0;
}
.toastify.dialogs .toast-undo-button.toast-close,
.toastify.dialogs .toast-close.toast-close {
  text-indent: 0;
  opacity: 0.4;
  border: none;
  min-height: 44px;
  margin-left: 10px;
  font-size: 0;
  /* dark theme overrides for Nextcloud 25 and later */
}
.toastify.dialogs .toast-undo-button.toast-close::before,
.toastify.dialogs .toast-close.toast-close::before {
  background-image: url(${I});
  content: " ";
  filter: var(--background-invert-if-dark);
  display: inline-block;
  width: 16px;
  height: 16px;
}
.toastify.dialogs .toast-undo-button.toast-undo-button,
.toastify.dialogs .toast-close.toast-undo-button {
  margin: 3px;
  height: calc(100% - 2 * 3px);
  margin-left: 12px;
}
.toastify.dialogs .toast-undo-button:hover, .toastify.dialogs .toast-undo-button:focus, .toastify.dialogs .toast-undo-button:active,
.toastify.dialogs .toast-close:hover,
.toastify.dialogs .toast-close:focus,
.toastify.dialogs .toast-close:active {
  cursor: pointer;
  opacity: 1;
}
.toastify.dialogs.toastify-top {
  right: 10px;
}
.toastify.dialogs.toast-with-click {
  cursor: pointer;
}
.toastify.dialogs.toast-error {
  border-left: 3px solid var(--color-element-error, var(--color-error));
}
.toastify.dialogs.toast-info {
  border-left: 3px solid var(--color-element-info, var(--color-primary));
}
.toastify.dialogs.toast-warning {
  border-left: 3px solid var(--color-element-warning, var(--color-warning));
}
.toastify.dialogs.toast-success {
  border-left: 3px solid var(--color-element-success, var(--color-success));
}
.toastify.dialogs.toast-undo {
  border-left: 3px solid var(--color-element-success, var(--color-success));
}
.toastify.dialogs.toast-loading {
  border-left: 3px solid var(--color-element-info, var(--color-primary));
}
.toastify.dialogs.toast-loading .toast-loader {
  display: inline-block;
  width: 20px;
  height: 20px;
  animation: rotate var(--animation-duration, 0.8s) linear infinite;
  margin-left: auto;
}

/* dark theme overrides for Nextcloud 24 and earlier */
.theme--dark .toastify.dialogs .toast-close {
  /* close icon style */
}
.theme--dark .toastify.dialogs .toast-close.toast-close::before {
  background-image: url(${y});
}
.nc-generic-dialog .dialog__actions {
	justify-content: space-between;
	min-width: calc(100% - 12px);
}
/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
/**
 * Icon styling of the file list row preview or fallback icon
 * (leading icon on the name row and header)
 */
._file-picker__file-icon_3v9zx_9 {
  position: relative;
  width: 32px;
  height: 32px;
  min-width: 32px;
  min-height: 32px;
  background-repeat: no-repeat;
  background-size: contain;
  display: flex;
  justify-content: center;
}

._file-picker__file-icon--primary_3v9zx_21 {
  color: var(--color-primary-element);
}

._file-picker__file-icon-overlay_3v9zx_25 {
  color: var(--color-primary-element-text);
  position: absolute;
  inset-block-start: 10px;
}/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
tr.file-picker__row[data-v-15187afc] {
  height: var(--row-height, 50px);
}
tr.file-picker__row td[data-v-15187afc] {
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: none;
}
tr.file-picker__row td.row-checkbox[data-v-15187afc] {
  padding: 0 2px;
}
tr.file-picker__row td[data-v-15187afc]:not(.row-checkbox) {
  padding-inline: 14px 0;
}
tr.file-picker__row td.row-size[data-v-15187afc] {
  text-align: end;
  padding-inline: 0 14px;
}
tr.file-picker__row td.row-name[data-v-15187afc] {
  padding-inline: 2px 0;
}
@keyframes gradient-15187afc {
0% {
    background-position: 0% 50%;
}
50% {
    background-position: 100% 50%;
}
100% {
    background-position: 0% 50%;
}
}
.loading-row .row-checkbox[data-v-15187afc] {
  text-align: center !important;
}
.loading-row span[data-v-15187afc] {
  display: inline-block;
  height: 24px;
  background: linear-gradient(to right, var(--color-background-darker), var(--color-text-maxcontrast), var(--color-background-darker));
  background-size: 600px 100%;
  border-radius: var(--border-radius);
  animation: gradient-15187afc 12s ease infinite;
}
.loading-row .row-wrapper[data-v-15187afc] {
  display: inline-flex;
  align-items: center;
}
.loading-row .row-checkbox span[data-v-15187afc] {
  width: 24px;
}
.loading-row .row-name span[data-v-15187afc]:last-of-type {
  margin-inline-start: 6px;
  width: 130px;
}
.loading-row .row-size span[data-v-15187afc] {
  width: 80px;
}
.loading-row .row-modified span[data-v-15187afc] {
  width: 90px;
}/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
tr.file-picker__row[data-v-4892c2a0] {
  height: var(--row-height, 50px);
}
tr.file-picker__row td[data-v-4892c2a0] {
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: none;
}
tr.file-picker__row td.row-checkbox[data-v-4892c2a0] {
  padding: 0 2px;
}
tr.file-picker__row td[data-v-4892c2a0]:not(.row-checkbox) {
  padding-inline: 14px 0;
}
tr.file-picker__row td.row-size[data-v-4892c2a0] {
  text-align: end;
  padding-inline: 0 14px;
}
tr.file-picker__row td.row-name[data-v-4892c2a0] {
  padding-inline: 2px 0;
}
.file-picker__row--selected[data-v-4892c2a0] {
  background-color: var(--color-background-dark);
}
.file-picker__row[data-v-4892c2a0]:hover {
  background-color: var(--color-background-hover);
}
.file-picker__name-container[data-v-4892c2a0] {
  display: flex;
  justify-content: start;
  align-items: center;
  height: 100%;
}
.file-picker__file-name[data-v-4892c2a0] {
  padding-inline-start: 6px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.file-picker__file-extension[data-v-4892c2a0] {
  color: var(--color-text-maxcontrast);
  min-width: fit-content;
}.file-picker__header-preview[data-v-4f5d2a56] {
  width: 22px;
  height: 32px;
  flex: 0 0 auto;
}
.file-picker__files[data-v-4f5d2a56] {
  margin: 2px;
  margin-inline-start: 12px;
  overflow: scroll auto;
}
.file-picker__files table[data-v-4f5d2a56] {
  width: 100%;
  max-height: 100%;
  table-layout: fixed;
}
.file-picker__files th[data-v-4f5d2a56] {
  position: sticky;
  z-index: 1;
  top: 0;
  background-color: var(--color-main-background);
  padding: 2px;
}
.file-picker__files th .header-wrapper[data-v-4f5d2a56] {
  display: flex;
}
.file-picker__files th.row-checkbox[data-v-4f5d2a56] {
  width: 44px;
}
.file-picker__files th.row-name[data-v-4f5d2a56] {
  width: 230px;
}
.file-picker__files th.row-size[data-v-4f5d2a56] {
  width: 100px;
}
.file-picker__files th.row-modified[data-v-4f5d2a56] {
  width: 120px;
}
.file-picker__files th[data-v-4f5d2a56]:not(.row-size) .button-vue__wrapper {
  justify-content: start;
  flex-direction: row-reverse;
}
.file-picker__files th[data-v-4f5d2a56]:not(.row-size) .button-vue {
  padding-inline: 16px 4px;
}
.file-picker__files th.row-size[data-v-4f5d2a56] .button-vue__wrapper {
  justify-content: end;
}
.file-picker__files th[data-v-4f5d2a56] .button-vue__wrapper {
  color: var(--color-text-maxcontrast);
}
.file-picker__files th[data-v-4f5d2a56] .button-vue__wrapper .button-vue__text {
  font-weight: normal;
}.file-picker__breadcrumbs[data-v-ec4d392b] {
  flex-grow: 0 !important;
}.file-picker__side[data-v-f5975252] {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  min-width: 200px;
  padding: 2px;
  margin-block-start: 7px;
  overflow: auto;
}
.file-picker__side[data-v-f5975252] .button-vue__wrapper {
  justify-content: start;
}
.file-picker__filter-input[data-v-f5975252] {
  margin-block: 7px;
  max-width: 260px;
}
@media (max-width: 736px) {
.file-picker__side[data-v-f5975252] {
    flex-direction: row;
    min-width: unset;
}
}
@media (max-width: 512px) {
.file-picker__side[data-v-f5975252] {
    flex-direction: row;
    min-width: unset;
}
.file-picker__filter-input[data-v-f5975252] {
    max-width: unset;
}
}/* Ensure focus outline is visible */
.file-picker__navigation {
  padding-inline: 8px 2px;
}
.file-picker__navigation, .file-picker__navigation * {
  box-sizing: border-box;
}
.file-picker__navigation .v-select.select {
  min-width: 220px;
}
@media (min-width: 513px) and (max-width: 736px) {
.file-picker__navigation {
    gap: 11px;
}
}
@media (max-width: 512px) {
.file-picker__navigation {
    flex-direction: column-reverse !important;
}
}.file-picker__view[data-v-552cc2f5] {
  height: 50px;
  display: flex;
  justify-content: start;
  align-items: center;
}
.file-picker__view h3[data-v-552cc2f5] {
  font-weight: bold;
  height: fit-content;
  margin: 0;
}
.file-picker__main[data-v-552cc2f5] {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  padding-inline: 2px;
}
.file-picker__main *[data-v-552cc2f5] {
  box-sizing: border-box;
}
[data-v-552cc2f5] .file-picker {
  height: min(80vh, 800px) !important;
}
@media (max-width: 512px) {
[data-v-552cc2f5] .file-picker {
    height: calc(100% - 16px - var(--default-clickable-area)) !important;
}
}
[data-v-552cc2f5] .file-picker__content {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}.public-auth-prompt__text[data-v-414f7090] {
  font-size: 1.25em;
  margin-block: 0 calc(3 * var(--default-grid-baseline));
}
.public-auth-prompt__header[data-v-414f7090] {
  margin-block: 0 calc(3 * var(--default-grid-baseline));
}
.public-auth-prompt__header[data-v-414f7090]:first-child {
  margin-top: 0;
}
.public-auth-prompt__input[data-v-414f7090] {
  margin-block: calc(4 * var(--default-grid-baseline)) calc(2 * var(--default-grid-baseline));
}`,"",{version:3,sources:["webpack://./node_modules/@nextcloud/dialogs/dist/style.css"],names:[],mappings:"AAAA;;;EAGE;AACF;EACE,gBAAgB;EAChB,gBAAgB;EAChB,8CAA8C;EAC9C,6BAA6B;EAC7B,6CAA6C;EAC7C,eAAe;EACf,gBAAgB;EAChB,eAAe;EACf,cAAc;EACd,mCAAmC;EACnC,aAAa;EACb,mBAAmB;EACnB,gBAAgB;AAClB;AACA;;EAEE,aAAa;EACb,mBAAmB;EACnB,WAAW;AACb;AACA;;EAEE,gBAAgB;EAChB,gBAAgB;EAChB,sBAAsB;EACtB,eAAe;EACf,YAAY;EACZ,aAAa;EACb,mBAAmB;EACnB,4BAA4B;EAC5B,2BAA2B;EAC3B,6BAA6B;EAC7B,aAAa;AACf;AACA;;EAEE,cAAc;EACd,YAAY;EACZ,YAAY;EACZ,gBAAgB;EAChB,iBAAiB;EACjB,YAAY;EACZ,oDAAoD;AACtD;AACA;;EAEE,yDAAsf;EACtf,YAAY;EACZ,wCAAwC;EACxC,qBAAqB;EACrB,WAAW;EACX,YAAY;AACd;AACA;;EAEE,WAAW;EACX,4BAA4B;EAC5B,iBAAiB;AACnB;AACA;;;;EAIE,eAAe;EACf,UAAU;AACZ;AACA;EACE,WAAW;AACb;AACA;EACE,eAAe;AACjB;AACA;EACE,qEAAqE;AACvE;AACA;EACE,sEAAsE;AACxE;AACA;EACE,yEAAyE;AAC3E;AACA;EACE,yEAAyE;AAC3E;AACA;EACE,yEAAyE;AAC3E;AACA;EACE,sEAAsE;AACxE;AACA;EACE,qBAAqB;EACrB,WAAW;EACX,YAAY;EACZ,iEAAiE;EACjE,iBAAiB;AACnB;;AAEA,sDAAsD;AACtD;EACE,qBAAqB;AACvB;AACA;EACE,yDAAkgB;AACpgB;AACA;CACC,8BAA8B;CAC9B,4BAA4B;AAC7B;AACA;;;EAGE;AACF;;;EAGE;AACF;EACE,kBAAkB;EAClB,WAAW;EACX,YAAY;EACZ,eAAe;EACf,gBAAgB;EAChB,4BAA4B;EAC5B,wBAAwB;EACxB,aAAa;EACb,uBAAuB;AACzB;;AAEA;EACE,mCAAmC;AACrC;;AAEA;EACE,wCAAwC;EACxC,kBAAkB;EAClB,uBAAuB;AACzB,CAAC;;;EAGC;AACF;EACE,+BAA+B;AACjC;AACA;EACE,eAAe;EACf,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AACA;EACE,cAAc;AAChB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,eAAe;EACf,sBAAsB;AACxB;AACA;EACE,qBAAqB;AACvB;AACA;AACA;IACI,2BAA2B;AAC/B;AACA;IACI,6BAA6B;AACjC;AACA;IACI,2BAA2B;AAC/B;AACA;AACA;EACE,6BAA6B;AAC/B;AACA;EACE,qBAAqB;EACrB,YAAY;EACZ,oIAAoI;EACpI,2BAA2B;EAC3B,mCAAmC;EACnC,8CAA8C;AAChD;AACA;EACE,oBAAoB;EACpB,mBAAmB;AACrB;AACA;EACE,WAAW;AACb;AACA;EACE,wBAAwB;EACxB,YAAY;AACd;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb,CAAC;;;EAGC;AACF;EACE,+BAA+B;AACjC;AACA;EACE,eAAe;EACf,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AACA;EACE,cAAc;AAChB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,eAAe;EACf,sBAAsB;AACxB;AACA;EACE,qBAAqB;AACvB;AACA;EACE,8CAA8C;AAChD;AACA;EACE,+CAA+C;AACjD;AACA;EACE,aAAa;EACb,sBAAsB;EACtB,mBAAmB;EACnB,YAAY;AACd;AACA;EACE,yBAAyB;EACzB,YAAY;EACZ,gBAAgB;EAChB,uBAAuB;AACzB;AACA;EACE,oCAAoC;EACpC,sBAAsB;AACxB,CAAC;EACC,WAAW;EACX,YAAY;EACZ,cAAc;AAChB;AACA;EACE,WAAW;EACX,yBAAyB;EACzB,qBAAqB;AACvB;AACA;EACE,WAAW;EACX,gBAAgB;EAChB,mBAAmB;AACrB;AACA;EACE,gBAAgB;EAChB,UAAU;EACV,MAAM;EACN,8CAA8C;EAC9C,YAAY;AACd;AACA;EACE,aAAa;AACf;AACA;EACE,WAAW;AACb;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;EACE,sBAAsB;EACtB,2BAA2B;AAC7B;AACA;EACE,wBAAwB;AAC1B;AACA;EACE,oBAAoB;AACtB;AACA;EACE,oCAAoC;AACtC;AACA;EACE,mBAAmB;AACrB,CAAC;EACC,uBAAuB;AACzB,CAAC;EACC,aAAa;EACb,sBAAsB;EACtB,oBAAoB;EACpB,WAAW;EACX,gBAAgB;EAChB,YAAY;EACZ,uBAAuB;EACvB,cAAc;AAChB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,iBAAiB;EACjB,gBAAgB;AAClB;AACA;AACA;IACI,mBAAmB;IACnB,gBAAgB;AACpB;AACA;AACA;AACA;IACI,mBAAmB;IACnB,gBAAgB;AACpB;AACA;IACI,gBAAgB;AACpB;AACA,CAAC,oCAAoC;AACrC;EACE,uBAAuB;AACzB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,gBAAgB;AAClB;AACA;AACA;IACI,SAAS;AACb;AACA;AACA;AACA;IACI,yCAAyC;AAC7C;AACA,CAAC;EACC,YAAY;EACZ,aAAa;EACb,sBAAsB;EACtB,mBAAmB;AACrB;AACA;EACE,iBAAiB;EACjB,mBAAmB;EACnB,SAAS;AACX;AACA;EACE,sBAAsB;EACtB,WAAW;EACX,aAAa;EACb,sBAAsB;EACtB,aAAa;EACb,OAAO;EACP,mBAAmB;AACrB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,mCAAmC;AACrC;AACA;AACA;IACI,oEAAoE;AACxE;AACA;AACA;EACE,aAAa;EACb,sBAAsB;EACtB,gBAAgB;AAClB,CAAC;EACC,iBAAiB;EACjB,sDAAsD;AACxD;AACA;EACE,sDAAsD;AACxD;AACA;EACE,aAAa;AACf;AACA;EACE,2FAA2F;AAC7F",sourcesContent:[`/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
.toastify.dialogs {
  min-width: 200px;
  background: none;
  background-color: var(--color-main-background);
  color: var(--color-main-text);
  box-shadow: 0 0 6px 0 var(--color-box-shadow);
  padding: 0 12px;
  margin-top: 45px;
  position: fixed;
  z-index: 10100;
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  min-height: 50px;
}
.toastify.dialogs .toast-loader-container,
.toastify.dialogs .toast-undo-container {
  display: flex;
  align-items: center;
  width: 100%;
}
.toastify.dialogs .toast-undo-button,
.toastify.dialogs .toast-close {
  position: static;
  overflow: hidden;
  box-sizing: border-box;
  min-width: 44px;
  height: 100%;
  padding: 12px;
  white-space: nowrap;
  background-repeat: no-repeat;
  background-position: center;
  background-color: transparent;
  min-height: 0;
}
.toastify.dialogs .toast-undo-button.toast-close,
.toastify.dialogs .toast-close.toast-close {
  text-indent: 0;
  opacity: 0.4;
  border: none;
  min-height: 44px;
  margin-left: 10px;
  font-size: 0;
  /* dark theme overrides for Nextcloud 25 and later */
}
.toastify.dialogs .toast-undo-button.toast-close::before,
.toastify.dialogs .toast-close.toast-close::before {
  background-image: url("data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20height='16'%20width='16'%20xmlns='http://www.w3.org/2000/svg'%20xml:space='preserve'%20style='fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2'%3e%3cpath%20d='M6.4%2019%205%2017.6l5.6-5.6L5%206.4%206.4%205l5.6%205.6L17.6%205%2019%206.4%2013.4%2012l5.6%205.6-1.4%201.4-5.6-5.6L6.4%2019Z'%20style='fill-rule:nonzero'%20transform='matrix(.85714%200%200%20.85714%20-2.286%20-2.286)'/%3e%3c/svg%3e");
  content: " ";
  filter: var(--background-invert-if-dark);
  display: inline-block;
  width: 16px;
  height: 16px;
}
.toastify.dialogs .toast-undo-button.toast-undo-button,
.toastify.dialogs .toast-close.toast-undo-button {
  margin: 3px;
  height: calc(100% - 2 * 3px);
  margin-left: 12px;
}
.toastify.dialogs .toast-undo-button:hover, .toastify.dialogs .toast-undo-button:focus, .toastify.dialogs .toast-undo-button:active,
.toastify.dialogs .toast-close:hover,
.toastify.dialogs .toast-close:focus,
.toastify.dialogs .toast-close:active {
  cursor: pointer;
  opacity: 1;
}
.toastify.dialogs.toastify-top {
  right: 10px;
}
.toastify.dialogs.toast-with-click {
  cursor: pointer;
}
.toastify.dialogs.toast-error {
  border-left: 3px solid var(--color-element-error, var(--color-error));
}
.toastify.dialogs.toast-info {
  border-left: 3px solid var(--color-element-info, var(--color-primary));
}
.toastify.dialogs.toast-warning {
  border-left: 3px solid var(--color-element-warning, var(--color-warning));
}
.toastify.dialogs.toast-success {
  border-left: 3px solid var(--color-element-success, var(--color-success));
}
.toastify.dialogs.toast-undo {
  border-left: 3px solid var(--color-element-success, var(--color-success));
}
.toastify.dialogs.toast-loading {
  border-left: 3px solid var(--color-element-info, var(--color-primary));
}
.toastify.dialogs.toast-loading .toast-loader {
  display: inline-block;
  width: 20px;
  height: 20px;
  animation: rotate var(--animation-duration, 0.8s) linear infinite;
  margin-left: auto;
}

/* dark theme overrides for Nextcloud 24 and earlier */
.theme--dark .toastify.dialogs .toast-close {
  /* close icon style */
}
.theme--dark .toastify.dialogs .toast-close.toast-close::before {
  background-image: url("data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20height='16'%20width='16'%20xmlns='http://www.w3.org/2000/svg'%20xml:space='preserve'%20style='fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2'%3e%3cpath%20d='M6.4%2019%205%2017.6l5.6-5.6L5%206.4%206.4%205l5.6%205.6L17.6%205%2019%206.4%2013.4%2012l5.6%205.6-1.4%201.4-5.6-5.6L6.4%2019Z'%20style='fill:%23fff;fill-rule:nonzero'%20transform='matrix(.85714%200%200%20.85714%20-2.286%20-2.286)'/%3e%3c/svg%3e");
}
.nc-generic-dialog .dialog__actions {
	justify-content: space-between;
	min-width: calc(100% - 12px);
}
/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
/**
 * Icon styling of the file list row preview or fallback icon
 * (leading icon on the name row and header)
 */
._file-picker__file-icon_3v9zx_9 {
  position: relative;
  width: 32px;
  height: 32px;
  min-width: 32px;
  min-height: 32px;
  background-repeat: no-repeat;
  background-size: contain;
  display: flex;
  justify-content: center;
}

._file-picker__file-icon--primary_3v9zx_21 {
  color: var(--color-primary-element);
}

._file-picker__file-icon-overlay_3v9zx_25 {
  color: var(--color-primary-element-text);
  position: absolute;
  inset-block-start: 10px;
}/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
tr.file-picker__row[data-v-15187afc] {
  height: var(--row-height, 50px);
}
tr.file-picker__row td[data-v-15187afc] {
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: none;
}
tr.file-picker__row td.row-checkbox[data-v-15187afc] {
  padding: 0 2px;
}
tr.file-picker__row td[data-v-15187afc]:not(.row-checkbox) {
  padding-inline: 14px 0;
}
tr.file-picker__row td.row-size[data-v-15187afc] {
  text-align: end;
  padding-inline: 0 14px;
}
tr.file-picker__row td.row-name[data-v-15187afc] {
  padding-inline: 2px 0;
}
@keyframes gradient-15187afc {
0% {
    background-position: 0% 50%;
}
50% {
    background-position: 100% 50%;
}
100% {
    background-position: 0% 50%;
}
}
.loading-row .row-checkbox[data-v-15187afc] {
  text-align: center !important;
}
.loading-row span[data-v-15187afc] {
  display: inline-block;
  height: 24px;
  background: linear-gradient(to right, var(--color-background-darker), var(--color-text-maxcontrast), var(--color-background-darker));
  background-size: 600px 100%;
  border-radius: var(--border-radius);
  animation: gradient-15187afc 12s ease infinite;
}
.loading-row .row-wrapper[data-v-15187afc] {
  display: inline-flex;
  align-items: center;
}
.loading-row .row-checkbox span[data-v-15187afc] {
  width: 24px;
}
.loading-row .row-name span[data-v-15187afc]:last-of-type {
  margin-inline-start: 6px;
  width: 130px;
}
.loading-row .row-size span[data-v-15187afc] {
  width: 80px;
}
.loading-row .row-modified span[data-v-15187afc] {
  width: 90px;
}/*!
 * SPDX-FileCopyrightText: 2023-2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
tr.file-picker__row[data-v-4892c2a0] {
  height: var(--row-height, 50px);
}
tr.file-picker__row td[data-v-4892c2a0] {
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: none;
}
tr.file-picker__row td.row-checkbox[data-v-4892c2a0] {
  padding: 0 2px;
}
tr.file-picker__row td[data-v-4892c2a0]:not(.row-checkbox) {
  padding-inline: 14px 0;
}
tr.file-picker__row td.row-size[data-v-4892c2a0] {
  text-align: end;
  padding-inline: 0 14px;
}
tr.file-picker__row td.row-name[data-v-4892c2a0] {
  padding-inline: 2px 0;
}
.file-picker__row--selected[data-v-4892c2a0] {
  background-color: var(--color-background-dark);
}
.file-picker__row[data-v-4892c2a0]:hover {
  background-color: var(--color-background-hover);
}
.file-picker__name-container[data-v-4892c2a0] {
  display: flex;
  justify-content: start;
  align-items: center;
  height: 100%;
}
.file-picker__file-name[data-v-4892c2a0] {
  padding-inline-start: 6px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.file-picker__file-extension[data-v-4892c2a0] {
  color: var(--color-text-maxcontrast);
  min-width: fit-content;
}.file-picker__header-preview[data-v-4f5d2a56] {
  width: 22px;
  height: 32px;
  flex: 0 0 auto;
}
.file-picker__files[data-v-4f5d2a56] {
  margin: 2px;
  margin-inline-start: 12px;
  overflow: scroll auto;
}
.file-picker__files table[data-v-4f5d2a56] {
  width: 100%;
  max-height: 100%;
  table-layout: fixed;
}
.file-picker__files th[data-v-4f5d2a56] {
  position: sticky;
  z-index: 1;
  top: 0;
  background-color: var(--color-main-background);
  padding: 2px;
}
.file-picker__files th .header-wrapper[data-v-4f5d2a56] {
  display: flex;
}
.file-picker__files th.row-checkbox[data-v-4f5d2a56] {
  width: 44px;
}
.file-picker__files th.row-name[data-v-4f5d2a56] {
  width: 230px;
}
.file-picker__files th.row-size[data-v-4f5d2a56] {
  width: 100px;
}
.file-picker__files th.row-modified[data-v-4f5d2a56] {
  width: 120px;
}
.file-picker__files th[data-v-4f5d2a56]:not(.row-size) .button-vue__wrapper {
  justify-content: start;
  flex-direction: row-reverse;
}
.file-picker__files th[data-v-4f5d2a56]:not(.row-size) .button-vue {
  padding-inline: 16px 4px;
}
.file-picker__files th.row-size[data-v-4f5d2a56] .button-vue__wrapper {
  justify-content: end;
}
.file-picker__files th[data-v-4f5d2a56] .button-vue__wrapper {
  color: var(--color-text-maxcontrast);
}
.file-picker__files th[data-v-4f5d2a56] .button-vue__wrapper .button-vue__text {
  font-weight: normal;
}.file-picker__breadcrumbs[data-v-ec4d392b] {
  flex-grow: 0 !important;
}.file-picker__side[data-v-f5975252] {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  min-width: 200px;
  padding: 2px;
  margin-block-start: 7px;
  overflow: auto;
}
.file-picker__side[data-v-f5975252] .button-vue__wrapper {
  justify-content: start;
}
.file-picker__filter-input[data-v-f5975252] {
  margin-block: 7px;
  max-width: 260px;
}
@media (max-width: 736px) {
.file-picker__side[data-v-f5975252] {
    flex-direction: row;
    min-width: unset;
}
}
@media (max-width: 512px) {
.file-picker__side[data-v-f5975252] {
    flex-direction: row;
    min-width: unset;
}
.file-picker__filter-input[data-v-f5975252] {
    max-width: unset;
}
}/* Ensure focus outline is visible */
.file-picker__navigation {
  padding-inline: 8px 2px;
}
.file-picker__navigation, .file-picker__navigation * {
  box-sizing: border-box;
}
.file-picker__navigation .v-select.select {
  min-width: 220px;
}
@media (min-width: 513px) and (max-width: 736px) {
.file-picker__navigation {
    gap: 11px;
}
}
@media (max-width: 512px) {
.file-picker__navigation {
    flex-direction: column-reverse !important;
}
}.file-picker__view[data-v-552cc2f5] {
  height: 50px;
  display: flex;
  justify-content: start;
  align-items: center;
}
.file-picker__view h3[data-v-552cc2f5] {
  font-weight: bold;
  height: fit-content;
  margin: 0;
}
.file-picker__main[data-v-552cc2f5] {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  padding-inline: 2px;
}
.file-picker__main *[data-v-552cc2f5] {
  box-sizing: border-box;
}
[data-v-552cc2f5] .file-picker {
  height: min(80vh, 800px) !important;
}
@media (max-width: 512px) {
[data-v-552cc2f5] .file-picker {
    height: calc(100% - 16px - var(--default-clickable-area)) !important;
}
}
[data-v-552cc2f5] .file-picker__content {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}.public-auth-prompt__text[data-v-414f7090] {
  font-size: 1.25em;
  margin-block: 0 calc(3 * var(--default-grid-baseline));
}
.public-auth-prompt__header[data-v-414f7090] {
  margin-block: 0 calc(3 * var(--default-grid-baseline));
}
.public-auth-prompt__header[data-v-414f7090]:first-child {
  margin-top: 0;
}
.public-auth-prompt__input[data-v-414f7090] {
  margin-block: calc(4 * var(--default-grid-baseline)) calc(2 * var(--default-grid-baseline));
}`],sourceRoot:""}]);const D=f}),76314:(O=>{"use strict";O.exports=function(C){var g=[];return g.toString=function(){return this.map(function(h){var d="",s=typeof h[5]<"u";return h[4]&&(d+="@supports (".concat(h[4],") {")),h[2]&&(d+="@media ".concat(h[2]," {")),s&&(d+="@layer".concat(h[5].length>0?" ".concat(h[5]):""," {")),d+=C(h),s&&(d+="}"),h[2]&&(d+="}"),h[4]&&(d+="}"),d}).join("")},g.i=function(h,d,s,S,R){typeof h=="string"&&(h=[[null,h,void 0]]);var v={};if(s)for(var b=0;b<this.length;b++){var f=this[b][0];f!=null&&(v[f]=!0)}for(var I=0;I<h.length;I++){var y=[].concat(h[I]);s&&v[y[0]]||(typeof R<"u"&&(typeof y[5]>"u"||(y[1]="@layer".concat(y[5].length>0?" ".concat(y[5]):""," {").concat(y[1],"}")),y[5]=R),d&&(y[2]&&(y[1]="@media ".concat(y[2]," {").concat(y[1],"}")),y[2]=d),S&&(y[4]?(y[1]="@supports (".concat(y[4],") {").concat(y[1],"}"),y[4]=S):y[4]="".concat(S)),g.push(y))}},g}}),4417:(O=>{"use strict";O.exports=function(C,g){return g||(g={}),C&&(C=String(C.__esModule?C.default:C),/^['"].*['"]$/.test(C)&&(C=C.slice(1,-1)),g.hash&&(C+=g.hash),/["'() \t\n]|(%20)/.test(C)||g.needQuotes?'"'.concat(C.replace(/"/g,'\\"').replace(/\n/g,"\\n"),'"'):C)}}),71354:(O=>{"use strict";O.exports=function(C){var g=C[1],_=C[3];if(!_)return g;if(typeof btoa=="function"){var h=btoa(unescape(encodeURIComponent(JSON.stringify(_)))),d="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(h),s="/*# ".concat(d," */");return[g].concat([s]).join(`
`)}return[g].join(`
`)}}),70580:(O=>{"use strict";/*!
 * escape-html
 * Copyright(c) 2012-2013 TJ Holowaychuk
 * Copyright(c) 2015 Andreas Lubbe
 * Copyright(c) 2015 Tiancheng "Timothy" Gu
 * MIT Licensed
 */var C=/["'&<>]/;O.exports=g;function g(_){var h=""+_,d=C.exec(h);if(!d)return h;var s,S="",R=0,v=0;for(R=d.index;R<h.length;R++){switch(h.charCodeAt(R)){case 34:s="&quot;";break;case 38:s="&amp;";break;case 39:s="&#39;";break;case 60:s="&lt;";break;case 62:s="&gt;";break;default:continue}v!==R&&(S+=h.substring(v,R)),v=R+1,S+=s}return v!==R?S+h.substring(v,R):S}}),65606:(O=>{var C=O.exports={},g,_;function h(){throw new Error("setTimeout has not been defined")}function d(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?g=setTimeout:g=h}catch{g=h}try{typeof clearTimeout=="function"?_=clearTimeout:_=d}catch{_=d}})();function s(m){if(g===setTimeout)return setTimeout(m,0);if((g===h||!g)&&setTimeout)return g=setTimeout,setTimeout(m,0);try{return g(m,0)}catch{try{return g.call(null,m,0)}catch{return g.call(this,m,0)}}}function S(m){if(_===clearTimeout)return clearTimeout(m);if((_===d||!_)&&clearTimeout)return _=clearTimeout,clearTimeout(m);try{return _(m)}catch{try{return _.call(null,m)}catch{return _.call(this,m)}}}var R=[],v=!1,b,f=-1;function I(){!v||!b||(v=!1,b.length?R=b.concat(R):f=-1,R.length&&y())}function y(){if(!v){var m=s(I);v=!0;for(var z=R.length;z;){for(b=R,R=[];++f<z;)b&&b[f].run();f=-1,z=R.length}b=null,v=!1,S(m)}}C.nextTick=function(m){var z=new Array(arguments.length-1);if(arguments.length>1)for(var Y=1;Y<arguments.length;Y++)z[Y-1]=arguments[Y];R.push(new D(m,z)),R.length===1&&!v&&s(y)};function D(m,z){this.fun=m,this.array=z}D.prototype.run=function(){this.fun.apply(null,this.array)},C.title="browser",C.browser=!0,C.env={},C.argv=[],C.version="",C.versions={};function x(){}C.on=x,C.addListener=x,C.once=x,C.off=x,C.removeListener=x,C.removeAllListeners=x,C.emit=x,C.prependListener=x,C.prependOnceListener=x,C.listeners=function(m){return[]},C.binding=function(m){throw new Error("process.binding is not supported")},C.cwd=function(){return"/"},C.chdir=function(m){throw new Error("process.chdir is not supported")},C.umask=function(){return 0}}),85072:(O=>{"use strict";var C=[];function g(d){for(var s=-1,S=0;S<C.length;S++)if(C[S].identifier===d){s=S;break}return s}function _(d,s){for(var S={},R=[],v=0;v<d.length;v++){var b=d[v],f=s.base?b[0]+s.base:b[0],I=S[f]||0,y="".concat(f," ").concat(I);S[f]=I+1;var D=g(y),x={css:b[1],media:b[2],sourceMap:b[3],supports:b[4],layer:b[5]};if(D!==-1)C[D].references++,C[D].updater(x);else{var m=h(x,s);s.byIndex=v,C.splice(v,0,{identifier:y,updater:m,references:1})}R.push(y)}return R}function h(d,s){var S=s.domAPI(s);S.update(d);var R=function(b){if(b){if(b.css===d.css&&b.media===d.media&&b.sourceMap===d.sourceMap&&b.supports===d.supports&&b.layer===d.layer)return;S.update(d=b)}else S.remove()};return R}O.exports=function(d,s){s=s||{},d=d||[];var S=_(d,s);return function(v){v=v||[];for(var b=0;b<S.length;b++){var f=S[b],I=g(f);C[I].references--}for(var y=_(v,s),D=0;D<S.length;D++){var x=S[D],m=g(x);C[m].references===0&&(C[m].updater(),C.splice(m,1))}S=y}}}),77659:(O=>{"use strict";var C={};function g(h){if(typeof C[h]>"u"){var d=document.querySelector(h);if(window.HTMLIFrameElement&&d instanceof window.HTMLIFrameElement)try{d=d.contentDocument.head}catch{d=null}C[h]=d}return C[h]}function _(h,d){var s=g(h);if(!s)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");s.appendChild(d)}O.exports=_}),10540:(O=>{"use strict";function C(g){var _=document.createElement("style");return g.setAttributes(_,g.attributes),g.insert(_,g.options),_}O.exports=C}),55056:((O,C,g)=>{"use strict";function _(h){var d=g.nc;d&&h.setAttribute("nonce",d)}O.exports=_}),97825:(O=>{"use strict";function C(h,d,s){var S="";s.supports&&(S+="@supports (".concat(s.supports,") {")),s.media&&(S+="@media ".concat(s.media," {"));var R=typeof s.layer<"u";R&&(S+="@layer".concat(s.layer.length>0?" ".concat(s.layer):""," {")),S+=s.css,R&&(S+="}"),s.media&&(S+="}"),s.supports&&(S+="}");var v=s.sourceMap;v&&typeof btoa<"u"&&(S+=`
/*# sourceMappingURL=data:application/json;base64,`.concat(btoa(unescape(encodeURIComponent(JSON.stringify(v))))," */")),d.styleTagTransform(S,h,d.options)}function g(h){if(h.parentNode===null)return!1;h.parentNode.removeChild(h)}function _(h){if(typeof document>"u")return{update:function(){},remove:function(){}};var d=h.insertStyleElement(h);return{update:function(S){C(d,h,S)},remove:function(){g(d)}}}O.exports=_}),41113:(O=>{"use strict";function C(g,_){if(_.styleSheet)_.styleSheet.cssText=g;else{for(;_.firstChild;)_.removeChild(_.firstChild);_.appendChild(document.createTextNode(g))}}O.exports=C}),85471:((O,C,g)=>{"use strict";g.d(C,{$9:()=>So,$V:()=>Io,Ay:()=>Se,EW:()=>Cr,Gt:()=>wr,IG:()=>_r,IJ:()=>Hn,KR:()=>zn,Kh:()=>mr,QW:()=>Wn,R1:()=>yn,Tm:()=>Et,WQ:()=>xr,dY:()=>Pr,g8:()=>pt,h:()=>wo,hZ:()=>ye,hi:()=>Do,i9:()=>ge,jr:()=>ii,lW:()=>jt,nI:()=>Vr,nT:()=>Yn,o5:()=>Lt,pM:()=>No,rY:()=>ni,sV:()=>Lo,tB:()=>Cn,uY:()=>ri,ux:()=>jn,wB:()=>bn});/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */var _=Object.freeze({}),h=Array.isArray;function d(e){return e==null}function s(e){return e!=null}function S(e){return e===!0}function R(e){return e===!1}function v(e){return typeof e=="string"||typeof e=="number"||typeof e=="symbol"||typeof e=="boolean"}function b(e){return typeof e=="function"}function f(e){return e!==null&&typeof e=="object"}var I=Object.prototype.toString;function y(e){return I.call(e).slice(8,-1)}function D(e){return I.call(e)==="[object Object]"}function x(e){return I.call(e)==="[object RegExp]"}function m(e){var t=parseFloat(String(e));return t>=0&&Math.floor(t)===t&&isFinite(e)}function z(e){return s(e)&&typeof e.then=="function"&&typeof e.catch=="function"}function Y(e){return e==null?"":Array.isArray(e)||D(e)&&e.toString===I?JSON.stringify(e,ee,2):String(e)}function ee(e,t){return t&&t.__v_isRef?t.value:t}function J(e){var t=parseFloat(e);return isNaN(t)?e:t}function E(e,t){for(var n=Object.create(null),r=e.split(","),i=0;i<r.length;i++)n[r[i]]=!0;return t?function(a){return n[a.toLowerCase()]}:function(a){return n[a]}}var q=E("slot,component",!0),oe=E("key,ref,slot,slot-scope,is");function G(e,t){var n=e.length;if(n){if(t===e[n-1]){e.length=n-1;return}var r=e.indexOf(t);if(r>-1)return e.splice(r,1)}}var ie=Object.prototype.hasOwnProperty;function $(e,t){return ie.call(e,t)}function B(e){var t=Object.create(null);return function(r){var i=t[r];return i||(t[r]=e(r))}}var Ce=/-(\w)/g,U=B(function(e){return e.replace(Ce,function(t,n){return n?n.toUpperCase():""})}),Xe=B(function(e){return e.charAt(0).toUpperCase()+e.slice(1)}),Me=/\B([A-Z])/g,Ye=B(function(e){return e.replace(Me,"-$1").toLowerCase()});function dn(e,t){function n(r){var i=arguments.length;return i?i>1?e.apply(t,arguments):e.call(t,r):e.call(t)}return n._length=e.length,n}function pn(e,t){return e.bind(t)}var Ze=Function.prototype.bind?pn:dn;function rt(e,t){t=t||0;for(var n=e.length-t,r=new Array(n);n--;)r[n]=e[n+t];return r}function ae(e,t){for(var n in t)e[n]=t[n];return e}function hn(e){for(var t={},n=0;n<e.length;n++)e[n]&&ae(t,e[n]);return t}function fe(e,t,n){}var mt=function(e,t,n){return!1},qe=function(e){return e};function lt(e,t){if(e===t)return!0;var n=f(e),r=f(t);if(n&&r)try{var i=Array.isArray(e),a=Array.isArray(t);if(i&&a)return e.length===t.length&&e.every(function(u,w){return lt(u,t[w])});if(e instanceof Date&&t instanceof Date)return e.getTime()===t.getTime();if(!i&&!a){var o=Object.keys(e),c=Object.keys(t);return o.length===c.length&&o.every(function(u){return lt(e[u],t[u])})}else return!1}catch{return!1}else return!n&&!r?String(e)===String(t):!1}function Zt(e,t){for(var n=0;n<e.length;n++)if(lt(e[n],t))return n;return-1}function An(e){var t=!1;return function(){t||(t=!0,e.apply(this,arguments))}}function Nn(e,t){return e===t?e===0&&1/e!==1/t:e===e||t===t}var fr="data-server-rendered",vn=["component","directive","filter"],ur=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch","renderTracked","renderTriggered"],ke={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:mt,isReservedAttr:mt,isUnknownElement:mt,getTagNamespace:fe,parsePlatformTagName:qe,mustUseProp:mt,async:!0,_lifecycleHooks:ur},dr=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function pr(e){var t=(e+"").charCodeAt(0);return t===36||t===95}function _e(e,t,n,r){Object.defineProperty(e,t,{value:n,enumerable:!!r,writable:!0,configurable:!0})}var Qr=new RegExp("[^".concat(dr.source,".$_\\d]"));function hr(e){if(!Qr.test(e)){var t=e.split(".");return function(n){for(var r=0;r<t.length;r++){if(!n)return;n=n[t[r]]}return n}}}var qt="__proto__"in{},ze=typeof window<"u",Fe=ze&&window.navigator.userAgent.toLowerCase(),wt=Fe&&/msie|trident/.test(Fe),xt=Fe&&Fe.indexOf("msie 9.0")>0,Bn=Fe&&Fe.indexOf("edge/")>0;Fe&&Fe.indexOf("android")>0;var Q=Fe&&/iphone|ipad|ipod|ios/.test(Fe);Fe&&/chrome\/\d+/.test(Fe),Fe&&/phantomjs/.test(Fe);var j=Fe&&Fe.match(/firefox\/(\d+)/),V={}.watch,Z=!1;if(ze)try{var Ae={};Object.defineProperty(Ae,"passive",{get:function(){Z=!0}}),window.addEventListener("test-passive",null,Ae)}catch{}var Re,Ge=function(){return Re===void 0&&(!ze&&typeof g.g<"u"?Re=g.g.process&&g.g.process.env.VUE_ENV==="server":Re=!1),Re},Pt=ze&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function Tt(e){return typeof e=="function"&&/native code/.test(e.toString())}var ft=typeof Symbol<"u"&&Tt(Symbol)&&typeof Reflect<"u"&&Tt(Reflect.ownKeys),Jt;typeof Set<"u"&&Tt(Set)?Jt=Set:Jt=(function(){function e(){this.set=Object.create(null)}return e.prototype.has=function(t){return this.set[t]===!0},e.prototype.add=function(t){this.set[t]=!0},e.prototype.clear=function(){this.set=Object.create(null)},e})();var me=null;function Vr(){return me&&{proxy:me}}function Je(e){e===void 0&&(e=null),e||me&&me._scope.off(),me=e,e&&e._scope.on()}var Ne=(function(){function e(t,n,r,i,a,o,c,u){this.tag=t,this.data=n,this.children=r,this.text=i,this.elm=a,this.ns=void 0,this.context=o,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=n&&n.key,this.componentOptions=c,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=u,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1}return Object.defineProperty(e.prototype,"child",{get:function(){return this.componentInstance},enumerable:!1,configurable:!0}),e})(),St=function(e){e===void 0&&(e="");var t=new Ne;return t.text=e,t.isComment=!0,t};function $t(e){return new Ne(void 0,void 0,void 0,String(e))}function Pn(e){var t=new Ne(e.tag,e.data,e.children&&e.children.slice(),e.text,e.elm,e.context,e.componentOptions,e.asyncFactory);return t.ns=e.ns,t.isStatic=e.isStatic,t.key=e.key,t.isComment=e.isComment,t.fnContext=e.fnContext,t.fnOptions=e.fnOptions,t.fnScopeId=e.fnScopeId,t.asyncMeta=e.asyncMeta,t.isCloned=!0,t}var Ar=function(){return Ar=Object.assign||function(t){for(var n,r=1,i=arguments.length;r<i;r++){n=arguments[r];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},Ar.apply(this,arguments)};typeof SuppressedError=="function"&&SuppressedError;var mn=0,Ie=[],Qt=function(){for(var e=0;e<Ie.length;e++){var t=Ie[e];t.subs=t.subs.filter(function(n){return n}),t._pending=!1}Ie.length=0},Ke=(function(){function e(){this._pending=!1,this.id=mn++,this.subs=[]}return e.prototype.addSub=function(t){this.subs.push(t)},e.prototype.removeSub=function(t){this.subs[this.subs.indexOf(t)]=null,this._pending||(this._pending=!0,Ie.push(this))},e.prototype.depend=function(t){e.target&&e.target.addDep(this)},e.prototype.notify=function(t){for(var n=this.subs.filter(function(o){return o}),r=0,i=n.length;r<i;r++){var a=n[r];a.update()}},e})();Ke.target=null;var gn=[];function Mt(e){gn.push(e),Ke.target=e}function Ft(){gn.pop(),Ke.target=gn[gn.length-1]}var vr=Array.prototype,Oe=Object.create(vr),$n=["push","pop","shift","unshift","splice","sort","reverse"];$n.forEach(function(e){var t=vr[e];_e(Oe,e,function(){for(var r=[],i=0;i<arguments.length;i++)r[i]=arguments[i];var a=t.apply(this,r),o=this.__ob__,c;switch(e){case"push":case"unshift":c=r;break;case"splice":c=r.slice(2);break}return c&&o.observeArray(c),o.dep.notify(),a})});var _n=Object.getOwnPropertyNames(Oe),En={},Mn=!0;function gt(e){Mn=e}var ei={notify:fe,depend:fe,addSub:fe,removeSub:fe},Fn=(function(){function e(t,n,r){if(n===void 0&&(n=!1),r===void 0&&(r=!1),this.value=t,this.shallow=n,this.mock=r,this.dep=r?ei:new Ke,this.vmCount=0,_e(t,"__ob__",this),h(t)){if(!r)if(qt)t.__proto__=Oe;else for(var i=0,a=_n.length;i<a;i++){var o=_n[i];_e(t,o,Oe[o])}n||this.observeArray(t)}else for(var c=Object.keys(t),i=0;i<c.length;i++){var o=c[i];dt(t,o,En,void 0,n,r)}}return e.prototype.observeArray=function(t){for(var n=0,r=t.length;n<r;n++)ut(t[n],!1,this.mock)},e})();function ut(e,t,n){if(e&&$(e,"__ob__")&&e.__ob__ instanceof Fn)return e.__ob__;if(Mn&&(n||!Ge())&&(h(e)||D(e))&&Object.isExtensible(e)&&!e.__v_skip&&!ge(e)&&!(e instanceof Ne))return new Fn(e,t,n)}function dt(e,t,n,r,i,a,o){o===void 0&&(o=!1);var c=new Ke,u=Object.getOwnPropertyDescriptor(e,t);if(!(u&&u.configurable===!1)){var w=u&&u.get,L=u&&u.set;(!w||L)&&(n===En||arguments.length===2)&&(n=e[t]);var N=i?n&&n.__ob__:ut(n,!1,a);return Object.defineProperty(e,t,{enumerable:!0,configurable:!0,get:function(){var W=w?w.call(e):n;return Ke.target&&(c.depend(),N&&(N.dep.depend(),h(W)&&Le(W))),ge(W)&&!i?W.value:W},set:function(W){var le=w?w.call(e):n;if(Nn(le,W)){if(L)L.call(e,W);else{if(w)return;if(!i&&ge(le)&&!ge(W)){le.value=W;return}else n=W}N=i?W&&W.__ob__:ut(W,!1,a),c.notify()}}}),c}}function ye(e,t,n){if(!Et(e)){var r=e.__ob__;return h(e)&&m(t)?(e.length=Math.max(e.length,t),e.splice(t,1,n),r&&!r.shallow&&r.mock&&ut(n,!1,!0),n):t in e&&!(t in Object.prototype)?(e[t]=n,n):e._isVue||r&&r.vmCount?n:r?(dt(r.value,t,n,void 0,r.shallow,r.mock),r.dep.notify(),n):(e[t]=n,n)}}function Un(e,t){if(h(e)&&m(t)){e.splice(t,1);return}var n=e.__ob__;e._isVue||n&&n.vmCount||Et(e)||$(e,t)&&(delete e[t],n&&n.dep.notify())}function Le(e){for(var t=void 0,n=0,r=e.length;n<r;n++)t=e[n],t&&t.__ob__&&t.__ob__.dep.depend(),h(t)&&Le(t)}function mr(e){return Ut(e,!1),e}function Ee(e){return Ut(e,!0),_e(e,"__v_isShallow",!0),e}function Ut(e,t){if(!Et(e)){if(0)var n;var r=ut(e,t,Ge())}}function pt(e){return Et(e)?pt(e.__v_raw):!!(e&&e.__ob__)}function _t(e){return!!(e&&e.__v_isShallow)}function Et(e){return!!(e&&e.__v_isReadonly)}function gr(e){return pt(e)||Et(e)}function jn(e){var t=e&&e.__v_raw;return t?jn(t):e}function _r(e){return Object.isExtensible(e)&&_e(e,"__v_skip",!0),e}function Vt(e){var t=y(e);return t==="Map"||t==="WeakMap"||t==="Set"||t==="WeakSet"}var yt="__v_isRef";function ge(e){return!!(e&&e.__v_isRef===!0)}function zn(e){return It(e,!1)}function Hn(e){return It(e,!0)}function It(e,t){if(ge(e))return e;var n={};return _e(n,yt,!0),_e(n,"__v_isShallow",t),_e(n,"dep",dt(n,"value",e,null,t,Ge())),n}function Gn(e){e.dep&&e.dep.notify()}function yn(e){return ge(e)?e.value:e}function ti(e){if(pt(e))return e;for(var t={},n=Object.keys(e),r=0;r<n.length;r++)en(t,e,n[r]);return t}function en(e,t,n){Object.defineProperty(e,n,{enumerable:!0,configurable:!0,get:function(){var r=t[n];if(ge(r))return r.value;var i=r&&r.__ob__;return i&&i.dep.depend(),r},set:function(r){var i=t[n];ge(i)&&!ge(r)?i.value=r:t[n]=r}})}function ni(e){var t=new Ke,n=e(function(){t.depend()},function(){t.notify()}),r=n.get,i=n.set,a={get value(){return r()},set value(o){i(o)}};return _e(a,yt,!0),a}function Wn(e){var t=h(e)?new Array(e.length):{};for(var n in e)t[n]=jt(e,n);return t}function jt(e,t,n){var r=e[t];if(ge(r))return r;var i={get value(){var a=e[t];return a===void 0?n:a},set value(a){e[t]=a}};return _e(i,yt,!0),i}var zt="__v_rawToReadonly",it="__v_rawToShallowReadonly";function Cn(e){return Xn(e,!1)}function Xn(e,t){if(!D(e)||Et(e))return e;var n=t?it:zt,r=e[n];if(r)return r;var i=Object.create(Object.getPrototypeOf(e));_e(e,n,i),_e(i,"__v_isReadonly",!0),_e(i,"__v_raw",e),ge(e)&&_e(i,yt,!0),(t||_t(e))&&_e(i,"__v_isShallow",!0);for(var a=Object.keys(e),o=0;o<a.length;o++)Er(i,e,a[o],t);return i}function Er(e,t,n,r){Object.defineProperty(e,n,{enumerable:!0,configurable:!0,get:function(){var i=t[n];return r||!D(i)?i:Cn(i)},set:function(){}})}function yr(e){return Xn(e,!0)}function Cr(e,t){var n,r,i=b(e);i?(n=e,r=fe):(n=e.get,r=e.set);var a=Ge()?null:new rr(me,n,fe,{lazy:!0}),o={effect:a,get value(){return a?(a.dirty&&a.evaluate(),Ke.target&&a.depend(),a.value):n()},set value(c){r(c)}};return _e(o,yt,!0),_e(o,"__v_isReadonly",i),o}var Ot="watcher",tn="".concat(Ot," callback"),at="".concat(Ot," getter"),Ht="".concat(Ot," cleanup");function Yn(e,t){return wn(e,null,t)}function Kn(e,t){return wn(e,null,{flush:"post"})}function Xi(e,t){return wn(e,null,{flush:"sync"})}var nn={};function bn(e,t,n){return wn(e,t,n)}function wn(e,t,n){var r=n===void 0?_:n,i=r.immediate,a=r.deep,o=r.flush,c=o===void 0?"pre":o,u=r.onTrack,w=r.onTrigger,L=function(se){st("Invalid watch source: ".concat(se,". A watch source can only be a getter/effect ")+"function, a ref, a reactive object, or an array of these types.")},N=me,X=function(se,tt,je){je===void 0&&(je=null);var bt=Dt(se,null,je,N,tt);return a&&bt&&bt.__ob__&&bt.__ob__.dep.depend(),bt},W,le=!1,te=!1;if(ge(e)?(W=function(){return e.value},le=_t(e)):pt(e)?(W=function(){return e.__ob__.dep.depend(),e},a=!0):h(e)?(te=!0,le=e.some(function(se){return pt(se)||_t(se)}),W=function(){return e.map(function(se){if(ge(se))return se.value;if(pt(se))return se.__ob__.dep.depend(),In(se);if(b(se))return X(se,at)})}):b(e)?t?W=function(){return X(e,at)}:W=function(){if(!(N&&N._isDestroyed))return Pe&&Pe(),X(e,Ot,[De])}:W=fe,t&&a){var Ve=W;W=function(){return In(Ve())}}var Pe,De=function(se){Pe=ue.onStop=function(){X(se,Ht)}};if(Ge())return De=fe,t?i&&X(t,tn,[W(),te?[]:void 0,De]):W(),fe;var ue=new rr(me,W,fe,{lazy:!0});ue.noRecurse=!t;var et=te?[]:nn;return ue.run=function(){if(ue.active)if(t){var se=ue.get();(a||le||(te?se.some(function(tt,je){return Nn(tt,et[je])}):Nn(se,et)))&&(Pe&&Pe(),X(t,tn,[se,et===nn?void 0:et,De]),et=se)}else ue.get()},c==="sync"?ue.update=ue.run:c==="post"?(ue.post=!0,ue.update=function(){return vi(ue)}):ue.update=function(){if(N&&N===me&&!N._isMounted){var se=N._preWatchers||(N._preWatchers=[]);se.indexOf(ue)<0&&se.push(ue)}else vi(ue)},t?i?ue.run():et=ue.get():c==="post"&&N?N.$once("hook:mounted",function(){return ue.get()}):ue.get(),function(){ue.teardown()}}var be,br=(function(){function e(t){t===void 0&&(t=!1),this.detached=t,this.active=!0,this.effects=[],this.cleanups=[],this.parent=be,!t&&be&&(this.index=(be.scopes||(be.scopes=[])).push(this)-1)}return e.prototype.run=function(t){if(this.active){var n=be;try{return be=this,t()}finally{be=n}}},e.prototype.on=function(){be=this},e.prototype.off=function(){be=this.parent},e.prototype.stop=function(t){if(this.active){var n=void 0,r=void 0;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].teardown();for(n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.scopes)for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);if(!this.detached&&this.parent&&!t){var i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0,this.active=!1}},e})();function ri(e){return new br(e)}function xe(e,t){t===void 0&&(t=be),t&&t.active&&t.effects.push(e)}function Lt(){return be}function ii(e){be&&be.cleanups.push(e)}function wr(e,t){me&&(xn(me)[e]=t)}function xn(e){var t=e._provided,n=e.$parent&&e.$parent._provided;return n===t?e._provided=Object.create(n):t}function xr(e,t,n){n===void 0&&(n=!1);var r=me;if(r){var i=r.$parent&&r.$parent._provided;if(i&&e in i)return i[e];if(arguments.length>1)return n&&b(t)?t.call(r):t}}var Zn=B(function(e){var t=e.charAt(0)==="&";e=t?e.slice(1):e;var n=e.charAt(0)==="~";e=n?e.slice(1):e;var r=e.charAt(0)==="!";return e=r?e.slice(1):e,{name:e,once:n,capture:r,passive:t}});function qn(e,t){function n(){var r=n.fns;if(h(r))for(var i=r.slice(),a=0;a<i.length;a++)Dt(i[a],null,arguments,t,"v-on handler");else return Dt(r,null,arguments,t,"v-on handler")}return n.fns=e,n}function Qe(e,t,n,r,i,a){var o,c,u,w;for(o in e)c=e[o],u=t[o],w=Zn(o),d(c)||(d(u)?(d(c.fns)&&(c=e[o]=qn(c,a)),S(w.once)&&(c=e[o]=i(w.name,c,w.capture)),n(w.name,c,w.capture,w.passive,w.params)):c!==u&&(u.fns=c,e[o]=u));for(o in t)d(e[o])&&(w=Zn(o),r(w.name,t[o],w.capture))}function He(e,t,n){e instanceof Ne&&(e=e.data.hook||(e.data.hook={}));var r,i=e[t];function a(){n.apply(this,arguments),G(r.fns,a)}d(i)?r=qn([a]):s(i.fns)&&S(i.merged)?(r=i,r.fns.push(a)):r=qn([i,a]),r.merged=!0,e[t]=r}function Tr(e,t,n){var r=t.options.props;if(!d(r)){var i={},a=e.attrs,o=e.props;if(s(a)||s(o))for(var c in r){var u=Ye(c);if(0)var w;Jn(i,o,c,u,!0)||Jn(i,a,c,u,!1)}return i}}function Jn(e,t,n,r,i){if(s(t)){if($(t,n))return e[n]=t[n],i||delete t[n],!0;if($(t,r))return e[n]=t[r],i||delete t[r],!0}return!1}function Qn(e){for(var t=0;t<e.length;t++)if(h(e[t]))return Array.prototype.concat.apply([],e);return e}function Tn(e){return v(e)?[$t(e)]:h(e)?Vn(e):void 0}function We(e){return s(e)&&s(e.text)&&R(e.isComment)}function Vn(e,t){var n=[],r,i,a,o;for(r=0;r<e.length;r++)i=e[r],!(d(i)||typeof i=="boolean")&&(a=n.length-1,o=n[a],h(i)?i.length>0&&(i=Vn(i,"".concat(t||"","_").concat(r)),We(i[0])&&We(o)&&(n[a]=$t(o.text+i[0].text),i.shift()),n.push.apply(n,i)):v(i)?We(o)?n[a]=$t(o.text+i):i!==""&&n.push($t(i)):We(i)&&We(o)?n[a]=$t(o.text+i.text):(S(e._isVList)&&s(i.tag)&&d(i.key)&&s(t)&&(i.key="__vlist".concat(t,"_").concat(r,"__")),n.push(i)));return n}function Sr(e,t){var n=null,r,i,a,o;if(h(e)||typeof e=="string")for(n=new Array(e.length),r=0,i=e.length;r<i;r++)n[r]=t(e[r],r);else if(typeof e=="number")for(n=new Array(e),r=0;r<e;r++)n[r]=t(r+1,r);else if(f(e))if(ft&&e[Symbol.iterator]){n=[];for(var c=e[Symbol.iterator](),u=c.next();!u.done;)n.push(t(u.value,n.length)),u=c.next()}else for(a=Object.keys(e),n=new Array(a.length),r=0,i=a.length;r<i;r++)o=a[r],n[r]=t(e[o],o,r);return s(n)||(n=[]),n._isVList=!0,n}function Ir(e,t,n,r){var i=this.$scopedSlots[e],a;i?(n=n||{},r&&(n=ae(ae({},r),n)),a=i(n)||(b(t)?t():t)):a=this.$slots[e]||(b(t)?t():t);var o=n&&n.slot;return o?this.$createElement("template",{slot:o},a):a}function Or(e){return Ur(this.$options,"filters",e,!0)||qe}function Lr(e,t){return h(e)?e.indexOf(t)===-1:e!==t}function H(e,t,n,r,i){var a=ke.keyCodes[t]||n;return i&&r&&!ke.keyCodes[t]?Lr(i,r):a?Lr(a,e):r?Ye(r)!==t:e===void 0}function l(e,t,n,r,i){if(n&&f(n)){h(n)&&(n=hn(n));var a=void 0,o=function(u){if(u==="class"||u==="style"||oe(u))a=e;else{var w=e.attrs&&e.attrs.type;a=r||ke.mustUseProp(t,w,u)?e.domProps||(e.domProps={}):e.attrs||(e.attrs={})}var L=U(u),N=Ye(u);if(!(L in a)&&!(N in a)&&(a[u]=n[u],i)){var X=e.on||(e.on={});X["update:".concat(u)]=function(W){n[u]=W}}};for(var c in n)o(c)}return e}function k(e,t){var n=this._staticTrees||(this._staticTrees=[]),r=n[e];return r&&!t||(r=n[e]=this.$options.staticRenderFns[e].call(this._renderProxy,this._c,this),ve(r,"__static__".concat(e),!1)),r}function F(e,t,n){return ve(e,"__once__".concat(t).concat(n?"_".concat(n):""),!0),e}function ve(e,t,n){if(h(e))for(var r=0;r<e.length;r++)e[r]&&typeof e[r]!="string"&&Be(e[r],"".concat(t,"_").concat(r),n);else Be(e,t,n)}function Be(e,t,n){e.isStatic=!0,e.key=t,e.isOnce=n}function we(e,t){if(t&&D(t)){var n=e.on=e.on?ae({},e.on):{};for(var r in t){var i=n[r],a=t[r];n[r]=i?[].concat(i,a):a}}return e}function Ue(e,t,n,r){t=t||{$stable:!n};for(var i=0;i<e.length;i++){var a=e[i];h(a)?Ue(a,t,n):a&&(a.proxy&&(a.fn.proxy=!0),t[a.key]=a.fn)}return r&&(t.$key=r),t}function ht(e,t){for(var n=0;n<t.length;n+=2){var r=t[n];typeof r=="string"&&r&&(e[t[n]]=t[n+1])}return e}function Gt(e,t){return typeof e=="string"?t+e:e}function Sn(e){e._o=F,e._n=J,e._s=Y,e._l=Sr,e._t=Ir,e._q=lt,e._i=Zt,e._m=k,e._f=Or,e._k=H,e._b=l,e._v=$t,e._e=St,e._u=Ue,e._g=we,e._d=ht,e._p=Gt}function Te(e,t){if(!e||!e.length)return{};for(var n={},r=0,i=e.length;r<i;r++){var a=e[r],o=a.data;if(o&&o.attrs&&o.attrs.slot&&delete o.attrs.slot,(a.context===t||a.fnContext===t)&&o&&o.slot!=null){var c=o.slot,u=n[c]||(n[c]=[]);a.tag==="template"?u.push.apply(u,a.children||[]):u.push(a)}else(n.default||(n.default=[])).push(a)}for(var w in n)n[w].every(Dr)&&delete n[w];return n}function Dr(e){return e.isComment&&!e.asyncFactory||e.text===" "}function Wt(e){return e.isComment&&e.asyncFactory}function er(e,t,n,r){var i,a=Object.keys(n).length>0,o=t?!!t.$stable:!a,c=t&&t.$key;if(!t)i={};else{if(t._normalized)return t._normalized;if(o&&r&&r!==_&&c===r.$key&&!a&&!r.$hasNormal)return r;i={};for(var u in t)t[u]&&u[0]!=="$"&&(i[u]=uo(e,n,u,t[u]))}for(var w in n)w in i||(i[w]=po(n,w));return t&&Object.isExtensible(t)&&(t._normalized=i),_e(i,"$stable",o),_e(i,"$key",c),_e(i,"$hasNormal",a),i}function uo(e,t,n,r){var i=function(){var a=me;Je(e);var o=arguments.length?r.apply(null,arguments):r({});o=o&&typeof o=="object"&&!h(o)?[o]:Tn(o);var c=o&&o[0];return Je(a),o&&(!c||o.length===1&&c.isComment&&!Wt(c))?void 0:o};return r.proxy&&Object.defineProperty(t,n,{get:i,enumerable:!0,configurable:!0}),i}function po(e,t){return function(){return e[t]}}function ho(e){var t=e.$options,n=t.setup;if(n){var r=e._setupContext=Yi(e);Je(e),Mt();var i=Dt(n,null,[e._props||Ee({}),r],e,"setup");if(Ft(),Je(),b(i))t.render=i;else if(f(i))if(e._setupState=i,i.__sfc){var o=e._setupProxy={};for(var a in i)a!=="__sfc"&&en(o,i,a)}else for(var a in i)pr(a)||en(e,i,a)}}function Yi(e){var t=!1;return{get attrs(){if(!e._attrsProxy){var n=e._attrsProxy={};_e(n,"_v_attr_proxy",!0),kr(n,e.$attrs,_,e,"$attrs")}return e._attrsProxy},get listeners(){if(!e._listenersProxy){var n=e._listenersProxy={};kr(n,e.$listeners,_,e,"$listeners")}return e._listenersProxy},get slots(){return vo(e)},emit:Ze(e.$emit,e),expose:function(n){n&&Object.keys(n).forEach(function(r){return en(e,n,r)})}}}function kr(e,t,n,r,i){var a=!1;for(var o in t)o in e?t[o]!==n[o]&&(a=!0):(a=!0,Ao(e,o,r,i));for(var o in e)o in t||(a=!0,delete e[o]);return a}function Ao(e,t,n,r){Object.defineProperty(e,t,{enumerable:!0,configurable:!0,get:function(){return n[r][t]}})}function vo(e){return e._slotsProxy||Ki(e._slotsProxy={},e.$scopedSlots),e._slotsProxy}function Ki(e,t){for(var n in t)e[n]=t[n];for(var n in e)n in t||delete e[n]}function ol(){return ai().slots}function sl(){return ai().attrs}function cl(){return ai().listeners}function ai(){var e=me;return e._setupContext||(e._setupContext=Yi(e))}function ll(e,t){var n=h(e)?e.reduce(function(a,o){return a[o]={},a},{}):e;for(var r in t){var i=n[r];i?h(i)||b(i)?n[r]={type:i,default:t[r]}:i.default=t[r]:i===null&&(n[r]={default:t[r]})}return n}function mo(e){e._vnode=null,e._staticTrees=null;var t=e.$options,n=e.$vnode=t._parentVnode,r=n&&n.context;e.$slots=Te(t._renderChildren,r),e.$scopedSlots=n?er(e.$parent,n.data.scopedSlots,e.$slots):_,e._c=function(a,o,c,u){return tr(e,a,o,c,u,!1)},e.$createElement=function(a,o,c,u){return tr(e,a,o,c,u,!0)};var i=n&&n.data;dt(e,"$attrs",i&&i.attrs||_,null,!0),dt(e,"$listeners",t._parentListeners||_,null,!0)}var Rr=null;function go(e){Sn(e.prototype),e.prototype.$nextTick=function(t){return Pr(t,this)},e.prototype._render=function(){var t=this,n=t.$options,r=n.render,i=n._parentVnode;i&&t._isMounted&&(t.$scopedSlots=er(t.$parent,i.data.scopedSlots,t.$slots,t.$scopedSlots),t._slotsProxy&&Ki(t._slotsProxy,t.$scopedSlots)),t.$vnode=i;var a=me,o=Rr,c;try{Je(t),Rr=t,c=r.call(t._renderProxy,t.$createElement)}catch(u){rn(u,t,"render"),c=t._vnode}finally{Rr=o,Je(a)}return h(c)&&c.length===1&&(c=c[0]),c instanceof Ne||(c=St()),c.parent=i,c}}function oi(e,t){return(e.__esModule||ft&&e[Symbol.toStringTag]==="Module")&&(e=e.default),f(e)?t.extend(e):e}function _o(e,t,n,r,i){var a=St();return a.asyncFactory=e,a.asyncMeta={data:t,context:n,children:r,tag:i},a}function Eo(e,t){if(S(e.error)&&s(e.errorComp))return e.errorComp;if(s(e.resolved))return e.resolved;var n=Rr;if(n&&s(e.owners)&&e.owners.indexOf(n)===-1&&e.owners.push(n),S(e.loading)&&s(e.loadingComp))return e.loadingComp;if(n&&!s(e.owners)){var r=e.owners=[n],i=!0,a=null,o=null;n.$on("hook:destroyed",function(){return G(r,n)});var c=function(N){for(var X=0,W=r.length;X<W;X++)r[X].$forceUpdate();N&&(r.length=0,a!==null&&(clearTimeout(a),a=null),o!==null&&(clearTimeout(o),o=null))},u=An(function(N){e.resolved=oi(N,t),i?r.length=0:c(!0)}),w=An(function(N){s(e.errorComp)&&(e.error=!0,c(!0))}),L=e(u,w);return f(L)&&(z(L)?d(e.resolved)&&L.then(u,w):z(L.component)&&(L.component.then(u,w),s(L.error)&&(e.errorComp=oi(L.error,t)),s(L.loading)&&(e.loadingComp=oi(L.loading,t),L.delay===0?e.loading=!0:a=setTimeout(function(){a=null,d(e.resolved)&&d(e.error)&&(e.loading=!0,c(!1))},L.delay||200)),s(L.timeout)&&(o=setTimeout(function(){o=null,d(e.resolved)&&w(null)},L.timeout)))),i=!1,e.loading?e.loadingComp:e.resolved}}function Zi(e){if(h(e))for(var t=0;t<e.length;t++){var n=e[t];if(s(n)&&(s(n.componentOptions)||Wt(n)))return n}}var yo=1,qi=2;function tr(e,t,n,r,i,a){return(h(n)||v(n))&&(i=r,r=n,n=void 0),S(a)&&(i=qi),Co(e,t,n,r,i)}function Co(e,t,n,r,i){if(s(n)&&s(n.__ob__)||(s(n)&&s(n.is)&&(t=n.is),!t))return St();h(r)&&b(r[0])&&(n=n||{},n.scopedSlots={default:r[0]},r.length=0),i===qi?r=Tn(r):i===yo&&(r=Qn(r));var a,o;if(typeof t=="string"){var c=void 0;o=e.$vnode&&e.$vnode.ns||ke.getTagNamespace(t),ke.isReservedTag(t)?a=new Ne(ke.parsePlatformTagName(t),n,r,void 0,void 0,e):(!n||!n.pre)&&s(c=Ur(e.$options,"components",t))?a=ua(c,n,e,r,t):a=new Ne(t,n,r,void 0,void 0,e)}else a=ua(t,n,e,r);return h(a)?a:s(a)?(s(o)&&Ji(a,o),s(n)&&bo(n),a):St()}function Ji(e,t,n){if(e.ns=t,e.tag==="foreignObject"&&(t=void 0,n=!0),s(e.children))for(var r=0,i=e.children.length;r<i;r++){var a=e.children[r];s(a.tag)&&(d(a.ns)||S(n)&&a.tag!=="svg")&&Ji(a,t,n)}}function bo(e){f(e.style)&&In(e.style),f(e.class)&&In(e.class)}function wo(e,t,n){return tr(me,e,t,n,2,!0)}function rn(e,t,n){Mt();try{if(t)for(var r=t;r=r.$parent;){var i=r.$options.errorCaptured;if(i)for(var a=0;a<i.length;a++)try{var o=i[a].call(r,e,t,n)===!1;if(o)return}catch(c){Qi(c,r,"errorCaptured hook")}}Qi(e,t,n)}finally{Ft()}}function Dt(e,t,n,r,i){var a;try{a=n?e.apply(t,n):e.call(t),a&&!a._isVue&&z(a)&&!a._handled&&(a.catch(function(o){return rn(o,r,i+" (Promise/async)")}),a._handled=!0)}catch(o){rn(o,r,i)}return a}function Qi(e,t,n){if(ke.errorHandler)try{return ke.errorHandler.call(null,e,t,n)}catch(r){r!==e&&Vi(r,null,"config.errorHandler")}Vi(e,t,n)}function Vi(e,t,n){if(ze&&typeof console<"u")console.error(e);else throw e}var si=!1,ci=[],li=!1;function Nr(){li=!1;var e=ci.slice(0);ci.length=0;for(var t=0;t<e.length;t++)e[t]()}var nr;if(typeof Promise<"u"&&Tt(Promise)){var xo=Promise.resolve();nr=function(){xo.then(Nr),Q&&setTimeout(fe)},si=!0}else if(!wt&&typeof MutationObserver<"u"&&(Tt(MutationObserver)||MutationObserver.toString()==="[object MutationObserverConstructor]")){var Br=1,To=new MutationObserver(Nr),ea=document.createTextNode(String(Br));To.observe(ea,{characterData:!0}),nr=function(){Br=(Br+1)%2,ea.data=String(Br)},si=!0}else typeof setImmediate<"u"&&Tt(setImmediate)?nr=function(){setImmediate(Nr)}:nr=function(){setTimeout(Nr,0)};function Pr(e,t){var n;if(ci.push(function(){if(e)try{e.call(t)}catch(r){rn(r,t,"nextTick")}else n&&n(t)}),li||(li=!0,nr()),!e&&typeof Promise<"u")return new Promise(function(r){n=r})}function fl(e){e===void 0&&(e="$style");{if(!me)return _;var t=me[e];return t||_}}function So(e){if(ze){var t=me;t&&Kn(function(){var n=t.$el,r=e(t,t._setupProxy);if(n&&n.nodeType===1){var i=n.style;for(var a in r)i.setProperty("--".concat(a),r[a])}})}}function Io(e){b(e)&&(e={loader:e});var t=e.loader,n=e.loadingComponent,r=e.errorComponent,i=e.delay,a=i===void 0?200:i,o=e.timeout,c=e.suspensible,u=c===void 0?!1:c,w=e.onError,L=null,N=0,X=function(){return N++,L=null,W()},W=function(){var le;return L||(le=L=t().catch(function(te){if(te=te instanceof Error?te:new Error(String(te)),w)return new Promise(function(Ve,Pe){var De=function(){return Ve(X())},ue=function(){return Pe(te)};w(te,De,ue,N+1)});throw te}).then(function(te){return le!==L&&L?L:(te&&(te.__esModule||te[Symbol.toStringTag]==="Module")&&(te=te.default),te)}))};return function(){var le=W();return{component:le,delay:a,timeout:o,error:r,loading:n}}}function ot(e){return function(t,n){if(n===void 0&&(n=me),!!n)return Oo(n,e,t)}}function ul(e){return e==="beforeDestroy"?e="beforeUnmount":e==="destroyed"&&(e="unmounted"),"on".concat(e[0].toUpperCase()+e.slice(1))}function Oo(e,t,n){var r=e.$options;r[t]=pa(r[t],n)}var dl=ot("beforeMount"),Lo=ot("mounted"),pl=ot("beforeUpdate"),hl=ot("updated"),Al=ot("beforeDestroy"),Do=ot("destroyed"),vl=ot("activated"),ml=ot("deactivated"),gl=ot("serverPrefetch"),_l=ot("renderTracked"),El=ot("renderTriggered"),ko=ot("errorCaptured");function yl(e,t){t===void 0&&(t=me),ko(e,t)}var Ro="2.7.16";function No(e){return e}var ta=new Jt;function In(e){return $r(e,ta),ta.clear(),e}function $r(e,t){var n,r,i=h(e);if(!(!i&&!f(e)||e.__v_skip||Object.isFrozen(e)||e instanceof Ne)){if(e.__ob__){var a=e.__ob__.dep.id;if(t.has(a))return;t.add(a)}if(i)for(n=e.length;n--;)$r(e[n],t);else if(ge(e))$r(e.value,t);else for(r=Object.keys(e),n=r.length;n--;)$r(e[r[n]],t)}}var Bo=0,rr=(function(){function e(t,n,r,i,a){xe(this,be&&!be._vm?be:t?t._scope:void 0),(this.vm=t)&&a&&(t._watcher=this),i?(this.deep=!!i.deep,this.user=!!i.user,this.lazy=!!i.lazy,this.sync=!!i.sync,this.before=i.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=r,this.id=++Bo,this.active=!0,this.post=!1,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new Jt,this.newDepIds=new Jt,this.expression="",b(n)?this.getter=n:(this.getter=hr(n),this.getter||(this.getter=fe)),this.value=this.lazy?void 0:this.get()}return e.prototype.get=function(){Mt(this);var t,n=this.vm;try{t=this.getter.call(n,n)}catch(r){if(this.user)rn(r,n,'getter for watcher "'.concat(this.expression,'"'));else throw r}finally{this.deep&&In(t),Ft(),this.cleanupDeps()}return t},e.prototype.addDep=function(t){var n=t.id;this.newDepIds.has(n)||(this.newDepIds.add(n),this.newDeps.push(t),this.depIds.has(n)||t.addSub(this))},e.prototype.cleanupDeps=function(){for(var t=this.deps.length;t--;){var n=this.deps[t];this.newDepIds.has(n.id)||n.removeSub(this)}var r=this.depIds;this.depIds=this.newDepIds,this.newDepIds=r,this.newDepIds.clear(),r=this.deps,this.deps=this.newDeps,this.newDeps=r,this.newDeps.length=0},e.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():vi(this)},e.prototype.run=function(){if(this.active){var t=this.get();if(t!==this.value||f(t)||this.deep){var n=this.value;if(this.value=t,this.user){var r='callback for watcher "'.concat(this.expression,'"');Dt(this.cb,this.vm,[t,n],this.vm,r)}else this.cb.call(this.vm,t,n)}}},e.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},e.prototype.depend=function(){for(var t=this.deps.length;t--;)this.deps[t].depend()},e.prototype.teardown=function(){if(this.vm&&!this.vm._isBeingDestroyed&&G(this.vm._scope.effects,this),this.active){for(var t=this.deps.length;t--;)this.deps[t].removeSub(this);this.active=!1,this.onStop&&this.onStop()}},e})(),Cl,bl;if(0)var wl;function Po(e){e._events=Object.create(null),e._hasHookEvent=!1;var t=e.$options._parentListeners;t&&na(e,t)}var ir;function $o(e,t){ir.$on(e,t)}function Mo(e,t){ir.$off(e,t)}function Fo(e,t){var n=ir;return function r(){var i=t.apply(null,arguments);i!==null&&n.$off(e,r)}}function na(e,t,n){ir=e,Qe(t,n||{},$o,Mo,Fo,e),ir=void 0}function Uo(e){var t=/^hook:/;e.prototype.$on=function(n,r){var i=this;if(h(n))for(var a=0,o=n.length;a<o;a++)i.$on(n[a],r);else(i._events[n]||(i._events[n]=[])).push(r),t.test(n)&&(i._hasHookEvent=!0);return i},e.prototype.$once=function(n,r){var i=this;function a(){i.$off(n,a),r.apply(i,arguments)}return a.fn=r,i.$on(n,a),i},e.prototype.$off=function(n,r){var i=this;if(!arguments.length)return i._events=Object.create(null),i;if(h(n)){for(var a=0,o=n.length;a<o;a++)i.$off(n[a],r);return i}var c=i._events[n];if(!c)return i;if(!r)return i._events[n]=null,i;for(var u,w=c.length;w--;)if(u=c[w],u===r||u.fn===r){c.splice(w,1);break}return i},e.prototype.$emit=function(n){var r=this;if(0)var i;var a=r._events[n];if(a){a=a.length>1?rt(a):a;for(var o=rt(arguments,1),c='event handler for "'.concat(n,'"'),u=0,w=a.length;u<w;u++)Dt(a[u],r,o,r,c)}return r}}var an=null,xl=!1;function ra(e){var t=an;return an=e,function(){an=t}}function jo(e){var t=e.$options,n=t.parent;if(n&&!t.abstract){for(;n.$options.abstract&&n.$parent;)n=n.$parent;n.$children.push(e)}e.$parent=n,e.$root=n?n.$root:e,e.$children=[],e.$refs={},e._provided=n?n._provided:Object.create(null),e._watcher=null,e._inactive=null,e._directInactive=!1,e._isMounted=!1,e._isDestroyed=!1,e._isBeingDestroyed=!1}function zo(e){e.prototype._update=function(t,n){var r=this,i=r.$el,a=r._vnode,o=ra(r);r._vnode=t,a?r.$el=r.__patch__(a,t):r.$el=r.__patch__(r.$el,t,n,!1),o(),i&&(i.__vue__=null),r.$el&&(r.$el.__vue__=r);for(var c=r;c&&c.$vnode&&c.$parent&&c.$vnode===c.$parent._vnode;)c.$parent.$el=c.$el,c=c.$parent},e.prototype.$forceUpdate=function(){var t=this;t._watcher&&t._watcher.update()},e.prototype.$destroy=function(){var t=this;if(!t._isBeingDestroyed){At(t,"beforeDestroy"),t._isBeingDestroyed=!0;var n=t.$parent;n&&!n._isBeingDestroyed&&!t.$options.abstract&&G(n.$children,t),t._scope.stop(),t._data.__ob__&&t._data.__ob__.vmCount--,t._isDestroyed=!0,t.__patch__(t._vnode,null),At(t,"destroyed"),t.$off(),t.$el&&(t.$el.__vue__=null),t.$vnode&&(t.$vnode.parent=null)}}}function Ho(e,t,n){e.$el=t,e.$options.render||(e.$options.render=St),At(e,"beforeMount");var r;r=function(){e._update(e._render(),n)};var i={before:function(){e._isMounted&&!e._isDestroyed&&At(e,"beforeUpdate")}};new rr(e,r,fe,i,!0),n=!1;var a=e._preWatchers;if(a)for(var o=0;o<a.length;o++)a[o].run();return e.$vnode==null&&(e._isMounted=!0,At(e,"mounted")),e}function Go(e,t,n,r,i){var a=r.data.scopedSlots,o=e.$scopedSlots,c=!!(a&&!a.$stable||o!==_&&!o.$stable||a&&e.$scopedSlots.$key!==a.$key||!a&&e.$scopedSlots.$key),u=!!(i||e.$options._renderChildren||c),w=e.$vnode;e.$options._parentVnode=r,e.$vnode=r,e._vnode&&(e._vnode.parent=r),e.$options._renderChildren=i;var L=r.data.attrs||_;e._attrsProxy&&kr(e._attrsProxy,L,w.data&&w.data.attrs||_,e,"$attrs")&&(u=!0),e.$attrs=L,n=n||_;var N=e.$options._parentListeners;if(e._listenersProxy&&kr(e._listenersProxy,n,N||_,e,"$listeners"),e.$listeners=e.$options._parentListeners=n,na(e,n,N),t&&e.$options.props){gt(!1);for(var X=e._props,W=e.$options._propKeys||[],le=0;le<W.length;le++){var te=W[le],Ve=e.$options.props;X[te]=_i(te,Ve,t,e)}gt(!0),e.$options.propsData=t}u&&(e.$slots=Te(i,r.context),e.$forceUpdate())}function ia(e){for(;e&&(e=e.$parent);)if(e._inactive)return!0;return!1}function fi(e,t){if(t){if(e._directInactive=!1,ia(e))return}else if(e._directInactive)return;if(e._inactive||e._inactive===null){e._inactive=!1;for(var n=0;n<e.$children.length;n++)fi(e.$children[n]);At(e,"activated")}}function aa(e,t){if(!(t&&(e._directInactive=!0,ia(e)))&&!e._inactive){e._inactive=!0;for(var n=0;n<e.$children.length;n++)aa(e.$children[n]);At(e,"deactivated")}}function At(e,t,n,r){r===void 0&&(r=!0),Mt();var i=me,a=Lt();r&&Je(e);var o=e.$options[t],c="".concat(t," hook");if(o)for(var u=0,w=o.length;u<w;u++)Dt(o[u],e,n||null,e,c);e._hasHookEvent&&e.$emit("hook:"+t),r&&(Je(i),a&&a.on()),Ft()}var Tl=100,kt=[],ui=[],Mr={},Sl={},di=!1,pi=!1,On=0;function Wo(){On=kt.length=ui.length=0,Mr={},di=pi=!1}var oa=0,hi=Date.now;if(ze&&!wt){var Ai=window.performance;Ai&&typeof Ai.now=="function"&&hi()>document.createEvent("Event").timeStamp&&(hi=function(){return Ai.now()})}var Xo=function(e,t){if(e.post){if(!t.post)return 1}else if(t.post)return-1;return e.id-t.id};function Yo(){oa=hi(),pi=!0;var e,t;for(kt.sort(Xo),On=0;On<kt.length;On++)e=kt[On],e.before&&e.before(),t=e.id,Mr[t]=null,e.run();var n=ui.slice(),r=kt.slice();Wo(),qo(n),Ko(r),Qt(),Pt&&ke.devtools&&Pt.emit("flush")}function Ko(e){for(var t=e.length;t--;){var n=e[t],r=n.vm;r&&r._watcher===n&&r._isMounted&&!r._isDestroyed&&At(r,"updated")}}function Zo(e){e._inactive=!1,ui.push(e)}function qo(e){for(var t=0;t<e.length;t++)e[t]._inactive=!0,fi(e[t],!0)}function vi(e){var t=e.id;if(Mr[t]==null&&!(e===Ke.target&&e.noRecurse)){if(Mr[t]=!0,!pi)kt.push(e);else{for(var n=kt.length-1;n>On&&kt[n].id>e.id;)n--;kt.splice(n+1,0,e)}di||(di=!0,Pr(Yo))}}function Jo(e){var t=e.$options.provide;if(t){var n=b(t)?t.call(e):t;if(!f(n))return;for(var r=xn(e),i=ft?Reflect.ownKeys(n):Object.keys(n),a=0;a<i.length;a++){var o=i[a];Object.defineProperty(r,o,Object.getOwnPropertyDescriptor(n,o))}}}function Qo(e){var t=sa(e.$options.inject,e);t&&(gt(!1),Object.keys(t).forEach(function(n){dt(e,n,t[n])}),gt(!0))}function sa(e,t){if(e){for(var n=Object.create(null),r=ft?Reflect.ownKeys(e):Object.keys(e),i=0;i<r.length;i++){var a=r[i];if(a!=="__ob__"){var o=e[a].from;if(o in t._provided)n[a]=t._provided[o];else if("default"in e[a]){var c=e[a].default;n[a]=b(c)?c.call(t):c}}}return n}}function mi(e,t,n,r,i){var a=this,o=i.options,c;$(r,"_uid")?(c=Object.create(r),c._original=r):(c=r,r=r._original);var u=S(o._compiled),w=!u;this.data=e,this.props=t,this.children=n,this.parent=r,this.listeners=e.on||_,this.injections=sa(o.inject,r),this.slots=function(){return a.$slots||er(r,e.scopedSlots,a.$slots=Te(n,r)),a.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return er(r,e.scopedSlots,this.slots())}}),u&&(this.$options=o,this.$slots=this.slots(),this.$scopedSlots=er(r,e.scopedSlots,this.$slots)),o._scopeId?this._c=function(L,N,X,W){var le=tr(c,L,N,X,W,w);return le&&!h(le)&&(le.fnScopeId=o._scopeId,le.fnContext=r),le}:this._c=function(L,N,X,W){return tr(c,L,N,X,W,w)}}Sn(mi.prototype);function Vo(e,t,n,r,i){var a=e.options,o={},c=a.props;if(s(c))for(var u in c)o[u]=_i(u,c,t||_);else s(n.attrs)&&la(o,n.attrs),s(n.props)&&la(o,n.props);var w=new mi(n,o,i,r,e),L=a.render.call(null,w._c,w);if(L instanceof Ne)return ca(L,n,w.parent,a,w);if(h(L)){for(var N=Tn(L)||[],X=new Array(N.length),W=0;W<N.length;W++)X[W]=ca(N[W],n,w.parent,a,w);return X}}function ca(e,t,n,r,i){var a=Pn(e);return a.fnContext=n,a.fnOptions=r,t.slot&&((a.data||(a.data={})).slot=t.slot),a}function la(e,t){for(var n in t)e[U(n)]=t[n]}function Fr(e){return e.name||e.__name||e._componentTag}var gi={init:function(e,t){if(e.componentInstance&&!e.componentInstance._isDestroyed&&e.data.keepAlive){var n=e;gi.prepatch(n,n)}else{var r=e.componentInstance=es(e,an);r.$mount(t?e.elm:void 0,t)}},prepatch:function(e,t){var n=t.componentOptions,r=t.componentInstance=e.componentInstance;Go(r,n.propsData,n.listeners,t,n.children)},insert:function(e){var t=e.context,n=e.componentInstance;n._isMounted||(n._isMounted=!0,At(n,"mounted")),e.data.keepAlive&&(t._isMounted?Zo(n):fi(n,!0))},destroy:function(e){var t=e.componentInstance;t._isDestroyed||(e.data.keepAlive?aa(t,!0):t.$destroy())}},fa=Object.keys(gi);function ua(e,t,n,r,i){if(!d(e)){var a=n.$options._base;if(f(e)&&(e=a.extend(e)),typeof e=="function"){var o;if(d(e.cid)&&(o=e,e=Eo(o,a),e===void 0))return _o(o,t,n,r,i);t=t||{},bi(e),s(t.model)&&rs(e.options,t);var c=Tr(t,e,i);if(S(e.options.functional))return Vo(e,c,t,n,r);var u=t.on;if(t.on=t.nativeOn,S(e.options.abstract)){var w=t.slot;t={},w&&(t.slot=w)}ts(t);var L=Fr(e.options)||i,N=new Ne("vue-component-".concat(e.cid).concat(L?"-".concat(L):""),t,void 0,void 0,void 0,n,{Ctor:e,propsData:c,listeners:u,tag:i,children:r},o);return N}}}function es(e,t){var n={_isComponent:!0,_parentVnode:e,parent:t},r=e.data.inlineTemplate;return s(r)&&(n.render=r.render,n.staticRenderFns=r.staticRenderFns),new e.componentOptions.Ctor(n)}function ts(e){for(var t=e.hook||(e.hook={}),n=0;n<fa.length;n++){var r=fa[n],i=t[r],a=gi[r];i!==a&&!(i&&i._merged)&&(t[r]=i?ns(a,i):a)}}function ns(e,t){var n=function(r,i){e(r,i),t(r,i)};return n._merged=!0,n}function rs(e,t){var n=e.model&&e.model.prop||"value",r=e.model&&e.model.event||"input";(t.attrs||(t.attrs={}))[n]=t.model.value;var i=t.on||(t.on={}),a=i[r],o=t.model.callback;s(a)?(h(a)?a.indexOf(o)===-1:a!==o)&&(i[r]=[o].concat(a)):i[r]=o}var st=fe,Il=null,Ol,Ll;if(0)var Dl,kl,Rl,Nl;var Ct=ke.optionMergeStrategies;function ar(e,t,n){if(n===void 0&&(n=!0),!t)return e;for(var r,i,a,o=ft?Reflect.ownKeys(t):Object.keys(t),c=0;c<o.length;c++)r=o[c],r!=="__ob__"&&(i=e[r],a=t[r],!n||!$(e,r)?ye(e,r,a):i!==a&&D(i)&&D(a)&&ar(i,a));return e}function da(e,t,n){return n?function(){var i=b(t)?t.call(n,n):t,a=b(e)?e.call(n,n):e;return i?ar(i,a):a}:t?e?function(){return ar(b(t)?t.call(this,this):t,b(e)?e.call(this,this):e)}:t:e}Ct.data=function(e,t,n){return n?da(e,t,n):t&&typeof t!="function"?e:da(e,t)};function pa(e,t){var n=t?e?e.concat(t):h(t)?t:[t]:e;return n&&is(n)}function is(e){for(var t=[],n=0;n<e.length;n++)t.indexOf(e[n])===-1&&t.push(e[n]);return t}ur.forEach(function(e){Ct[e]=pa});function as(e,t,n,r){var i=Object.create(e||null);return t?ae(i,t):i}vn.forEach(function(e){Ct[e+"s"]=as}),Ct.watch=function(e,t,n,r){if(e===V&&(e=void 0),t===V&&(t=void 0),!t)return Object.create(e||null);if(!e)return t;var i={};ae(i,e);for(var a in t){var o=i[a],c=t[a];o&&!h(o)&&(o=[o]),i[a]=o?o.concat(c):h(c)?c:[c]}return i},Ct.props=Ct.methods=Ct.inject=Ct.computed=function(e,t,n,r){if(!e)return t;var i=Object.create(null);return ae(i,e),t&&ae(i,t),i},Ct.provide=function(e,t){return e?function(){var n=Object.create(null);return ar(n,b(e)?e.call(this):e),t&&ar(n,b(t)?t.call(this):t,!1),n}:t};var os=function(e,t){return t===void 0?e:t};function Bl(e){for(var t in e.components)ss(t)}function ss(e){new RegExp("^[a-zA-Z][\\-\\.0-9_".concat(dr.source,"]*$")).test(e)||st('Invalid component name: "'+e+'". Component names should conform to valid custom element name in html5 specification.'),(q(e)||ke.isReservedTag(e))&&st("Do not use built-in or reserved HTML elements as component id: "+e)}function cs(e,t){var n=e.props;if(n){var r={},i,a,o;if(h(n))for(i=n.length;i--;)a=n[i],typeof a=="string"&&(o=U(a),r[o]={type:null});else if(D(n))for(var c in n)a=n[c],o=U(c),r[o]=D(a)?a:{type:a};e.props=r}}function ls(e,t){var n=e.inject;if(n){var r=e.inject={};if(h(n))for(var i=0;i<n.length;i++)r[n[i]]={from:n[i]};else if(D(n))for(var a in n){var o=n[a];r[a]=D(o)?ae({from:a},o):{from:o}}}}function fs(e){var t=e.directives;if(t)for(var n in t){var r=t[n];b(r)&&(t[n]={bind:r,update:r})}}function Pl(e,t,n){D(t)||st('Invalid value for option "'.concat(e,'": expected an Object, ')+"but got ".concat(y(t),"."),n)}function on(e,t,n){if(b(t)&&(t=t.options),cs(t,n),ls(t,n),fs(t),!t._base&&(t.extends&&(e=on(e,t.extends,n)),t.mixins))for(var r=0,i=t.mixins.length;r<i;r++)e=on(e,t.mixins[r],n);var a={},o;for(o in e)c(o);for(o in t)$(e,o)||c(o);function c(u){var w=Ct[u]||os;a[u]=w(e[u],t[u],n,u)}return a}function Ur(e,t,n,r){if(typeof n=="string"){var i=e[t];if($(i,n))return i[n];var a=U(n);if($(i,a))return i[a];var o=Xe(a);if($(i,o))return i[o];var c=i[n]||i[a]||i[o];return c}}function _i(e,t,n,r){var i=t[e],a=!$(n,e),o=n[e],c=Aa(Boolean,i.type);if(c>-1){if(a&&!$(i,"default"))o=!1;else if(o===""||o===Ye(e)){var u=Aa(String,i.type);(u<0||c<u)&&(o=!0)}}if(o===void 0){o=us(r,i,e);var w=Mn;gt(!0),ut(o),gt(w)}return o}function us(e,t,n){if($(t,"default")){var r=t.default;return e&&e.$options.propsData&&e.$options.propsData[n]===void 0&&e._props[n]!==void 0?e._props[n]:b(r)&&jr(t.type)!=="Function"?r.call(e):r}}function $l(e,t,n,r,i){if(e.required&&i){st('Missing required prop: "'+t+'"',r);return}if(!(n==null&&!e.required)){var a=e.type,o=!a||a===!0,c=[];if(a){h(a)||(a=[a]);for(var u=0;u<a.length&&!o;u++){var w=ps(n,a[u],r);c.push(w.expectedType||""),o=w.valid}}var L=c.some(function(X){return X});if(!o&&L){st(As(t,n,c),r);return}var N=e.validator;N&&(N(n)||st('Invalid prop: custom validator check failed for prop "'+t+'".',r))}}var ds=/^(String|Number|Boolean|Function|Symbol|BigInt)$/;function ps(e,t,n){var r,i=jr(t);if(ds.test(i)){var a=typeof e;r=a===i.toLowerCase(),!r&&a==="object"&&(r=e instanceof t)}else if(i==="Object")r=D(e);else if(i==="Array")r=h(e);else try{r=e instanceof t}catch{st('Invalid prop type: "'+String(t)+'" is not a constructor',n),r=!1}return{valid:r,expectedType:i}}var hs=/^\s*function (\w+)/;function jr(e){var t=e&&e.toString().match(hs);return t?t[1]:""}function ha(e,t){return jr(e)===jr(t)}function Aa(e,t){if(!h(t))return ha(t,e)?0:-1;for(var n=0,r=t.length;n<r;n++)if(ha(t[n],e))return n;return-1}function As(e,t,n){var r='Invalid prop: type check failed for prop "'.concat(e,'".')+" Expected ".concat(n.map(Xe).join(", ")),i=n[0],a=y(t);return n.length===1&&Ei(i)&&Ei(typeof t)&&!ms(i,a)&&(r+=" with value ".concat(va(t,i))),r+=", got ".concat(a," "),Ei(a)&&(r+="with value ".concat(va(t,a),".")),r}function va(e,t){return t==="String"?'"'.concat(e,'"'):t==="Number"?"".concat(Number(e)):"".concat(e)}var vs=null;function Ei(e){return vs.some(function(t){return e.toLowerCase()===t})}function ms(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return e.some(function(n){return n.toLowerCase()==="boolean"})}var Ml;if(0)var Fl,Ul,jl,zl,Hl,Gl,Wl;var Xt={enumerable:!0,configurable:!0,get:fe,set:fe};function yi(e,t,n){Xt.get=function(){return this[t][n]},Xt.set=function(i){this[t][n]=i},Object.defineProperty(e,n,Xt)}function gs(e){var t=e.$options;if(t.props&&_s(e,t.props),ho(e),t.methods&&ws(e,t.methods),t.data)Es(e);else{var n=ut(e._data={});n&&n.vmCount++}t.computed&&bs(e,t.computed),t.watch&&t.watch!==V&&xs(e,t.watch)}function _s(e,t){var n=e.$options.propsData||{},r=e._props=Ee({}),i=e.$options._propKeys=[],a=!e.$parent;a||gt(!1);var o=function(u){i.push(u);var w=_i(u,t,n,e);if(0)var L;else dt(r,u,w,void 0,!0);u in e||yi(e,"_props",u)};for(var c in t)o(c);gt(!0)}function Es(e){var t=e.$options.data;t=e._data=b(t)?ys(t,e):t||{},D(t)||(t={});for(var n=Object.keys(t),r=e.$options.props,i=e.$options.methods,a=n.length;a--;){var o=n[a];r&&$(r,o)||pr(o)||yi(e,"_data",o)}var c=ut(t);c&&c.vmCount++}function ys(e,t){Mt();try{return e.call(t,t)}catch(n){return rn(n,t,"data()"),{}}finally{Ft()}}var Cs={lazy:!0};function bs(e,t){var n=e._computedWatchers=Object.create(null),r=Ge();for(var i in t){var a=t[i],o=b(a)?a:a.get;r||(n[i]=new rr(e,o||fe,fe,Cs)),i in e||ma(e,i,a)}}function ma(e,t,n){var r=!Ge();b(n)?(Xt.get=r?ga(t):_a(n),Xt.set=fe):(Xt.get=n.get?r&&n.cache!==!1?ga(t):_a(n.get):fe,Xt.set=n.set||fe),Object.defineProperty(e,t,Xt)}function ga(e){return function(){var n=this._computedWatchers&&this._computedWatchers[e];if(n)return n.dirty&&n.evaluate(),Ke.target&&n.depend(),n.value}}function _a(e){return function(){return e.call(this,this)}}function ws(e,t){var n=e.$options.props;for(var r in t)e[r]=typeof t[r]!="function"?fe:Ze(t[r],e)}function xs(e,t){for(var n in t){var r=t[n];if(h(r))for(var i=0;i<r.length;i++)Ci(e,n,r[i]);else Ci(e,n,r)}}function Ci(e,t,n,r){return D(n)&&(r=n,n=n.handler),typeof n=="string"&&(n=e[n]),e.$watch(t,n,r)}function Ts(e){var t={};t.get=function(){return this._data};var n={};n.get=function(){return this._props},Object.defineProperty(e.prototype,"$data",t),Object.defineProperty(e.prototype,"$props",n),e.prototype.$set=ye,e.prototype.$delete=Un,e.prototype.$watch=function(r,i,a){var o=this;if(D(i))return Ci(o,r,i,a);a=a||{},a.user=!0;var c=new rr(o,r,i,a);if(a.immediate){var u='callback for immediate watcher "'.concat(c.expression,'"');Mt(),Dt(i,o,[c.value],o,u),Ft()}return function(){c.teardown()}}}var Ss=0;function Is(e){e.prototype._init=function(t){var n=this;n._uid=Ss++;var r,i;n._isVue=!0,n.__v_skip=!0,n._scope=new br(!0),n._scope.parent=void 0,n._scope._vm=!0,t&&t._isComponent?Os(n,t):n.$options=on(bi(n.constructor),t||{},n),n._renderProxy=n,n._self=n,jo(n),Po(n),mo(n),At(n,"beforeCreate",void 0,!1),Qo(n),gs(n),Jo(n),At(n,"created"),n.$options.el&&n.$mount(n.$options.el)}}function Os(e,t){var n=e.$options=Object.create(e.constructor.options),r=t._parentVnode;n.parent=t.parent,n._parentVnode=r;var i=r.componentOptions;n.propsData=i.propsData,n._parentListeners=i.listeners,n._renderChildren=i.children,n._componentTag=i.tag,t.render&&(n.render=t.render,n.staticRenderFns=t.staticRenderFns)}function bi(e){var t=e.options;if(e.super){var n=bi(e.super),r=e.superOptions;if(n!==r){e.superOptions=n;var i=Ls(e);i&&ae(e.extendOptions,i),t=e.options=on(n,e.extendOptions),t.name&&(t.components[t.name]=e)}}return t}function Ls(e){var t,n=e.options,r=e.sealedOptions;for(var i in n)n[i]!==r[i]&&(t||(t={}),t[i]=n[i]);return t}function Se(e){this._init(e)}Is(Se),Ts(Se),Uo(Se),zo(Se),go(Se);function Ds(e){e.use=function(t){var n=this._installedPlugins||(this._installedPlugins=[]);if(n.indexOf(t)>-1)return this;var r=rt(arguments,1);return r.unshift(this),b(t.install)?t.install.apply(t,r):b(t)&&t.apply(null,r),n.push(t),this}}function ks(e){e.mixin=function(t){return this.options=on(this.options,t),this}}function Rs(e){e.cid=0;var t=1;e.extend=function(n){n=n||{};var r=this,i=r.cid,a=n._Ctor||(n._Ctor={});if(a[i])return a[i];var o=Fr(n)||Fr(r.options),c=function(w){this._init(w)};return c.prototype=Object.create(r.prototype),c.prototype.constructor=c,c.cid=t++,c.options=on(r.options,n),c.super=r,c.options.props&&Ns(c),c.options.computed&&Bs(c),c.extend=r.extend,c.mixin=r.mixin,c.use=r.use,vn.forEach(function(u){c[u]=r[u]}),o&&(c.options.components[o]=c),c.superOptions=r.options,c.extendOptions=n,c.sealedOptions=ae({},c.options),a[i]=c,c}}function Ns(e){var t=e.options.props;for(var n in t)yi(e.prototype,"_props",n)}function Bs(e){var t=e.options.computed;for(var n in t)ma(e.prototype,n,t[n])}function Ps(e){vn.forEach(function(t){e[t]=function(n,r){return r?(t==="component"&&D(r)&&(r.name=r.name||n,r=this.options._base.extend(r)),t==="directive"&&b(r)&&(r={bind:r,update:r}),this.options[t+"s"][n]=r,r):this.options[t+"s"][n]}})}function Ea(e){return e&&(Fr(e.Ctor.options)||e.tag)}function zr(e,t){return h(e)?e.indexOf(t)>-1:typeof e=="string"?e.split(",").indexOf(t)>-1:x(e)?e.test(t):!1}function ya(e,t){var n=e.cache,r=e.keys,i=e._vnode,a=e.$vnode;for(var o in n){var c=n[o];if(c){var u=c.name;u&&!t(u)&&wi(n,o,r,i)}}a.componentOptions.children=void 0}function wi(e,t,n,r){var i=e[t];i&&(!r||i.tag!==r.tag)&&i.componentInstance.$destroy(),e[t]=null,G(n,t)}var Ca=[String,RegExp,Array],$s={name:"keep-alive",abstract:!0,props:{include:Ca,exclude:Ca,max:[String,Number]},methods:{cacheVNode:function(){var e=this,t=e.cache,n=e.keys,r=e.vnodeToCache,i=e.keyToCache;if(r){var a=r.tag,o=r.componentInstance,c=r.componentOptions;t[i]={name:Ea(c),tag:a,componentInstance:o},n.push(i),this.max&&n.length>parseInt(this.max)&&wi(t,n[0],n,this._vnode),this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var e in this.cache)wi(this.cache,e,this.keys)},mounted:function(){var e=this;this.cacheVNode(),this.$watch("include",function(t){ya(e,function(n){return zr(t,n)})}),this.$watch("exclude",function(t){ya(e,function(n){return!zr(t,n)})})},updated:function(){this.cacheVNode()},render:function(){var e=this.$slots.default,t=Zi(e),n=t&&t.componentOptions;if(n){var r=Ea(n),i=this,a=i.include,o=i.exclude;if(a&&(!r||!zr(a,r))||o&&r&&zr(o,r))return t;var c=this,u=c.cache,w=c.keys,L=t.key==null?n.Ctor.cid+(n.tag?"::".concat(n.tag):""):t.key;u[L]?(t.componentInstance=u[L].componentInstance,G(w,L),w.push(L)):(this.vnodeToCache=t,this.keyToCache=L),t.data.keepAlive=!0}return t||e&&e[0]}},Ms={KeepAlive:$s};function Fs(e){var t={};t.get=function(){return ke},Object.defineProperty(e,"config",t),e.util={warn:st,extend:ae,mergeOptions:on,defineReactive:dt},e.set=ye,e.delete=Un,e.nextTick=Pr,e.observable=function(n){return ut(n),n},e.options=Object.create(null),vn.forEach(function(n){e.options[n+"s"]=Object.create(null)}),e.options._base=e,ae(e.options.components,Ms),Ds(e),ks(e),Rs(e),Ps(e)}Fs(Se),Object.defineProperty(Se.prototype,"$isServer",{get:Ge}),Object.defineProperty(Se.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}}),Object.defineProperty(Se,"FunctionalRenderContext",{value:mi}),Se.version=Ro;var Us=E("style,class"),js=E("input,textarea,option,select,progress"),zs=function(e,t,n){return n==="value"&&js(e)&&t!=="button"||n==="selected"&&e==="option"||n==="checked"&&e==="input"||n==="muted"&&e==="video"},ba=E("contenteditable,draggable,spellcheck"),Hs=E("events,caret,typing,plaintext-only"),Gs=function(e,t){return Hr(t)||t==="false"?"false":e==="contenteditable"&&Hs(t)?t:"true"},Ws=E("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),xi="http://www.w3.org/1999/xlink",Ti=function(e){return e.charAt(5)===":"&&e.slice(0,5)==="xlink"},wa=function(e){return Ti(e)?e.slice(6,e.length):""},Hr=function(e){return e==null||e===!1};function Xs(e){for(var t=e.data,n=e,r=e;s(r.componentInstance);)r=r.componentInstance._vnode,r&&r.data&&(t=xa(r.data,t));for(;s(n=n.parent);)n&&n.data&&(t=xa(t,n.data));return Ys(t.staticClass,t.class)}function xa(e,t){return{staticClass:Si(e.staticClass,t.staticClass),class:s(e.class)?[e.class,t.class]:t.class}}function Ys(e,t){return s(e)||s(t)?Si(e,Ii(t)):""}function Si(e,t){return e?t?e+" "+t:e:t||""}function Ii(e){return Array.isArray(e)?Ks(e):f(e)?Zs(e):typeof e=="string"?e:""}function Ks(e){for(var t="",n,r=0,i=e.length;r<i;r++)s(n=Ii(e[r]))&&n!==""&&(t&&(t+=" "),t+=n);return t}function Zs(e){var t="";for(var n in e)e[n]&&(t&&(t+=" "),t+=n);return t}var qs={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},Js=E("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),Oi=E("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),Ta=function(e){return Js(e)||Oi(e)};function Qs(e){if(Oi(e))return"svg";if(e==="math")return"math"}var Gr=Object.create(null);function Vs(e){if(!ze)return!0;if(Ta(e))return!1;if(e=e.toLowerCase(),Gr[e]!=null)return Gr[e];var t=document.createElement(e);return e.indexOf("-")>-1?Gr[e]=t.constructor===window.HTMLUnknownElement||t.constructor===window.HTMLElement:Gr[e]=/HTMLUnknownElement/.test(t.toString())}var Li=E("text,number,password,search,email,tel,url");function ec(e){if(typeof e=="string"){var t=document.querySelector(e);return t||document.createElement("div")}else return e}function tc(e,t){var n=document.createElement(e);return e!=="select"||t.data&&t.data.attrs&&t.data.attrs.multiple!==void 0&&n.setAttribute("multiple","multiple"),n}function nc(e,t){return document.createElementNS(qs[e],t)}function rc(e){return document.createTextNode(e)}function ic(e){return document.createComment(e)}function ac(e,t,n){e.insertBefore(t,n)}function oc(e,t){e.removeChild(t)}function sc(e,t){e.appendChild(t)}function cc(e){return e.parentNode}function lc(e){return e.nextSibling}function fc(e){return e.tagName}function uc(e,t){e.textContent=t}function dc(e,t){e.setAttribute(t,"")}var pc=Object.freeze({__proto__:null,createElement:tc,createElementNS:nc,createTextNode:rc,createComment:ic,insertBefore:ac,removeChild:oc,appendChild:sc,parentNode:cc,nextSibling:lc,tagName:fc,setTextContent:uc,setStyleScope:dc}),hc={create:function(e,t){Ln(t)},update:function(e,t){e.data.ref!==t.data.ref&&(Ln(e,!0),Ln(t))},destroy:function(e){Ln(e,!0)}};function Ln(e,t){var n=e.data.ref;if(s(n)){var r=e.context,i=e.componentInstance||e.elm,a=t?null:i,o=t?void 0:i;if(b(n)){Dt(n,r,[a],r,"template ref function");return}var c=e.data.refInFor,u=typeof n=="string"||typeof n=="number",w=ge(n),L=r.$refs;if(u||w){if(c){var N=u?L[n]:n.value;t?h(N)&&G(N,i):h(N)?N.includes(i)||N.push(i):u?(L[n]=[i],Sa(r,n,L[n])):n.value=[i]}else if(u){if(t&&L[n]!==i)return;L[n]=o,Sa(r,n,a)}else if(w){if(t&&n.value!==i)return;n.value=a}}}}function Sa(e,t,n){var r=e._setupState;r&&$(r,t)&&(ge(r[t])?r[t].value=n:r[t]=n)}var Yt=new Ne("",{},[]),or=["create","activate","update","remove","destroy"];function sn(e,t){return e.key===t.key&&e.asyncFactory===t.asyncFactory&&(e.tag===t.tag&&e.isComment===t.isComment&&s(e.data)===s(t.data)&&Ac(e,t)||S(e.isAsyncPlaceholder)&&d(t.asyncFactory.error))}function Ac(e,t){if(e.tag!=="input")return!0;var n,r=s(n=e.data)&&s(n=n.attrs)&&n.type,i=s(n=t.data)&&s(n=n.attrs)&&n.type;return r===i||Li(r)&&Li(i)}function vc(e,t,n){var r,i,a={};for(r=t;r<=n;++r)i=e[r].key,s(i)&&(a[i]=r);return a}function mc(e){var t,n,r={},i=e.modules,a=e.nodeOps;for(t=0;t<or.length;++t)for(r[or[t]]=[],n=0;n<i.length;++n)s(i[n][or[t]])&&r[or[t]].push(i[n][or[t]]);function o(A){return new Ne(a.tagName(A).toLowerCase(),{},[],void 0,A)}function c(A,p){function T(){--T.listeners===0&&u(A)}return T.listeners=p,T}function u(A){var p=a.parentNode(A);s(p)&&a.removeChild(p,A)}function w(A,p){return!p&&!A.ns&&!(ke.ignoredElements.length&&ke.ignoredElements.some(function(T){return x(T)?T.test(A.tag):T===A.tag}))&&ke.isUnknownElement(A.tag)}var L=0;function N(A,p,T,M,K,ce,ne){if(s(A.elm)&&s(ce)&&(A=ce[ne]=Pn(A)),A.isRootInsert=!K,!X(A,p,T,M)){var re=A.data,he=A.children,de=A.tag;s(de)?(A.elm=A.ns?a.createElementNS(A.ns,de):a.createElement(de,A),ue(A),Ve(A,he,p),s(re)&&De(A,p),te(T,A.elm,M)):S(A.isComment)?(A.elm=a.createComment(A.text),te(T,A.elm,M)):(A.elm=a.createTextNode(A.text),te(T,A.elm,M))}}function X(A,p,T,M){var K=A.data;if(s(K)){var ce=s(A.componentInstance)&&K.keepAlive;if(s(K=K.hook)&&s(K=K.init)&&K(A,!1),s(A.componentInstance))return W(A,p),te(T,A.elm,M),S(ce)&&le(A,p,T,M),!0}}function W(A,p){s(A.data.pendingInsert)&&(p.push.apply(p,A.data.pendingInsert),A.data.pendingInsert=null),A.elm=A.componentInstance.$el,Pe(A)?(De(A,p),ue(A)):(Ln(A),p.push(A))}function le(A,p,T,M){for(var K,ce=A;ce.componentInstance;)if(ce=ce.componentInstance._vnode,s(K=ce.data)&&s(K=K.transition)){for(K=0;K<r.activate.length;++K)r.activate[K](Yt,ce);p.push(ce);break}te(T,A.elm,M)}function te(A,p,T){s(A)&&(s(T)?a.parentNode(T)===A&&a.insertBefore(A,p,T):a.appendChild(A,p))}function Ve(A,p,T){if(h(p))for(var M=0;M<p.length;++M)N(p[M],T,A.elm,null,!0,p,M);else v(A.text)&&a.appendChild(A.elm,a.createTextNode(String(A.text)))}function Pe(A){for(;A.componentInstance;)A=A.componentInstance._vnode;return s(A.tag)}function De(A,p){for(var T=0;T<r.create.length;++T)r.create[T](Yt,A);t=A.data.hook,s(t)&&(s(t.create)&&t.create(Yt,A),s(t.insert)&&p.push(A))}function ue(A){var p;if(s(p=A.fnScopeId))a.setStyleScope(A.elm,p);else for(var T=A;T;)s(p=T.context)&&s(p=p.$options._scopeId)&&a.setStyleScope(A.elm,p),T=T.parent;s(p=an)&&p!==A.context&&p!==A.fnContext&&s(p=p.$options._scopeId)&&a.setStyleScope(A.elm,p)}function et(A,p,T,M,K,ce){for(;M<=K;++M)N(T[M],ce,A,p,!1,T,M)}function se(A){var p,T,M=A.data;if(s(M))for(s(p=M.hook)&&s(p=p.destroy)&&p(A),p=0;p<r.destroy.length;++p)r.destroy[p](A);if(s(p=A.children))for(T=0;T<A.children.length;++T)se(A.children[T])}function tt(A,p,T){for(;p<=T;++p){var M=A[p];s(M)&&(s(M.tag)?(je(M),se(M)):u(M.elm))}}function je(A,p){if(s(p)||s(A.data)){var T,M=r.remove.length+1;for(s(p)?p.listeners+=M:p=c(A.elm,M),s(T=A.componentInstance)&&s(T=T._vnode)&&s(T.data)&&je(T,p),T=0;T<r.remove.length;++T)r.remove[T](A,p);s(T=A.data.hook)&&s(T=T.remove)?T(A,p):p()}else u(A.elm)}function bt(A,p,T,M,K){for(var ce=0,ne=0,re=p.length-1,he=p[0],de=p[re],pe=T.length-1,$e=T[0],ct=T[pe],ln,fn,un,Rn,Wi=!K;ce<=re&&ne<=pe;)d(he)?he=p[++ce]:d(de)?de=p[--re]:sn(he,$e)?(Nt(he,$e,M,T,ne),he=p[++ce],$e=T[++ne]):sn(de,ct)?(Nt(de,ct,M,T,pe),de=p[--re],ct=T[--pe]):sn(he,ct)?(Nt(he,ct,M,T,pe),Wi&&a.insertBefore(A,he.elm,a.nextSibling(de.elm)),he=p[++ce],ct=T[--pe]):sn(de,$e)?(Nt(de,$e,M,T,ne),Wi&&a.insertBefore(A,de.elm,he.elm),de=p[--re],$e=T[++ne]):(d(ln)&&(ln=vc(p,ce,re)),fn=s($e.key)?ln[$e.key]:qr($e,p,ce,re),d(fn)?N($e,M,A,he.elm,!1,T,ne):(un=p[fn],sn(un,$e)?(Nt(un,$e,M,T,ne),p[fn]=void 0,Wi&&a.insertBefore(A,un.elm,he.elm)):N($e,M,A,he.elm,!1,T,ne)),$e=T[++ne]);ce>re?(Rn=d(T[pe+1])?null:T[pe+1].elm,et(A,Rn,T,ne,pe,M)):ne>pe&&tt(p,ce,re)}function Hi(A){for(var p={},T=0;T<A.length;T++){var M=A[T],K=M.key;s(K)&&(p[K]?st("Duplicate keys detected: '".concat(K,"'. This may cause an update error."),M.context):p[K]=!0)}}function qr(A,p,T,M){for(var K=T;K<M;K++){var ce=p[K];if(s(ce)&&sn(A,ce))return K}}function Nt(A,p,T,M,K,ce){if(A!==p){s(p.elm)&&s(M)&&(p=M[K]=Pn(p));var ne=p.elm=A.elm;if(S(A.isAsyncPlaceholder)){s(p.asyncFactory.resolved)?kn(A.elm,p,T):p.isAsyncPlaceholder=!0;return}if(S(p.isStatic)&&S(A.isStatic)&&p.key===A.key&&(S(p.isCloned)||S(p.isOnce))){p.componentInstance=A.componentInstance;return}var re,he=p.data;s(he)&&s(re=he.hook)&&s(re=re.prepatch)&&re(A,p);var de=A.children,pe=p.children;if(s(he)&&Pe(p)){for(re=0;re<r.update.length;++re)r.update[re](A,p);s(re=he.hook)&&s(re=re.update)&&re(A,p)}d(p.text)?s(de)&&s(pe)?de!==pe&&bt(ne,de,pe,T,ce):s(pe)?(s(A.text)&&a.setTextContent(ne,""),et(ne,null,pe,0,pe.length-1,T)):s(de)?tt(de,0,de.length-1):s(A.text)&&a.setTextContent(ne,""):A.text!==p.text&&a.setTextContent(ne,p.text),s(he)&&s(re=he.hook)&&s(re=re.postpatch)&&re(A,p)}}function Kt(A,p,T){if(S(T)&&s(A.parent))A.parent.data.pendingInsert=p;else for(var M=0;M<p.length;++M)p[M].data.hook.insert(p[M])}var Gi=!1,Jr=E("attrs,class,staticClass,staticStyle,key");function kn(A,p,T,M){var K,ce=p.tag,ne=p.data,re=p.children;if(M=M||ne&&ne.pre,p.elm=A,S(p.isComment)&&s(p.asyncFactory))return p.isAsyncPlaceholder=!0,!0;if(s(ne)&&(s(K=ne.hook)&&s(K=K.init)&&K(p,!0),s(K=p.componentInstance)))return W(p,T),!0;if(s(ce)){if(s(re))if(!A.hasChildNodes())Ve(p,re,T);else if(s(K=ne)&&s(K=K.domProps)&&s(K=K.innerHTML)){if(K!==A.innerHTML)return!1}else{for(var he=!0,de=A.firstChild,pe=0;pe<re.length;pe++){if(!de||!kn(de,re[pe],T,M)){he=!1;break}de=de.nextSibling}if(!he||de)return!1}if(s(ne)){var $e=!1;for(var ct in ne)if(!Jr(ct)){$e=!0,De(p,T);break}!$e&&ne.class&&In(ne.class)}}else A.data!==p.text&&(A.data=p.text);return!0}function lr(A,p,T){return s(p.tag)?p.tag.indexOf("vue-component")===0||!w(p,T)&&p.tag.toLowerCase()===(A.tagName&&A.tagName.toLowerCase()):A.nodeType===(p.isComment?8:3)}return function(p,T,M,K){if(d(T)){s(p)&&se(p);return}var ce=!1,ne=[];if(d(p))ce=!0,N(T,ne);else{var re=s(p.nodeType);if(!re&&sn(p,T))Nt(p,T,ne,null,null,K);else{if(re){if(p.nodeType===1&&p.hasAttribute(fr)&&(p.removeAttribute(fr),M=!0),S(M)&&kn(p,T,ne))return Kt(T,ne,!0),p;p=o(p)}var he=p.elm,de=a.parentNode(he);if(N(T,ne,he._leaveCb?null:de,a.nextSibling(he)),s(T.parent))for(var pe=T.parent,$e=Pe(T);pe;){for(var ct=0;ct<r.destroy.length;++ct)r.destroy[ct](pe);if(pe.elm=T.elm,$e){for(var ln=0;ln<r.create.length;++ln)r.create[ln](Yt,pe);var fn=pe.data.hook.insert;if(fn.merged)for(var un=fn.fns.slice(1),Rn=0;Rn<un.length;Rn++)un[Rn]()}else Ln(pe);pe=pe.parent}s(de)?tt([p],0,0):s(p.tag)&&se(p)}}return Kt(T,ne,ce),T.elm}}var gc={create:Di,update:Di,destroy:function(t){Di(t,Yt)}};function Di(e,t){(e.data.directives||t.data.directives)&&_c(e,t)}function _c(e,t){var n=e===Yt,r=t===Yt,i=Ia(e.data.directives,e.context),a=Ia(t.data.directives,t.context),o=[],c=[],u,w,L;for(u in a)w=i[u],L=a[u],w?(L.oldValue=w.value,L.oldArg=w.arg,sr(L,"update",t,e),L.def&&L.def.componentUpdated&&c.push(L)):(sr(L,"bind",t,e),L.def&&L.def.inserted&&o.push(L));if(o.length){var N=function(){for(var X=0;X<o.length;X++)sr(o[X],"inserted",t,e)};n?He(t,"insert",N):N()}if(c.length&&He(t,"postpatch",function(){for(var X=0;X<c.length;X++)sr(c[X],"componentUpdated",t,e)}),!n)for(u in i)a[u]||sr(i[u],"unbind",e,e,r)}var Ec=Object.create(null);function Ia(e,t){var n=Object.create(null);if(!e)return n;var r,i;for(r=0;r<e.length;r++){if(i=e[r],i.modifiers||(i.modifiers=Ec),n[yc(i)]=i,t._setupState&&t._setupState.__sfc){var a=i.def||Ur(t,"_setupState","v-"+i.name);typeof a=="function"?i.def={bind:a,update:a}:i.def=a}i.def=i.def||Ur(t.$options,"directives",i.name,!0)}return n}function yc(e){return e.rawName||"".concat(e.name,".").concat(Object.keys(e.modifiers||{}).join("."))}function sr(e,t,n,r,i){var a=e.def&&e.def[t];if(a)try{a(n.elm,e,n,r,i)}catch(o){rn(o,n.context,"directive ".concat(e.name," ").concat(t," hook"))}}var Cc=[hc,gc];function Oa(e,t){var n=t.componentOptions;if(!(s(n)&&n.Ctor.options.inheritAttrs===!1)&&!(d(e.data.attrs)&&d(t.data.attrs))){var r,i,a,o=t.elm,c=e.data.attrs||{},u=t.data.attrs||{};(s(u.__ob__)||S(u._v_attr_proxy))&&(u=t.data.attrs=ae({},u));for(r in u)i=u[r],a=c[r],a!==i&&La(o,r,i,t.data.pre);(wt||Bn)&&u.value!==c.value&&La(o,"value",u.value);for(r in c)d(u[r])&&(Ti(r)?o.removeAttributeNS(xi,wa(r)):ba(r)||o.removeAttribute(r))}}function La(e,t,n,r){r||e.tagName.indexOf("-")>-1?Da(e,t,n):Ws(t)?Hr(n)?e.removeAttribute(t):(n=t==="allowfullscreen"&&e.tagName==="EMBED"?"true":t,e.setAttribute(t,n)):ba(t)?e.setAttribute(t,Gs(t,n)):Ti(t)?Hr(n)?e.removeAttributeNS(xi,wa(t)):e.setAttributeNS(xi,t,n):Da(e,t,n)}function Da(e,t,n){if(Hr(n))e.removeAttribute(t);else{if(wt&&!xt&&e.tagName==="TEXTAREA"&&t==="placeholder"&&n!==""&&!e.__ieph){var r=function(i){i.stopImmediatePropagation(),e.removeEventListener("input",r)};e.addEventListener("input",r),e.__ieph=!0}e.setAttribute(t,n)}}var bc={create:Oa,update:Oa};function ka(e,t){var n=t.elm,r=t.data,i=e.data;if(!(d(r.staticClass)&&d(r.class)&&(d(i)||d(i.staticClass)&&d(i.class)))){var a=Xs(t),o=n._transitionClasses;s(o)&&(a=Si(a,Ii(o))),a!==n._prevClass&&(n.setAttribute("class",a),n._prevClass=a)}}var wc={create:ka,update:ka},ki="__r",Ri="__c";function xc(e){if(s(e[ki])){var t=wt?"change":"input";e[t]=[].concat(e[ki],e[t]||[]),delete e[ki]}s(e[Ri])&&(e.change=[].concat(e[Ri],e.change||[]),delete e[Ri])}var cr;function Tc(e,t,n){var r=cr;return function i(){var a=t.apply(null,arguments);a!==null&&Ra(e,i,n,r)}}var Sc=si&&!(j&&Number(j[1])<=53);function Ic(e,t,n,r){if(Sc){var i=oa,a=t;t=a._wrapper=function(o){if(o.target===o.currentTarget||o.timeStamp>=i||o.timeStamp<=0||o.target.ownerDocument!==document)return a.apply(this,arguments)}}cr.addEventListener(e,t,Z?{capture:n,passive:r}:n)}function Ra(e,t,n,r){(r||cr).removeEventListener(e,t._wrapper||t,n)}function Ni(e,t){if(!(d(e.data.on)&&d(t.data.on))){var n=t.data.on||{},r=e.data.on||{};cr=t.elm||e.elm,xc(n),Qe(n,r,Ic,Ra,Tc,t.context),cr=void 0}}var Oc={create:Ni,update:Ni,destroy:function(e){return Ni(e,Yt)}},Wr;function Na(e,t){if(!(d(e.data.domProps)&&d(t.data.domProps))){var n,r,i=t.elm,a=e.data.domProps||{},o=t.data.domProps||{};(s(o.__ob__)||S(o._v_attr_proxy))&&(o=t.data.domProps=ae({},o));for(n in a)n in o||(i[n]="");for(n in o){if(r=o[n],n==="textContent"||n==="innerHTML"){if(t.children&&(t.children.length=0),r===a[n])continue;i.childNodes.length===1&&i.removeChild(i.childNodes[0])}if(n==="value"&&i.tagName!=="PROGRESS"){i._value=r;var c=d(r)?"":String(r);Lc(i,c)&&(i.value=c)}else if(n==="innerHTML"&&Oi(i.tagName)&&d(i.innerHTML)){Wr=Wr||document.createElement("div"),Wr.innerHTML="<svg>".concat(r,"</svg>");for(var u=Wr.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;u.firstChild;)i.appendChild(u.firstChild)}else if(r!==a[n])try{i[n]=r}catch{}}}}function Lc(e,t){return!e.composing&&(e.tagName==="OPTION"||Dc(e,t)||kc(e,t))}function Dc(e,t){var n=!0;try{n=document.activeElement!==e}catch{}return n&&e.value!==t}function kc(e,t){var n=e.value,r=e._vModifiers;if(s(r)){if(r.number)return J(n)!==J(t);if(r.trim)return n.trim()!==t.trim()}return n!==t}var Rc={create:Na,update:Na},Nc=B(function(e){var t={},n=/;(?![^(]*\))/g,r=/:(.+)/;return e.split(n).forEach(function(i){if(i){var a=i.split(r);a.length>1&&(t[a[0].trim()]=a[1].trim())}}),t});function Bi(e){var t=Ba(e.style);return e.staticStyle?ae(e.staticStyle,t):t}function Ba(e){return Array.isArray(e)?hn(e):typeof e=="string"?Nc(e):e}function Bc(e,t){var n={},r;if(t)for(var i=e;i.componentInstance;)i=i.componentInstance._vnode,i&&i.data&&(r=Bi(i.data))&&ae(n,r);(r=Bi(e.data))&&ae(n,r);for(var a=e;a=a.parent;)a.data&&(r=Bi(a.data))&&ae(n,r);return n}var Pc=/^--/,Pa=/\s*!important$/,$a=function(e,t,n){if(Pc.test(t))e.style.setProperty(t,n);else if(Pa.test(n))e.style.setProperty(Ye(t),n.replace(Pa,""),"important");else{var r=$c(t);if(Array.isArray(n))for(var i=0,a=n.length;i<a;i++)e.style[r]=n[i];else e.style[r]=n}},Ma=["Webkit","Moz","ms"],Xr,$c=B(function(e){if(Xr=Xr||document.createElement("div").style,e=U(e),e!=="filter"&&e in Xr)return e;for(var t=e.charAt(0).toUpperCase()+e.slice(1),n=0;n<Ma.length;n++){var r=Ma[n]+t;if(r in Xr)return r}});function Fa(e,t){var n=t.data,r=e.data;if(!(d(n.staticStyle)&&d(n.style)&&d(r.staticStyle)&&d(r.style))){var i,a,o=t.elm,c=r.staticStyle,u=r.normalizedStyle||r.style||{},w=c||u,L=Ba(t.data.style)||{};t.data.normalizedStyle=s(L.__ob__)?ae({},L):L;var N=Bc(t,!0);for(a in w)d(N[a])&&$a(o,a,"");for(a in N)i=N[a],$a(o,a,i??"")}}var Mc={create:Fa,update:Fa},Ua=/\s+/;function ja(e,t){if(!(!t||!(t=t.trim())))if(e.classList)t.indexOf(" ")>-1?t.split(Ua).forEach(function(r){return e.classList.add(r)}):e.classList.add(t);else{var n=" ".concat(e.getAttribute("class")||""," ");n.indexOf(" "+t+" ")<0&&e.setAttribute("class",(n+t).trim())}}function za(e,t){if(!(!t||!(t=t.trim())))if(e.classList)t.indexOf(" ")>-1?t.split(Ua).forEach(function(i){return e.classList.remove(i)}):e.classList.remove(t),e.classList.length||e.removeAttribute("class");else{for(var n=" ".concat(e.getAttribute("class")||""," "),r=" "+t+" ";n.indexOf(r)>=0;)n=n.replace(r," ");n=n.trim(),n?e.setAttribute("class",n):e.removeAttribute("class")}}function Ha(e){if(e){if(typeof e=="object"){var t={};return e.css!==!1&&ae(t,Ga(e.name||"v")),ae(t,e),t}else if(typeof e=="string")return Ga(e)}}var Ga=B(function(e){return{enterClass:"".concat(e,"-enter"),enterToClass:"".concat(e,"-enter-to"),enterActiveClass:"".concat(e,"-enter-active"),leaveClass:"".concat(e,"-leave"),leaveToClass:"".concat(e,"-leave-to"),leaveActiveClass:"".concat(e,"-leave-active")}}),Wa=ze&&!xt,Dn="transition",Pi="animation",Yr="transition",Kr="transitionend",$i="animation",Xa="animationend";Wa&&(window.ontransitionend===void 0&&window.onwebkittransitionend!==void 0&&(Yr="WebkitTransition",Kr="webkitTransitionEnd"),window.onanimationend===void 0&&window.onwebkitanimationend!==void 0&&($i="WebkitAnimation",Xa="webkitAnimationEnd"));var Ya=ze?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(e){return e()};function Ka(e){Ya(function(){Ya(e)})}function cn(e,t){var n=e._transitionClasses||(e._transitionClasses=[]);n.indexOf(t)<0&&(n.push(t),ja(e,t))}function Rt(e,t){e._transitionClasses&&G(e._transitionClasses,t),za(e,t)}function Za(e,t,n){var r=qa(e,t),i=r.type,a=r.timeout,o=r.propCount;if(!i)return n();var c=i===Dn?Kr:Xa,u=0,w=function(){e.removeEventListener(c,L),n()},L=function(N){N.target===e&&++u>=o&&w()};setTimeout(function(){u<o&&w()},a+1),e.addEventListener(c,L)}var Fc=/\b(transform|all)(,|$)/;function qa(e,t){var n=window.getComputedStyle(e),r=(n[Yr+"Delay"]||"").split(", "),i=(n[Yr+"Duration"]||"").split(", "),a=Ja(r,i),o=(n[$i+"Delay"]||"").split(", "),c=(n[$i+"Duration"]||"").split(", "),u=Ja(o,c),w,L=0,N=0;t===Dn?a>0&&(w=Dn,L=a,N=i.length):t===Pi?u>0&&(w=Pi,L=u,N=c.length):(L=Math.max(a,u),w=L>0?a>u?Dn:Pi:null,N=w?w===Dn?i.length:c.length:0);var X=w===Dn&&Fc.test(n[Yr+"Property"]);return{type:w,timeout:L,propCount:N,hasTransform:X}}function Ja(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max.apply(null,t.map(function(n,r){return Qa(n)+Qa(e[r])}))}function Qa(e){return Number(e.slice(0,-1).replace(",","."))*1e3}function Mi(e,t){var n=e.elm;s(n._leaveCb)&&(n._leaveCb.cancelled=!0,n._leaveCb());var r=Ha(e.data.transition);if(!d(r)&&!(s(n._enterCb)||n.nodeType!==1)){for(var i=r.css,a=r.type,o=r.enterClass,c=r.enterToClass,u=r.enterActiveClass,w=r.appearClass,L=r.appearToClass,N=r.appearActiveClass,X=r.beforeEnter,W=r.enter,le=r.afterEnter,te=r.enterCancelled,Ve=r.beforeAppear,Pe=r.appear,De=r.afterAppear,ue=r.appearCancelled,et=r.duration,se=an,tt=an.$vnode;tt&&tt.parent;)se=tt.context,tt=tt.parent;var je=!se._isMounted||!e.isRootInsert;if(!(je&&!Pe&&Pe!=="")){var bt=je&&w?w:o,Hi=je&&N?N:u,qr=je&&L?L:c,Nt=je&&Ve||X,Kt=je&&b(Pe)?Pe:W,Gi=je&&De||le,Jr=je&&ue||te,kn=J(f(et)?et.enter:et),lr=i!==!1&&!xt,A=Fi(Kt),p=n._enterCb=An(function(){lr&&(Rt(n,qr),Rt(n,Hi)),p.cancelled?(lr&&Rt(n,bt),Jr&&Jr(n)):Gi&&Gi(n),n._enterCb=null});e.data.show||He(e,"insert",function(){var T=n.parentNode,M=T&&T._pending&&T._pending[e.key];M&&M.tag===e.tag&&M.elm._leaveCb&&M.elm._leaveCb(),Kt&&Kt(n,p)}),Nt&&Nt(n),lr&&(cn(n,bt),cn(n,Hi),Ka(function(){Rt(n,bt),p.cancelled||(cn(n,qr),A||(eo(kn)?setTimeout(p,kn):Za(n,a,p)))})),e.data.show&&(t&&t(),Kt&&Kt(n,p)),!lr&&!A&&p()}}}function Va(e,t){var n=e.elm;s(n._enterCb)&&(n._enterCb.cancelled=!0,n._enterCb());var r=Ha(e.data.transition);if(d(r)||n.nodeType!==1)return t();if(s(n._leaveCb))return;var i=r.css,a=r.type,o=r.leaveClass,c=r.leaveToClass,u=r.leaveActiveClass,w=r.beforeLeave,L=r.leave,N=r.afterLeave,X=r.leaveCancelled,W=r.delayLeave,le=r.duration,te=i!==!1&&!xt,Ve=Fi(L),Pe=J(f(le)?le.leave:le),De=n._leaveCb=An(function(){n.parentNode&&n.parentNode._pending&&(n.parentNode._pending[e.key]=null),te&&(Rt(n,c),Rt(n,u)),De.cancelled?(te&&Rt(n,o),X&&X(n)):(t(),N&&N(n)),n._leaveCb=null});W?W(ue):ue();function ue(){De.cancelled||(!e.data.show&&n.parentNode&&((n.parentNode._pending||(n.parentNode._pending={}))[e.key]=e),w&&w(n),te&&(cn(n,o),cn(n,u),Ka(function(){Rt(n,o),De.cancelled||(cn(n,c),Ve||(eo(Pe)?setTimeout(De,Pe):Za(n,a,De)))})),L&&L(n,De),!te&&!Ve&&De())}}function Xl(e,t,n){typeof e!="number"?st("<transition> explicit ".concat(t," duration is not a valid number - ")+"got ".concat(JSON.stringify(e),"."),n.context):isNaN(e)&&st("<transition> explicit ".concat(t," duration is NaN - ")+"the duration expression might be incorrect.",n.context)}function eo(e){return typeof e=="number"&&!isNaN(e)}function Fi(e){if(d(e))return!1;var t=e.fns;return s(t)?Fi(Array.isArray(t)?t[0]:t):(e._length||e.length)>1}function to(e,t){t.data.show!==!0&&Mi(t)}var Uc=ze?{create:to,activate:to,remove:function(e,t){e.data.show!==!0?Va(e,t):t()}}:{},jc=[bc,wc,Oc,Rc,Mc,Uc],zc=jc.concat(Cc),Hc=mc({nodeOps:pc,modules:zc});xt&&document.addEventListener("selectionchange",function(){var e=document.activeElement;e&&e.vmodel&&Ui(e,"input")});var no={inserted:function(e,t,n,r){n.tag==="select"?(r.elm&&!r.elm._vOptions?He(n,"postpatch",function(){no.componentUpdated(e,t,n)}):ro(e,t,n.context),e._vOptions=[].map.call(e.options,Zr)):(n.tag==="textarea"||Li(e.type))&&(e._vModifiers=t.modifiers,t.modifiers.lazy||(e.addEventListener("compositionstart",Gc),e.addEventListener("compositionend",oo),e.addEventListener("change",oo),xt&&(e.vmodel=!0)))},componentUpdated:function(e,t,n){if(n.tag==="select"){ro(e,t,n.context);var r=e._vOptions,i=e._vOptions=[].map.call(e.options,Zr);if(i.some(function(o,c){return!lt(o,r[c])})){var a=e.multiple?t.value.some(function(o){return ao(o,i)}):t.value!==t.oldValue&&ao(t.value,i);a&&Ui(e,"change")}}}};function ro(e,t,n){io(e,t,n),(wt||Bn)&&setTimeout(function(){io(e,t,n)},0)}function io(e,t,n){var r=t.value,i=e.multiple;if(!(i&&!Array.isArray(r))){for(var a,o,c=0,u=e.options.length;c<u;c++)if(o=e.options[c],i)a=Zt(r,Zr(o))>-1,o.selected!==a&&(o.selected=a);else if(lt(Zr(o),r)){e.selectedIndex!==c&&(e.selectedIndex=c);return}i||(e.selectedIndex=-1)}}function ao(e,t){return t.every(function(n){return!lt(n,e)})}function Zr(e){return"_value"in e?e._value:e.value}function Gc(e){e.target.composing=!0}function oo(e){e.target.composing&&(e.target.composing=!1,Ui(e.target,"input"))}function Ui(e,t){var n=document.createEvent("HTMLEvents");n.initEvent(t,!0,!0),e.dispatchEvent(n)}function ji(e){return e.componentInstance&&(!e.data||!e.data.transition)?ji(e.componentInstance._vnode):e}var Wc={bind:function(e,t,n){var r=t.value;n=ji(n);var i=n.data&&n.data.transition,a=e.__vOriginalDisplay=e.style.display==="none"?"":e.style.display;r&&i?(n.data.show=!0,Mi(n,function(){e.style.display=a})):e.style.display=r?a:"none"},update:function(e,t,n){var r=t.value,i=t.oldValue;if(!r!=!i){n=ji(n);var a=n.data&&n.data.transition;a?(n.data.show=!0,r?Mi(n,function(){e.style.display=e.__vOriginalDisplay}):Va(n,function(){e.style.display="none"})):e.style.display=r?e.__vOriginalDisplay:"none"}},unbind:function(e,t,n,r,i){i||(e.style.display=e.__vOriginalDisplay)}},Xc={model:no,show:Wc},so={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function zi(e){var t=e&&e.componentOptions;return t&&t.Ctor.options.abstract?zi(Zi(t.children)):e}function co(e){var t={},n=e.$options;for(var r in n.propsData)t[r]=e[r];var i=n._parentListeners;for(var r in i)t[U(r)]=i[r];return t}function lo(e,t){if(/\d-keep-alive$/.test(t.tag))return e("keep-alive",{props:t.componentOptions.propsData})}function Yc(e){for(;e=e.parent;)if(e.data.transition)return!0}function Kc(e,t){return t.key===e.key&&t.tag===e.tag}var Zc=function(e){return e.tag||Wt(e)},qc=function(e){return e.name==="show"},Jc={name:"transition",props:so,abstract:!0,render:function(e){var t=this,n=this.$slots.default;if(n&&(n=n.filter(Zc),!!n.length)){var r=this.mode,i=n[0];if(Yc(this.$vnode))return i;var a=zi(i);if(!a)return i;if(this._leaving)return lo(e,i);var o="__transition-".concat(this._uid,"-");a.key=a.key==null?a.isComment?o+"comment":o+a.tag:v(a.key)?String(a.key).indexOf(o)===0?a.key:o+a.key:a.key;var c=(a.data||(a.data={})).transition=co(this),u=this._vnode,w=zi(u);if(a.data.directives&&a.data.directives.some(qc)&&(a.data.show=!0),w&&w.data&&!Kc(a,w)&&!Wt(w)&&!(w.componentInstance&&w.componentInstance._vnode.isComment)){var L=w.data.transition=ae({},c);if(r==="out-in")return this._leaving=!0,He(L,"afterLeave",function(){t._leaving=!1,t.$forceUpdate()}),lo(e,i);if(r==="in-out"){if(Wt(a))return u;var N,X=function(){N()};He(c,"afterEnter",X),He(c,"enterCancelled",X),He(L,"delayLeave",function(W){N=W})}}return i}}},fo=ae({tag:String,moveClass:String},so);delete fo.mode;var Qc={props:fo,beforeMount:function(){var e=this,t=this._update;this._update=function(n,r){var i=ra(e);e.__patch__(e._vnode,e.kept,!1,!0),e._vnode=e.kept,i(),t.call(e,n,r)}},render:function(e){for(var t=this.tag||this.$vnode.data.tag||"span",n=Object.create(null),r=this.prevChildren=this.children,i=this.$slots.default||[],a=this.children=[],o=co(this),c=0;c<i.length;c++){var u=i[c];if(u.tag){if(u.key!=null&&String(u.key).indexOf("__vlist")!==0)a.push(u),n[u.key]=u,(u.data||(u.data={})).transition=o;else if(0)var w,L}}if(r){for(var N=[],X=[],c=0;c<r.length;c++){var u=r[c];u.data.transition=o,u.data.pos=u.elm.getBoundingClientRect(),n[u.key]?N.push(u):X.push(u)}this.kept=e(t,null,N),this.removed=X}return e(t,null,a)},updated:function(){var e=this.prevChildren,t=this.moveClass||(this.name||"v")+"-move";!e.length||!this.hasMove(e[0].elm,t)||(e.forEach(Vc),e.forEach(el),e.forEach(tl),this._reflow=document.body.offsetHeight,e.forEach(function(n){if(n.data.moved){var r=n.elm,i=r.style;cn(r,t),i.transform=i.WebkitTransform=i.transitionDuration="",r.addEventListener(Kr,r._moveCb=function a(o){o&&o.target!==r||(!o||/transform$/.test(o.propertyName))&&(r.removeEventListener(Kr,a),r._moveCb=null,Rt(r,t))})}}))},methods:{hasMove:function(e,t){if(!Wa)return!1;if(this._hasMove)return this._hasMove;var n=e.cloneNode();e._transitionClasses&&e._transitionClasses.forEach(function(i){za(n,i)}),ja(n,t),n.style.display="none",this.$el.appendChild(n);var r=qa(n);return this.$el.removeChild(n),this._hasMove=r.hasTransform}}};function Vc(e){e.elm._moveCb&&e.elm._moveCb(),e.elm._enterCb&&e.elm._enterCb()}function el(e){e.data.newPos=e.elm.getBoundingClientRect()}function tl(e){var t=e.data.pos,n=e.data.newPos,r=t.left-n.left,i=t.top-n.top;if(r||i){e.data.moved=!0;var a=e.elm.style;a.transform=a.WebkitTransform="translate(".concat(r,"px,").concat(i,"px)"),a.transitionDuration="0s"}}var nl={Transition:Jc,TransitionGroup:Qc};Se.config.mustUseProp=zs,Se.config.isReservedTag=Ta,Se.config.isReservedAttr=Us,Se.config.getTagNamespace=Qs,Se.config.isUnknownElement=Vs,ae(Se.options.directives,Xc),ae(Se.options.components,nl),Se.prototype.__patch__=ze?Hc:fe,Se.prototype.$mount=function(e,t){return e=e&&ze?ec(e):void 0,Ho(this,e,t)},ze&&setTimeout(function(){ke.devtools&&Pt&&Pt.emit("init",Se)},0)}),98383:(O=>{"use strict";O.exports="data:image/svg+xml,%3csvg%20viewBox=%270%200%2016%2016%27%20height=%2716%27%20width=%2716%27%20xmlns=%27http://www.w3.org/2000/svg%27%20xml:space=%27preserve%27%20style=%27fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2%27%3e%3cpath%20d=%27M6.4%2019%205%2017.6l5.6-5.6L5%206.4%206.4%205l5.6%205.6L17.6%205%2019%206.4%2013.4%2012l5.6%205.6-1.4%201.4-5.6-5.6L6.4%2019Z%27%20style=%27fill-rule:nonzero%27%20transform=%27matrix%28.85714%200%200%20.85714%20-2.286%20-2.286%29%27/%3e%3c/svg%3e"}),39075:(O=>{"use strict";O.exports="data:image/svg+xml,%3csvg%20viewBox=%270%200%2016%2016%27%20height=%2716%27%20width=%2716%27%20xmlns=%27http://www.w3.org/2000/svg%27%20xml:space=%27preserve%27%20style=%27fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2%27%3e%3cpath%20d=%27M6.4%2019%205%2017.6l5.6-5.6L5%206.4%206.4%205l5.6%205.6L17.6%205%2019%206.4%2013.4%2012l5.6%205.6-1.4%201.4-5.6-5.6L6.4%2019Z%27%20style=%27fill:%23fff;fill-rule:nonzero%27%20transform=%27matrix%28.85714%200%200%20.85714%20-2.286%20-2.286%29%27/%3e%3c/svg%3e"}),23029:((O,C,g)=>{"use strict";g.d(C,{aV:()=>D,HW:()=>G,do:()=>I,zo:()=>y,L$:()=>J});var _=g(61338);const ie=class ie{constructor(B,Ce,U){nt(this,"scope");nt(this,"wrapped");this.scope=`${U?ie.GLOBAL_SCOPE_PERSISTENT:ie.GLOBAL_SCOPE_VOLATILE}_${btoa(B)}_`,this.wrapped=Ce}scopeKey(B){return`${this.scope}${B}`}setItem(B,Ce){this.wrapped.setItem(this.scopeKey(B),Ce)}getItem(B){return this.wrapped.getItem(this.scopeKey(B))}removeItem(B){this.wrapped.removeItem(this.scopeKey(B))}clear(){Object.keys(this.wrapped).filter(B=>B.startsWith(this.scope)).map(this.wrapped.removeItem.bind(this.wrapped))}};nt(ie,"GLOBAL_SCOPE_VOLATILE","nextcloud_vol"),nt(ie,"GLOBAL_SCOPE_PERSISTENT","nextcloud_per");let h=ie;class d{constructor(B){nt(this,"appId");nt(this,"persisted",!1);nt(this,"clearedOnLogout",!1);this.appId=B}persist(B=!0){return this.persisted=B,this}clearOnLogout(B=!0){return this.clearedOnLogout=B,this}build(){return new h(this.appId,this.persisted?window.localStorage:window.sessionStorage,!this.clearedOnLogout)}}function s($){return new d($)}function S($,B){Object.keys($).filter(Ce=>B?B(Ce):!0).map($.removeItem.bind($))}function R(){[window.sessionStorage,window.localStorage].map(B=>S(B))}function v(){[window.sessionStorage,window.localStorage].map(B=>S(B,Ce=>!Ce.startsWith(ScopedStorage.GLOBAL_SCOPE_PERSISTENT)))}let b;const f=[];function I(){return b===void 0&&(b=document.head.dataset.requesttoken??null),b}function y($){f.push($)}(0,_.B1)("csrf-token-update",$=>{b=$.token,f.forEach(B=>{try{B(b)}catch(Ce){console.error("Error updating CSRF token observer",Ce)}})});function D(){const $=document?.querySelector('meta[name="csp-nonce"]');if(!$){const B=I();return B?btoa(B):void 0}return $.nonce}/*!
 * SPDX-FileCopyrightText: 2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */const x=s("public").persist().build();class m{constructor(){nt(this,"_displayName");nt(this,"uid");nt(this,"isAdmin");x.getItem("guestUid")||x.setItem("guestUid",E()),this._displayName=x.getItem("guestNickname")||"",this.uid=x.getItem("guestUid")||E(),this.isAdmin=!1,(0,_.B1)("user:info:changed",B=>{this._displayName=B.displayName,x.setItem("guestNickname",B.displayName||"")})}get displayName(){return this._displayName}set displayName(B){this._displayName=B,x.setItem("guestNickname",B),(0,_.Ic)("user:info:changed",this)}}let z;function Y(){return z||(z=new m),z}function ee(){return Y()?.displayName||null}function J($){if(!$||$.trim().length===0)throw new Error("Nickname cannot be empty");Y().displayName=$}function E(){return globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,$=>{const B=Math.random()*16|0;return($==="x"?B:B&3|8).toString(16)})}let q;function oe($,B){return $?$.getAttribute(B):null}function G(){if(q!==void 0)return q;const $=document?.getElementsByTagName("head")[0];if(!$)return null;const B=oe($,"data-user");return B===null?(q=null,q):(q={uid:B,displayName:oe($,"data-user-displayname"),isAdmin:!!window._oc_isadmin},q)}}),61338:((O,C,g)=>{"use strict";g.d(C,{B1:()=>v,Ic:()=>f,al:()=>b});var _=g(38064),h=g(38711);/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */class d{constructor(y){nt(this,"bus");typeof y.getVersion!="function"||!h(y.getVersion())?console.warn("Proxying an event bus with an unknown or invalid version"):_(y.getVersion())!==_(this.getVersion())&&console.warn("Proxying an event bus of version "+y.getVersion()+" with "+this.getVersion()),this.bus=y}getVersion(){return"3.3.3"}subscribe(y,D){this.bus.subscribe(y,D)}unsubscribe(y,D){this.bus.unsubscribe(y,D)}emit(y,...D){this.bus.emit(y,...D)}}/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */class s{constructor(){nt(this,"handlers",new Map)}getVersion(){return"3.3.3"}subscribe(y,D){this.handlers.set(y,(this.handlers.get(y)||[]).concat(D))}unsubscribe(y,D){this.handlers.set(y,(this.handlers.get(y)||[]).filter(x=>x!==D))}emit(y,...D){(this.handlers.get(y)||[]).forEach(m=>{try{m(D[0])}catch(z){console.error("could not invoke event listener",z)}})}}/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */let S=null;function R(){return S!==null?S:typeof window>"u"?new Proxy({},{get:()=>()=>console.error("Window not available, EventBus can not be established!")}):(window.OC?._eventBus&&typeof window._nc_event_bus>"u"&&(console.warn("found old event bus instance at OC._eventBus. Update your version!"),window._nc_event_bus=window.OC._eventBus),typeof window?._nc_event_bus<"u"?S=new d(window._nc_event_bus):S=window._nc_event_bus=new s,S)}function v(I,y){R().subscribe(I,y)}function b(I,y){R().unsubscribe(I,y)}function f(I,...y){R().emit(I,...y)}}),93839:((O,C,g)=>{"use strict";g.d(C,{a:()=>R,b:()=>d,d:()=>m,e:()=>J,g:()=>s,t:()=>x});var _=g(99418),h=g(70580);/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function d(){return globalThis._nc_l10n_locale}function s(){return d().replaceAll(/_/g,"-")}function S(E){globalThis._nc_l10n_locale=E,typeof document<"u"&&(document.documentElement.dataset.locale=E)}function R(){return globalThis._nc_l10n_language}function v(E){globalThis._nc_l10n_language=E,typeof document<"u"&&(document.documentElement.lang=E)}function b(E){const q=E||R();return["ae","ar","arc","arz","bcc","bqi","ckb","dv","fa","glk","ha","he","khw","ks","ku","mzn","nqo","pnb","ps","sd","ug","ur","ur-PK","uz-AF","yi"].includes(q)}globalThis._nc_l10n_locale??(globalThis._nc_l10n_locale=typeof document<"u"&&document.documentElement.dataset.locale||Intl.DateTimeFormat().resolvedOptions().locale.replaceAll(/-/g,"_")),globalThis._nc_l10n_language??(globalThis._nc_l10n_language=typeof document<"u"&&document.documentElement.lang||(globalThis.navigator?.language??"en"));/*!
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function f(E){return E in globalThis._oc_l10n_registry_translations&&E in globalThis._oc_l10n_registry_plural_functions}function I(E,q,oe){if(E==="__proto__"||E==="constructor"||E==="prototype")throw new Error("Invalid appId");globalThis._oc_l10n_registry_translations[E]={...globalThis._oc_l10n_registry_translations[E]||{},...q},globalThis._oc_l10n_registry_plural_functions[E]=oe}function y(E){delete globalThis._oc_l10n_registry_translations[E],delete globalThis._oc_l10n_registry_plural_functions[E]}function D(E){return{translations:globalThis._oc_l10n_registry_translations[E]??{},pluralFunction:globalThis._oc_l10n_registry_plural_functions[E]??(q=>q)}}globalThis._oc_l10n_registry_translations??(globalThis._oc_l10n_registry_translations={}),globalThis._oc_l10n_registry_plural_functions??(globalThis._oc_l10n_registry_plural_functions={});/*!
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function x(E,q,oe,G,ie){const $=typeof oe=="object"?oe:void 0,B=typeof G=="number"?G:typeof oe=="number"?oe:void 0,Ce={escape:!0,sanitize:!0,...typeof ie=="object"?ie:typeof G=="object"?G:{}},U=rt=>rt,Xe=(Ce.sanitize?_.A.sanitize:U)||U,Me=Ce.escape?h:U,Ye=rt=>typeof rt=="string"||typeof rt=="number",dn=(rt,ae,hn)=>rt.replace(/%n/g,""+hn).replace(/{([^{}]*)}/g,(fe,mt)=>{if(ae===void 0||!(mt in ae))return Me(fe);const qe=ae[mt];return Ye(qe)?Me(`${qe}`):typeof qe=="object"&&Ye(qe.value)?(qe.escape!==!1?h:U)(`${qe.value}`):Me(fe)});let Ze=(ie?.bundle??D(E)).translations[q]||q;return Ze=Array.isArray(Ze)?Ze[0]:Ze,Xe(typeof $=="object"||B!==void 0?dn(Ze,$,B):Ze)}function m(E,q,oe,G,ie,$){const B="_"+q+"_::_"+oe+"_",Ce=$?.bundle??D(E),U=Ce.translations[B];if(typeof U<"u"){const Xe=U;if(Array.isArray(Xe)){const Me=Ce.pluralFunction(G);return x(E,Xe[Me],ie,G,$)}}return G===1?x(E,q,ie,G,$):x(E,oe,ie,G,$)}async function z(E,q){if(f(E)||R()==="en"){const G=D(E);return q?.(G),G}let oe;try{const G=generateFilePath(E,"l10n",R()+".json");oe=await fetch(G)}catch(G){throw new Error("Network error",{cause:G})}if(oe.ok){try{const G=await oe.json();if(typeof G.translations=="object")return Y(E,G.translations),q?.(G),G}catch{}throw new Error("Invalid content of translation bundle")}else throw new Error(oe.statusText)}function Y(E,q){I(E,q,J)}function ee(E){return y(E)}function J(E,q=R()){switch(q==="pt-BR"&&(q="xbr"),q.length>3&&(q=q.substring(0,q.lastIndexOf("-"))),q){case"az":case"bo":case"dz":case"id":case"ja":case"jv":case"ka":case"km":case"kn":case"ko":case"ms":case"th":case"tr":case"vi":case"zh":return 0;case"af":case"bn":case"bg":case"ca":case"da":case"de":case"el":case"en":case"eo":case"es":case"et":case"eu":case"fa":case"fi":case"fo":case"fur":case"fy":case"gl":case"gu":case"ha":case"he":case"hu":case"is":case"it":case"ku":case"lb":case"ml":case"mn":case"mr":case"nah":case"nb":case"ne":case"nl":case"nn":case"no":case"oc":case"om":case"or":case"pa":case"pap":case"ps":case"pt":case"so":case"sq":case"sv":case"sw":case"ta":case"te":case"tk":case"ur":case"zu":return E===1?0:1;case"am":case"bh":case"fil":case"fr":case"gun":case"hi":case"hy":case"ln":case"mg":case"nso":case"xbr":case"ti":case"wa":return E===0||E===1?0:1;case"be":case"bs":case"hr":case"ru":case"sh":case"sr":case"uk":return E%10===1&&E%100!==11?0:E%10>=2&&E%10<=4&&(E%100<10||E%100>=20)?1:2;case"cs":case"sk":return E===1?0:E>=2&&E<=4?1:2;case"ga":return E===1?0:E===2?1:2;case"lt":return E%10===1&&E%100!==11?0:E%10>=2&&(E%100<10||E%100>=20)?1:2;case"sl":return E%100===1?0:E%100===2?1:E%100===3||E%100===4?2:3;case"mk":return E%10===1?0:1;case"mt":return E===1?0:E===0||E%100>1&&E%100<11?1:E%100>10&&E%100<20?2:3;case"lv":return E===0?0:E%10===1&&E%100!==11?1:2;case"pl":return E===1?0:E%10>=2&&E%10<=4&&(E%100<12||E%100>14)?1:2;case"cy":return E===1?0:E===2?1:E===8||E===11?2:3;case"ro":return E===1?0:E===0||E%100>0&&E%100<20?1:2;case"ar":return E===0?0:E===1?1:E===2?2:E%100>=3&&E%100<=10?3:E%100>=11&&E%100<=99?4:5;default:return 0}}}),53334:((O,C,g)=>{"use strict";g.d(C,{$X:()=>s,JK:()=>_.b,JN:()=>h,Pe:()=>S,Z0:()=>_.a,fL:()=>R,fw:()=>b,hY:()=>d,lG:()=>v,lO:()=>_.g,n:()=>_.d,t:()=>_.t});var _=g(93839);/*!
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function h(){if(typeof globalThis.firstDay<"u")return globalThis.firstDay;const f=new Intl.Locale((0,_.g)()),I=f.getWeekInfo?.()??f.weekInfo;return I?I.firstDay%7:1}function d(){if(typeof globalThis.dayNames<"u")return globalThis.dayNames;const f=(0,_.g)();return[new Date(1970,0,4).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,5).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,6).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,7).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,8).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,9).toLocaleDateString(f,{weekday:"long"}),new Date(1970,0,10).toLocaleDateString(f,{weekday:"long"})]}function s(){if(typeof globalThis.dayNamesShort<"u")return globalThis.dayNamesShort;const f=(0,_.g)();return[new Date(1970,0,4).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,5).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,6).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,7).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,8).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,9).toLocaleDateString(f,{weekday:"short"}),new Date(1970,0,10).toLocaleDateString(f,{weekday:"short"})]}function S(){if(typeof globalThis.dayNamesMin<"u")return globalThis.dayNamesMin;const f=(0,_.g)();return[new Date(1970,0,4).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,5).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,6).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,7).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,8).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,9).toLocaleDateString(f,{weekday:"narrow"}),new Date(1970,0,10).toLocaleDateString(f,{weekday:"narrow"})]}function R(){if(typeof globalThis.monthNames<"u")return globalThis.monthNames;const f=(0,_.g)();return[new Date(1970,0).toLocaleDateString(f,{month:"long"}),new Date(1970,1).toLocaleDateString(f,{month:"long"}),new Date(1970,2).toLocaleDateString(f,{month:"long"}),new Date(1970,3).toLocaleDateString(f,{month:"long"}),new Date(1970,4).toLocaleDateString(f,{month:"long"}),new Date(1970,5).toLocaleDateString(f,{month:"long"}),new Date(1970,6).toLocaleDateString(f,{month:"long"}),new Date(1970,7).toLocaleDateString(f,{month:"long"}),new Date(1970,8).toLocaleDateString(f,{month:"long"}),new Date(1970,9).toLocaleDateString(f,{month:"long"}),new Date(1970,10).toLocaleDateString(f,{month:"long"}),new Date(1970,11).toLocaleDateString(f,{month:"long"})]}function v(){if(typeof globalThis.monthNamesShort<"u")return globalThis.monthNamesShort;const f=(0,_.g)();return[new Date(1970,0).toLocaleDateString(f,{month:"short"}),new Date(1970,1).toLocaleDateString(f,{month:"short"}),new Date(1970,2).toLocaleDateString(f,{month:"short"}),new Date(1970,3).toLocaleDateString(f,{month:"short"}),new Date(1970,4).toLocaleDateString(f,{month:"short"}),new Date(1970,5).toLocaleDateString(f,{month:"short"}),new Date(1970,6).toLocaleDateString(f,{month:"short"}),new Date(1970,7).toLocaleDateString(f,{month:"short"}),new Date(1970,8).toLocaleDateString(f,{month:"short"}),new Date(1970,9).toLocaleDateString(f,{month:"short"}),new Date(1970,10).toLocaleDateString(f,{month:"short"}),new Date(1970,11).toLocaleDateString(f,{month:"short"})]}/*!
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function b(f=Date.now(),I={}){const y={ignoreSeconds:!1,language:(0,_.a)(),relativeTime:"long",...I},D=new Date(f),x=new Intl.RelativeTimeFormat([y.language,(0,_.a)()],{numeric:"auto",style:y.relativeTime}),z=(D.getTime()-Date.now())/1e3;if(Math.abs(z)<59.5)return y.ignoreSeconds||x.format(Math.round(z),"second");const Y=z/60;if(Math.abs(Y)<=59)return x.format(Math.round(Y),"minute");const ee=Y/60;if(Math.abs(ee)<23.5)return x.format(Math.round(ee),"hour");const J=ee/24;if(Math.abs(J)<6.5)return x.format(Math.round(J),"day");if(Math.abs(J)<27.5){const G=J/7;return x.format(Math.round(G),"week")}const E=J/30,q=Math.abs(E)<11?{month:y.relativeTime,day:"numeric"}:{year:y.relativeTime==="narrow"?"2-digit":"numeric",month:y.relativeTime};return new Intl.DateTimeFormat([y.language,(0,_.a)()],q).format(D)}}),63814:((O,C,g)=>{"use strict";g.d(C,{$_:()=>f,Jv:()=>R,KT:()=>s,aU:()=>I,d0:()=>v,dC:()=>d,fg:()=>b});function _(x,m){return b(x,"",m)}const h=x=>"/remote.php/"+x,d=(x,m)=>(m?.baseURL??f())+h(x),s=(x,m,z)=>{const ee=Object.assign({ocsVersion:2},z||{}).ocsVersion===1?1:2;return(z?.baseURL??f())+"/ocs/v"+ee+".php"+S(x,m,z)},S=(x,m,z)=>{const Y=Object.assign({escape:!0},z||{}),ee=function(J,E){return E=E||{},J.replace(/{([^{}]*)}/g,function(q,oe){const G=E[oe];return Y.escape?encodeURIComponent(typeof G=="string"||typeof G=="number"?G.toString():q):typeof G=="string"||typeof G=="number"?G.toString():q})};return x.charAt(0)!=="/"&&(x="/"+x),ee(x,m||{})},R=(x,m,z)=>{const Y=Object.assign({noRewrite:!1},z||{}),ee=z?.baseURL??I();return window?.OC?.config?.modRewriteWorking===!0&&!Y.noRewrite?ee+S(x,m,z):ee+"/index.php"+S(x,m,z)},v=(x,m)=>m.includes(".")?b(x,"img",m):b(x,"img",`${m}.svg`),b=(x,m,z)=>{const Y=window?.OC?.coreApps?.includes(x)??!1,ee=z.slice(-3)==="php";let J=I();return ee&&!Y?(J+=`/index.php/apps/${x}`,m&&(J+=`/${encodeURI(m)}`),z!=="index.php"&&(J+=`/${z}`)):!ee&&!Y?(J=y(x),m&&(J+=`/${m}/`),J.at(-1)!=="/"&&(J+="/"),J+=z):((x==="settings"||x==="core"||x==="search")&&m==="ajax"&&(J+="/index.php"),x&&(J+=`/${x}`),m&&(J+=`/${m}`),J+=`/${z}`),J},f=()=>window.location.protocol+"//"+window.location.host+I();function I(){let x=window._oc_webroot;if(typeof x>"u"){x=location.pathname;const m=x.indexOf("/index.php/");if(m!==-1)x=x.slice(0,m);else{const z=x.indexOf("/",1);x=x.slice(0,z>0?z:void 0)}}return x}function y(x){return(window._oc_appswebroots??{})[x]??""}/*!
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */function D(x,m){const z=(m?.size||64)<=64?64:512,Y=m?.isGuestUser?"/guest":"",ee=m?.isDarkTheme?"/dark":"";return R(`/avatar${Y}/{user}/{size}${ee}`,{user:x,size:z})}}),99418:((O,C,g)=>{"use strict";g.d(C,{A:()=>Bn});/*! @license DOMPurify 3.3.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.1/LICENSE */const{entries:_,setPrototypeOf:h,isFrozen:d,getPrototypeOf:s,getOwnPropertyDescriptor:S}=Object;let{freeze:R,seal:v,create:b}=Object,{apply:f,construct:I}=typeof Reflect<"u"&&Reflect;R||(R=function(j){return j}),v||(v=function(j){return j}),f||(f=function(j,V){for(var Z=arguments.length,Ae=new Array(Z>2?Z-2:0),Re=2;Re<Z;Re++)Ae[Re-2]=arguments[Re];return j.apply(V,Ae)}),I||(I=function(j){for(var V=arguments.length,Z=new Array(V>1?V-1:0),Ae=1;Ae<V;Ae++)Z[Ae-1]=arguments[Ae];return new j(...Z)});const y=B(Array.prototype.forEach),D=B(Array.prototype.lastIndexOf),x=B(Array.prototype.pop),m=B(Array.prototype.push),z=B(Array.prototype.splice),Y=B(String.prototype.toLowerCase),ee=B(String.prototype.toString),J=B(String.prototype.match),E=B(String.prototype.replace),q=B(String.prototype.indexOf),oe=B(String.prototype.trim),G=B(Object.prototype.hasOwnProperty),ie=B(RegExp.prototype.test),$=Ce(TypeError);function B(Q){return function(j){j instanceof RegExp&&(j.lastIndex=0);for(var V=arguments.length,Z=new Array(V>1?V-1:0),Ae=1;Ae<V;Ae++)Z[Ae-1]=arguments[Ae];return f(Q,j,Z)}}function Ce(Q){return function(){for(var j=arguments.length,V=new Array(j),Z=0;Z<j;Z++)V[Z]=arguments[Z];return I(Q,V)}}function U(Q,j){let V=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Y;h&&h(Q,null);let Z=j.length;for(;Z--;){let Ae=j[Z];if(typeof Ae=="string"){const Re=V(Ae);Re!==Ae&&(d(j)||(j[Z]=Re),Ae=Re)}Q[Ae]=!0}return Q}function Xe(Q){for(let j=0;j<Q.length;j++)G(Q,j)||(Q[j]=null);return Q}function Me(Q){const j=b(null);for(const[V,Z]of _(Q))G(Q,V)&&(Array.isArray(Z)?j[V]=Xe(Z):Z&&typeof Z=="object"&&Z.constructor===Object?j[V]=Me(Z):j[V]=Z);return j}function Ye(Q,j){for(;Q!==null;){const Z=S(Q,j);if(Z){if(Z.get)return B(Z.get);if(typeof Z.value=="function")return B(Z.value)}Q=s(Q)}function V(){return null}return V}const dn=R(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),pn=R(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Ze=R(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),rt=R(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),ae=R(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),hn=R(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),fe=R(["#text"]),mt=R(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns","slot"]),qe=R(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),lt=R(["accent","accentunder","align","bevelled","close","columnsalign","columnlines","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lspace","lquote","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Zt=R(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),An=v(/\{\{[\w\W]*|[\w\W]*\}\}/gm),Nn=v(/<%[\w\W]*|[\w\W]*%>/gm),fr=v(/\$\{[\w\W]*/gm),vn=v(/^data-[\-\w.\u00B7-\uFFFF]+$/),ur=v(/^aria-[\-\w]+$/),ke=v(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),dr=v(/^(?:\w+script|data):/i),pr=v(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),_e=v(/^html$/i),Qr=v(/^[a-z][.\w]*(-[.\w]+)+$/i);var hr=Object.freeze({__proto__:null,ARIA_ATTR:ur,ATTR_WHITESPACE:pr,CUSTOM_ELEMENT:Qr,DATA_ATTR:vn,DOCTYPE_NAME:_e,ERB_EXPR:Nn,IS_ALLOWED_URI:ke,IS_SCRIPT_OR_DATA:dr,MUSTACHE_EXPR:An,TMPLIT_EXPR:fr});const qt={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,progressingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},ze=function(){return typeof window>"u"?null:window},Fe=function(j,V){if(typeof j!="object"||typeof j.createPolicy!="function")return null;let Z=null;const Ae="data-tt-policy-suffix";V&&V.hasAttribute(Ae)&&(Z=V.getAttribute(Ae));const Re="dompurify"+(Z?"#"+Z:"");try{return j.createPolicy(Re,{createHTML(Ge){return Ge},createScriptURL(Ge){return Ge}})}catch{return console.warn("TrustedTypes policy "+Re+" could not be created."),null}},wt=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}};function xt(){let Q=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ze();const j=H=>xt(H);if(j.version="3.3.1",j.removed=[],!Q||!Q.document||Q.document.nodeType!==qt.document||!Q.Element)return j.isSupported=!1,j;let{document:V}=Q;const Z=V,Ae=Z.currentScript,{DocumentFragment:Re,HTMLTemplateElement:Ge,Node:Pt,Element:Tt,NodeFilter:ft,NamedNodeMap:Jt=Q.NamedNodeMap||Q.MozNamedAttrMap,HTMLFormElement:me,DOMParser:Vr,trustedTypes:Je}=Q,Ne=Tt.prototype,St=Ye(Ne,"cloneNode"),$t=Ye(Ne,"remove"),Pn=Ye(Ne,"nextSibling"),Ar=Ye(Ne,"childNodes"),mn=Ye(Ne,"parentNode");if(typeof Ge=="function"){const H=V.createElement("template");H.content&&H.content.ownerDocument&&(V=H.content.ownerDocument)}let Ie,Qt="";const{implementation:Ke,createNodeIterator:gn,createDocumentFragment:Mt,getElementsByTagName:Ft}=V,{importNode:vr}=Z;let Oe=wt();j.isSupported=typeof _=="function"&&typeof mn=="function"&&Ke&&Ke.createHTMLDocument!==void 0;const{MUSTACHE_EXPR:$n,ERB_EXPR:_n,TMPLIT_EXPR:En,DATA_ATTR:Mn,ARIA_ATTR:gt,IS_SCRIPT_OR_DATA:ei,ATTR_WHITESPACE:Fn,CUSTOM_ELEMENT:ut}=hr;let{IS_ALLOWED_URI:dt}=hr,ye=null;const Un=U({},[...dn,...pn,...Ze,...ae,...fe]);let Le=null;const mr=U({},[...mt,...qe,...lt,...Zt]);let Ee=Object.seal(b(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),Ut=null,pt=null;const _t=Object.seal(b(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let Et=!0,gr=!0,jn=!1,_r=!0,Vt=!1,yt=!0,ge=!1,zn=!1,Hn=!1,It=!1,Gn=!1,yn=!1,ti=!0,en=!1;const ni="user-content-";let Wn=!0,jt=!1,zt={},it=null;const Cn=U({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","style","svg","template","thead","title","video","xmp"]);let Xn=null;const Er=U({},["audio","video","img","source","image","track"]);let yr=null;const Cr=U({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Ot="http://www.w3.org/1998/Math/MathML",tn="http://www.w3.org/2000/svg",at="http://www.w3.org/1999/xhtml";let Ht=at,Yn=!1,Kn=null;const Xi=U({},[Ot,tn,at],ee);let nn=U({},["mi","mo","mn","ms","mtext"]),bn=U({},["annotation-xml"]);const wn=U({},["title","style","font","a","script"]);let be=null;const br=["application/xhtml+xml","text/html"],ri="text/html";let xe=null,Lt=null;const ii=V.createElement("form"),wr=function(l){return l instanceof RegExp||l instanceof Function},xn=function(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(!(Lt&&Lt===l)){if((!l||typeof l!="object")&&(l={}),l=Me(l),be=br.indexOf(l.PARSER_MEDIA_TYPE)===-1?ri:l.PARSER_MEDIA_TYPE,xe=be==="application/xhtml+xml"?ee:Y,ye=G(l,"ALLOWED_TAGS")?U({},l.ALLOWED_TAGS,xe):Un,Le=G(l,"ALLOWED_ATTR")?U({},l.ALLOWED_ATTR,xe):mr,Kn=G(l,"ALLOWED_NAMESPACES")?U({},l.ALLOWED_NAMESPACES,ee):Xi,yr=G(l,"ADD_URI_SAFE_ATTR")?U(Me(Cr),l.ADD_URI_SAFE_ATTR,xe):Cr,Xn=G(l,"ADD_DATA_URI_TAGS")?U(Me(Er),l.ADD_DATA_URI_TAGS,xe):Er,it=G(l,"FORBID_CONTENTS")?U({},l.FORBID_CONTENTS,xe):Cn,Ut=G(l,"FORBID_TAGS")?U({},l.FORBID_TAGS,xe):Me({}),pt=G(l,"FORBID_ATTR")?U({},l.FORBID_ATTR,xe):Me({}),zt=G(l,"USE_PROFILES")?l.USE_PROFILES:!1,Et=l.ALLOW_ARIA_ATTR!==!1,gr=l.ALLOW_DATA_ATTR!==!1,jn=l.ALLOW_UNKNOWN_PROTOCOLS||!1,_r=l.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Vt=l.SAFE_FOR_TEMPLATES||!1,yt=l.SAFE_FOR_XML!==!1,ge=l.WHOLE_DOCUMENT||!1,It=l.RETURN_DOM||!1,Gn=l.RETURN_DOM_FRAGMENT||!1,yn=l.RETURN_TRUSTED_TYPE||!1,Hn=l.FORCE_BODY||!1,ti=l.SANITIZE_DOM!==!1,en=l.SANITIZE_NAMED_PROPS||!1,Wn=l.KEEP_CONTENT!==!1,jt=l.IN_PLACE||!1,dt=l.ALLOWED_URI_REGEXP||ke,Ht=l.NAMESPACE||at,nn=l.MATHML_TEXT_INTEGRATION_POINTS||nn,bn=l.HTML_INTEGRATION_POINTS||bn,Ee=l.CUSTOM_ELEMENT_HANDLING||{},l.CUSTOM_ELEMENT_HANDLING&&wr(l.CUSTOM_ELEMENT_HANDLING.tagNameCheck)&&(Ee.tagNameCheck=l.CUSTOM_ELEMENT_HANDLING.tagNameCheck),l.CUSTOM_ELEMENT_HANDLING&&wr(l.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)&&(Ee.attributeNameCheck=l.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),l.CUSTOM_ELEMENT_HANDLING&&typeof l.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements=="boolean"&&(Ee.allowCustomizedBuiltInElements=l.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),Vt&&(gr=!1),Gn&&(It=!0),zt&&(ye=U({},fe),Le=[],zt.html===!0&&(U(ye,dn),U(Le,mt)),zt.svg===!0&&(U(ye,pn),U(Le,qe),U(Le,Zt)),zt.svgFilters===!0&&(U(ye,Ze),U(Le,qe),U(Le,Zt)),zt.mathMl===!0&&(U(ye,ae),U(Le,lt),U(Le,Zt))),l.ADD_TAGS&&(typeof l.ADD_TAGS=="function"?_t.tagCheck=l.ADD_TAGS:(ye===Un&&(ye=Me(ye)),U(ye,l.ADD_TAGS,xe))),l.ADD_ATTR&&(typeof l.ADD_ATTR=="function"?_t.attributeCheck=l.ADD_ATTR:(Le===mr&&(Le=Me(Le)),U(Le,l.ADD_ATTR,xe))),l.ADD_URI_SAFE_ATTR&&U(yr,l.ADD_URI_SAFE_ATTR,xe),l.FORBID_CONTENTS&&(it===Cn&&(it=Me(it)),U(it,l.FORBID_CONTENTS,xe)),l.ADD_FORBID_CONTENTS&&(it===Cn&&(it=Me(it)),U(it,l.ADD_FORBID_CONTENTS,xe)),Wn&&(ye["#text"]=!0),ge&&U(ye,["html","head","body"]),ye.table&&(U(ye,["tbody"]),delete Ut.tbody),l.TRUSTED_TYPES_POLICY){if(typeof l.TRUSTED_TYPES_POLICY.createHTML!="function")throw $('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof l.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw $('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');Ie=l.TRUSTED_TYPES_POLICY,Qt=Ie.createHTML("")}else Ie===void 0&&(Ie=Fe(Je,Ae)),Ie!==null&&typeof Qt=="string"&&(Qt=Ie.createHTML(""));R&&R(l),Lt=l}},xr=U({},[...pn,...Ze,...rt]),Zn=U({},[...ae,...hn]),qn=function(l){let k=mn(l);(!k||!k.tagName)&&(k={namespaceURI:Ht,tagName:"template"});const F=Y(l.tagName),ve=Y(k.tagName);return Kn[l.namespaceURI]?l.namespaceURI===tn?k.namespaceURI===at?F==="svg":k.namespaceURI===Ot?F==="svg"&&(ve==="annotation-xml"||nn[ve]):!!xr[F]:l.namespaceURI===Ot?k.namespaceURI===at?F==="math":k.namespaceURI===tn?F==="math"&&bn[ve]:!!Zn[F]:l.namespaceURI===at?k.namespaceURI===tn&&!bn[ve]||k.namespaceURI===Ot&&!nn[ve]?!1:!Zn[F]&&(wn[F]||!xr[F]):!!(be==="application/xhtml+xml"&&Kn[l.namespaceURI]):!1},Qe=function(l){m(j.removed,{element:l});try{mn(l).removeChild(l)}catch{$t(l)}},He=function(l,k){try{m(j.removed,{attribute:k.getAttributeNode(l),from:k})}catch{m(j.removed,{attribute:null,from:k})}if(k.removeAttribute(l),l==="is")if(It||Gn)try{Qe(k)}catch{}else try{k.setAttribute(l,"")}catch{}},Tr=function(l){let k=null,F=null;if(Hn)l="<remove></remove>"+l;else{const we=J(l,/^[\r\n\t ]+/);F=we&&we[0]}be==="application/xhtml+xml"&&Ht===at&&(l='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+l+"</body></html>");const ve=Ie?Ie.createHTML(l):l;if(Ht===at)try{k=new Vr().parseFromString(ve,be)}catch{}if(!k||!k.documentElement){k=Ke.createDocument(Ht,"template",null);try{k.documentElement.innerHTML=Yn?Qt:ve}catch{}}const Be=k.body||k.documentElement;return l&&F&&Be.insertBefore(V.createTextNode(F),Be.childNodes[0]||null),Ht===at?Ft.call(k,ge?"html":"body")[0]:ge?k.documentElement:Be},Jn=function(l){return gn.call(l.ownerDocument||l,l,ft.SHOW_ELEMENT|ft.SHOW_COMMENT|ft.SHOW_TEXT|ft.SHOW_PROCESSING_INSTRUCTION|ft.SHOW_CDATA_SECTION,null)},Qn=function(l){return l instanceof me&&(typeof l.nodeName!="string"||typeof l.textContent!="string"||typeof l.removeChild!="function"||!(l.attributes instanceof Jt)||typeof l.removeAttribute!="function"||typeof l.setAttribute!="function"||typeof l.namespaceURI!="string"||typeof l.insertBefore!="function"||typeof l.hasChildNodes!="function")},Tn=function(l){return typeof Pt=="function"&&l instanceof Pt};function We(H,l,k){y(H,F=>{F.call(j,l,k,Lt)})}const Vn=function(l){let k=null;if(We(Oe.beforeSanitizeElements,l,null),Qn(l))return Qe(l),!0;const F=xe(l.nodeName);if(We(Oe.uponSanitizeElement,l,{tagName:F,allowedTags:ye}),yt&&l.hasChildNodes()&&!Tn(l.firstElementChild)&&ie(/<[/\w!]/g,l.innerHTML)&&ie(/<[/\w!]/g,l.textContent)||l.nodeType===qt.progressingInstruction||yt&&l.nodeType===qt.comment&&ie(/<[/\w]/g,l.data))return Qe(l),!0;if(!(_t.tagCheck instanceof Function&&_t.tagCheck(F))&&(!ye[F]||Ut[F])){if(!Ut[F]&&Ir(F)&&(Ee.tagNameCheck instanceof RegExp&&ie(Ee.tagNameCheck,F)||Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(F)))return!1;if(Wn&&!it[F]){const ve=mn(l)||l.parentNode,Be=Ar(l)||l.childNodes;if(Be&&ve){const we=Be.length;for(let Ue=we-1;Ue>=0;--Ue){const ht=St(Be[Ue],!0);ht.__removalCount=(l.__removalCount||0)+1,ve.insertBefore(ht,Pn(l))}}}return Qe(l),!0}return l instanceof Tt&&!qn(l)||(F==="noscript"||F==="noembed"||F==="noframes")&&ie(/<\/no(script|embed|frames)/i,l.innerHTML)?(Qe(l),!0):(Vt&&l.nodeType===qt.text&&(k=l.textContent,y([$n,_n,En],ve=>{k=E(k,ve," ")}),l.textContent!==k&&(m(j.removed,{element:l.cloneNode()}),l.textContent=k)),We(Oe.afterSanitizeElements,l,null),!1)},Sr=function(l,k,F){if(ti&&(k==="id"||k==="name")&&(F in V||F in ii))return!1;if(!(gr&&!pt[k]&&ie(Mn,k))){if(!(Et&&ie(gt,k))){if(!(_t.attributeCheck instanceof Function&&_t.attributeCheck(k,l))){if(!Le[k]||pt[k]){if(!(Ir(l)&&(Ee.tagNameCheck instanceof RegExp&&ie(Ee.tagNameCheck,l)||Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(l))&&(Ee.attributeNameCheck instanceof RegExp&&ie(Ee.attributeNameCheck,k)||Ee.attributeNameCheck instanceof Function&&Ee.attributeNameCheck(k,l))||k==="is"&&Ee.allowCustomizedBuiltInElements&&(Ee.tagNameCheck instanceof RegExp&&ie(Ee.tagNameCheck,F)||Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(F))))return!1}else if(!yr[k]){if(!ie(dt,E(F,Fn,""))){if(!((k==="src"||k==="xlink:href"||k==="href")&&l!=="script"&&q(F,"data:")===0&&Xn[l])){if(!(jn&&!ie(ei,E(F,Fn,"")))){if(F)return!1}}}}}}}return!0},Ir=function(l){return l!=="annotation-xml"&&J(l,ut)},Or=function(l){We(Oe.beforeSanitizeAttributes,l,null);const{attributes:k}=l;if(!k||Qn(l))return;const F={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Le,forceKeepAttr:void 0};let ve=k.length;for(;ve--;){const Be=k[ve],{name:we,namespaceURI:Ue,value:ht}=Be,Gt=xe(we),Sn=ht;let Te=we==="value"?Sn:oe(Sn);if(F.attrName=Gt,F.attrValue=Te,F.keepAttr=!0,F.forceKeepAttr=void 0,We(Oe.uponSanitizeAttribute,l,F),Te=F.attrValue,en&&(Gt==="id"||Gt==="name")&&(He(we,l),Te=ni+Te),yt&&ie(/((--!?|])>)|<\/(style|title|textarea)/i,Te)){He(we,l);continue}if(Gt==="attributename"&&J(Te,"href")){He(we,l);continue}if(F.forceKeepAttr)continue;if(!F.keepAttr){He(we,l);continue}if(!_r&&ie(/\/>/i,Te)){He(we,l);continue}Vt&&y([$n,_n,En],Wt=>{Te=E(Te,Wt," ")});const Dr=xe(l.nodeName);if(!Sr(Dr,Gt,Te)){He(we,l);continue}if(Ie&&typeof Je=="object"&&typeof Je.getAttributeType=="function"&&!Ue)switch(Je.getAttributeType(Dr,Gt)){case"TrustedHTML":{Te=Ie.createHTML(Te);break}case"TrustedScriptURL":{Te=Ie.createScriptURL(Te);break}}if(Te!==Sn)try{Ue?l.setAttributeNS(Ue,we,Te):l.setAttribute(we,Te),Qn(l)?Qe(l):x(j.removed)}catch{He(we,l)}}We(Oe.afterSanitizeAttributes,l,null)},Lr=function H(l){let k=null;const F=Jn(l);for(We(Oe.beforeSanitizeShadowDOM,l,null);k=F.nextNode();)We(Oe.uponSanitizeShadowNode,k,null),Vn(k),Or(k),k.content instanceof Re&&H(k.content);We(Oe.afterSanitizeShadowDOM,l,null)};return j.sanitize=function(H){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},k=null,F=null,ve=null,Be=null;if(Yn=!H,Yn&&(H="<!-->"),typeof H!="string"&&!Tn(H))if(typeof H.toString=="function"){if(H=H.toString(),typeof H!="string")throw $("dirty is not a string, aborting")}else throw $("toString is not a function");if(!j.isSupported)return H;if(zn||xn(l),j.removed=[],typeof H=="string"&&(jt=!1),jt){if(H.nodeName){const ht=xe(H.nodeName);if(!ye[ht]||Ut[ht])throw $("root node is forbidden and cannot be sanitized in-place")}}else if(H instanceof Pt)k=Tr("<!---->"),F=k.ownerDocument.importNode(H,!0),F.nodeType===qt.element&&F.nodeName==="BODY"||F.nodeName==="HTML"?k=F:k.appendChild(F);else{if(!It&&!Vt&&!ge&&H.indexOf("<")===-1)return Ie&&yn?Ie.createHTML(H):H;if(k=Tr(H),!k)return It?null:yn?Qt:""}k&&Hn&&Qe(k.firstChild);const we=Jn(jt?H:k);for(;ve=we.nextNode();)Vn(ve),Or(ve),ve.content instanceof Re&&Lr(ve.content);if(jt)return H;if(It){if(Gn)for(Be=Mt.call(k.ownerDocument);k.firstChild;)Be.appendChild(k.firstChild);else Be=k;return(Le.shadowroot||Le.shadowrootmode)&&(Be=vr.call(Z,Be,!0)),Be}let Ue=ge?k.outerHTML:k.innerHTML;return ge&&ye["!doctype"]&&k.ownerDocument&&k.ownerDocument.doctype&&k.ownerDocument.doctype.name&&ie(_e,k.ownerDocument.doctype.name)&&(Ue="<!DOCTYPE "+k.ownerDocument.doctype.name+`>
`+Ue),Vt&&y([$n,_n,En],ht=>{Ue=E(Ue,ht," ")}),Ie&&yn?Ie.createHTML(Ue):Ue},j.setConfig=function(){let H=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};xn(H),zn=!0},j.clearConfig=function(){Lt=null,zn=!1},j.isValidAttribute=function(H,l,k){Lt||xn({});const F=xe(H),ve=xe(l);return Sr(F,ve,k)},j.addHook=function(H,l){typeof l=="function"&&m(Oe[H],l)},j.removeHook=function(H,l){if(l!==void 0){const k=D(Oe[H],l);return k===-1?void 0:z(Oe[H],k,1)[0]}return x(Oe[H])},j.removeHooks=function(H){Oe[H]=[]},j.removeAllHooks=function(){Oe=wt()},j}var Bn=xt()})},vt={};function P(O){var C=vt[O];if(C!==void 0)return C.exports;var g=vt[O]={id:O,loaded:!1,exports:{}};return Bt[O].call(g.exports,g,g.exports,P),g.loaded=!0,g.exports}P.m=Bt,P.n=O=>{var C=O&&O.__esModule?()=>O.default:()=>O;return P.d(C,{a:C}),C},P.d=(O,C)=>{for(var g in C)P.o(C,g)&&!P.o(O,g)&&Object.defineProperty(O,g,{enumerable:!0,get:C[g]})},P.f={},P.e=O=>Promise.all(Object.keys(P.f).reduce((C,g)=>(P.f[g](O,C),C),[])),P.u=O=>"talk-"+O+".js?v="+{"defaultVendors-node_modules_nextcloud_vue_dist_Components_NcTextField_mjs-node_modules_nextcl-a41488":"c960e4d78a7021ef2535","defaultVendors-node_modules_md5_md5_js-node_modules_nextcloud_vue_dist_assets_NcEmptyContent--9fae07":"18aab07f6fdaf5fc31ce","defaultVendors-src_composables_useConversationInfo_ts-node_modules_vue-material-design-icons_-7c50b5":"f0f764ac8e6662ab4663","defaultVendors-node_modules_esbuild-loader_dist_index_cjs_clonedRuleSet-3_node_modules_vue-lo-8585c0":"790997fb074cd38c2a42","defaultVendors-src_composables_useStore_js-src_constants_ts-src_services_avatarService_ts-src-f558f3":"81d5c13e20d61abb9323","node_modules_nextcloud_dialogs_dist_chunks_index-BC-7VPxC_mjs":"88150beb26ce0ac11607","defaultVendors-node_modules_nextcloud_files_dist_index_mjs":"1a2343efe45a8e8dd0e8","node_modules_nextcloud_dialogs_dist_chunks_PublicAuthPrompt-ecDAsnUN_mjs-node_modules_nextclo-ca58ec":"dd1c74b4922c1e9f5f7d","defaultVendors-node_modules_nextcloud_vue_dist_Components_NcCheckboxRadioSwitch_mjs":"fc65a191745d8e59e054","defaultVendors-node_modules_nextcloud_vue_dist_Components_NcDateTimePickerNative_mjs-node_mod-9a72ba":"241a293cd8c7135786a0","defaultVendors-node_modules_nextcloud_vue_dist_Components_NcActionInput_mjs":"eaefb7dd0027d7d0508a","defaultVendors-node_modules_nextcloud_dialogs_dist_chunks_FilePicker-CsU6FfAP_mjs-node_module-53505b":"42759f07a66e158996b8","defaultVendors-node_modules_nextcloud_vue_dist_chunks_NcColorPicker-DVQeLzBP_mjs":"796d6a4a4d91488da173",node_modules_nextcloud_vue_dist_Components_NcColorPicker_mjs:"36d11e0f194f75ce09ff","defaultVendors-node_modules_nextcloud_vue_dist_Components_NcDateTimePicker_mjs":"7215417d8b077d3a4888"}[O],P.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),P.o=(O,C)=>Object.prototype.hasOwnProperty.call(O,C),(()=>{var O={},C="talk:";P.l=(g,_,h,d)=>{if(O[g]){O[g].push(_);return}var s,S;if(h!==void 0)for(var R=document.getElementsByTagName("script"),v=0;v<R.length;v++){var b=R[v];if(b.getAttribute("src")==g||b.getAttribute("data-webpack")==C+h){s=b;break}}s||(S=!0,s=document.createElement("script"),s.charset="utf-8",s.timeout=120,P.nc&&s.setAttribute("nonce",P.nc),s.setAttribute("data-webpack",C+h),s.src=g),O[g]=[_];var f=(y,D)=>{s.onerror=s.onload=null,clearTimeout(I);var x=O[g];if(delete O[g],s.parentNode&&s.parentNode.removeChild(s),x&&x.forEach(m=>m(D)),y)return y(D)},I=setTimeout(f.bind(null,void 0,{type:"timeout",target:s}),12e4);s.onerror=f.bind(null,s.onerror),s.onload=f.bind(null,s.onload),S&&document.head.appendChild(s)}})(),P.r=O=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(O,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(O,"__esModule",{value:!0})},P.nmd=O=>(O.paths=[],O.children||(O.children=[]),O),P.j="search",P.p="/apps/talk/js/",(()=>{P.b=document.baseURI||self.location.href;var O={search:0};P.f.j=(_,h)=>{var d=P.o(O,_)?O[_]:void 0;if(d!==0)if(d)h.push(d[2]);else{var s=new Promise((b,f)=>d=O[_]=[b,f]);h.push(d[2]=s);var S=P.p+P.u(_),R=new Error,v=b=>{if(P.o(O,_)&&(d=O[_],d!==0&&(O[_]=void 0),d)){var f=b&&(b.type==="load"?"missing":b.type),I=b&&b.target&&b.target.src;R.message="Loading chunk "+_+` failed.
(`+f+": "+I+")",R.name="ChunkLoadError",R.type=f,R.request=I,d[1](R)}};P.l(S,v,"chunk-"+_,_)}};var C=(_,h)=>{var[d,s,S]=h,R,v,b=0;if(d.some(I=>O[I]!==0)){for(R in s)P.o(s,R)&&(P.m[R]=s[R]);if(S)var f=S(P)}for(_&&_(h);b<d.length;b++)v=d[b],P.o(O,v)&&O[v]&&O[v][0](),O[v]=0},g=self.webpackChunktalk=self.webpackChunktalk||[];g.forEach(C.bind(null,0)),g.push=C.bind(null,g.push.bind(g))})(),P.nc=void 0;var al={};(()=>{"use strict";var O=P(23029),C=P(61338),g=P(53334),_=P(63814),h=P(85471);h.Ay.prototype.OC=window.OC,h.Ay.prototype.OCA=window.OCA,h.Ay.prototype.OCP=window.OCP;function d(oe,G){return new Promise(ie=>{const $=document.createElement("div");$.id=oe,document.getElementById("body-user").appendChild($);const Ce=(0,h.$V)(()=>Promise.all([P.e("defaultVendors-node_modules_nextcloud_vue_dist_Components_NcTextField_mjs-node_modules_nextcl-a41488"),P.e("defaultVendors-node_modules_md5_md5_js-node_modules_nextcloud_vue_dist_assets_NcEmptyContent--9fae07"),P.e("defaultVendors-src_composables_useConversationInfo_ts-node_modules_vue-material-design-icons_-7c50b5"),P.e("defaultVendors-node_modules_esbuild-loader_dist_index_cjs_clonedRuleSet-3_node_modules_vue-lo-8585c0"),P.e("defaultVendors-src_composables_useStore_js-src_constants_ts-src_services_avatarService_ts-src-f558f3")]).then(P.bind(P,75174))),U=new h.Ay({render:Xe=>Xe(Ce,{props:{isPlugin:!0,...G}})}).$mount($);U.$root.$on("close",()=>{$.remove(),U.$destroy(),ie(null)}),U.$root.$on("select",Xe=>{$.remove(),U.$destroy(),ie(Xe)})})}var s=P(85072),S=P.n(s),R=P(97825),v=P.n(R),b=P(77659),f=P.n(b),I=P(55056),y=P.n(I),D=P(10540),x=P.n(D),m=P(41113),z=P.n(m),Y=P(14456),ee={};ee.styleTagTransform=z(),ee.setAttributes=y(),ee.insert=f().bind(null,"head"),ee.domAPI=v(),ee.insertStyleElement=x();var J=S()(Y.A,ee);const E=Y.A&&Y.A.locals?Y.A.locals:void 0;function q(){window.OCA.UnifiedSearch&&(console.debug("Initializing unified search plugin-filters from talk"),window.OCA.UnifiedSearch.registerFilterAction({id:"talk-message",appId:"spreed",label:(0,g.t)("spreed","In conversation"),icon:(0,_.d0)("spreed","app.svg"),callback:async()=>{const oe=await d("spreed-unified-search-conversation-select",{dialogTitle:(0,g.t)("spreed","Select conversation")});oe&&(0,C.Ic)("nextcloud:unified-search:add-filter",{id:"talk-message",payload:oe,filterUpdateText:(0,g.t)("spreed","Search in conversation: {conversation}",{conversation:oe.displayName}),filterParams:{conversation:oe.token}})}}))}P.nc=(0,O.aV)(),P.p=(0,_.fg)("spreed","","js/"),document.addEventListener("DOMContentLoaded",q)})()})();})();

//# sourceMappingURL=talk-search.js.map?v=2cfbdb52729ea0023931