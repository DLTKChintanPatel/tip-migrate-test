// LINT_TAG 1FBED39CC1929ECA2E8DB409F39F943D84160DAED868CCAAA302C553E975F5A9
'use strict';
import template from './serialAssign.html-modified.js';
import controller from './serialAssign.controller';

let serialAssignComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default serialAssignComponent;
