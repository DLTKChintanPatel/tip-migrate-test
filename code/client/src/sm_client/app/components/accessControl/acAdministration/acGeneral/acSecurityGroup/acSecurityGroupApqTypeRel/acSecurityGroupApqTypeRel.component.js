// LINT_TAG 4C166388C2E9163F709F0E3E72E20661CF11DCFBAE25D4CF84DB5E75113C9226
'use strict';

import template from './acSecurityGroupApqTypeRel.html-modified.js';
import controller from './acSecurityGroupApqTypeRel.controller';

let acSecurityGroupApqTypeRelComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acSecurityGroupApqTypeRelComponent;