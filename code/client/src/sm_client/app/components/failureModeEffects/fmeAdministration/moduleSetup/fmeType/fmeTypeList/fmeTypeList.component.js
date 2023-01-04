// LINT_TAG C85B47D4D5DFAB95A0D165B8E3653122DB8D3B15D9354132CFDE52198C00A5B4
'use strict';

import template from './fmeTypeList.html-modified.js';
import controller from './fmeTypeList.controller';

let fmeTypeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeListComponent;