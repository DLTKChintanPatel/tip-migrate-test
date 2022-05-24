// LINT_TAG 9EC399084D571CF5CF2321D57BE0A22F56D01C19511C0AC788F015C51FFEAEE2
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