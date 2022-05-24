// LINT_TAG 15F5D69902B128A94F67376319AA82FE1C2EC3AACAE0B47059C5E945C85FA38
'use strict';

import template from './amPassFailCodeList.html-modified.js';
import controller from './amPassFailCodeList.controller';

let amPassFailCodeListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeListComponent;