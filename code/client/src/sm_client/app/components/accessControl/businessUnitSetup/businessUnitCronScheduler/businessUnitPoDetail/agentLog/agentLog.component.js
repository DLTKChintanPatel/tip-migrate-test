// LINT_TAG 97C2AFE3D8B9FE958485F8D1A20EBBB8319E09B2566687F6DC296DFAA6A4B5AE
'use strict';

import template from './agentLog.html-modified.js';
import controller from './agentLog.controller';

let agentLogComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default agentLogComponent;