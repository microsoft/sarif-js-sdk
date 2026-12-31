
## eslint-formatter-sarif@3.2.0

* [#146](https://github.com/microsoft/sarif-js-sdk/pull/146) Support ESLint 8 and later as an optional peer dependency. Install ESLint separately if your project does not already provide it.
* [#145](https://github.com/microsoft/sarif-js-sdk/pull/145) Keep messages from repeated results for the same file.
* [#147](https://github.com/microsoft/sarif-js-sdk/pull/147) Omit invalid help links for undocumented rules.
* [#148](https://github.com/microsoft/sarif-js-sdk/pull/148) Percent-encode file URIs in SARIF output.
* [#149](https://github.com/microsoft/sarif-js-sdk/pull/149) Document why suppressed ESLint findings are excluded.
* Update the jschardet and lodash runtime dependencies.

## eslint-formatter-sarif@3.0.0 (2022-04-29)

#### :boom: Breaking Change

* [#43](https://github.com/microsoft/sarif-js-sdk/pull/43) Bumps Node to 14 ([@scalvert](https://github.com/scalvert))

#### :rocket: Enhancement

* [#23](https://github.com/microsoft/sarif-js-sdk/pull/23) Moves @microsoft/eslint-formatter from sarif-sdk to sarif-js-sdk ([@scalvert](https://github.com/scalvert))

#### :memo: Documentation

* [#49](https://github.com/microsoft/sarif-js-sdk/pull/49) Adding eslint-formatter-sarif to readme ([@eddynaka](https://github.com/eddynaka))

#### :house: Internal

* [#57](https://github.com/microsoft/sarif-js-sdk/pull/57) Updates release-it with package specific release names for GH releases ([@scalvert](https://github.com/scalvert))
* [#55](https://github.com/microsoft/sarif-js-sdk/pull/55) Update release-it setup to each package vs monorepo ([@scalvert](https://github.com/scalvert))
* [#56](https://github.com/microsoft/sarif-js-sdk/pull/56) Resets root level version number ([@scalvert](https://github.com/scalvert))
* [#42](https://github.com/microsoft/sarif-js-sdk/pull/42) Bumps NPM to latest version in volta config ([@scalvert](https://github.com/scalvert))
* [#17](https://github.com/microsoft/sarif-js-sdk/pull/17) Updated release-it-yarn-workspaces ([@scalvert](https://github.com/scalvert))
* [#40](https://github.com/microsoft/sarif-js-sdk/pull/40) Merge latest changes from Sarif-sdk ([@yongyan-gh](https://github.com/yongyan-gh))
* [#27](https://github.com/microsoft/sarif-js-sdk/pull/27) Add no rule metadata test case to sarif-test and fix that test failure. ([@zhanwang626](https://github.com/zhanwang626))
* [#30](https://github.com/microsoft/sarif-js-sdk/pull/30) Fix test failure when dependabot try to bumps semver-regex from 3.1.2 to 3.1.3 ([@shaopeng-gh](https://github.com/shaopeng-gh))

#### Committers: 6

* Eddy Nakamura ([@eddynaka](https://github.com/eddynaka))
* Robert Jackson ([@rwjblue](https://github.com/rwjblue))
* Shaopeng ([@shaopeng-gh](https://github.com/shaopeng-gh))
* Steve Calvert ([@scalvert](https://github.com/scalvert))
* Yong Yan ([@yongyan-gh](https://github.com/yongyan-gh))
* Zhan Wang ([@zhanwang626](https://github.com/zhanwang626))
