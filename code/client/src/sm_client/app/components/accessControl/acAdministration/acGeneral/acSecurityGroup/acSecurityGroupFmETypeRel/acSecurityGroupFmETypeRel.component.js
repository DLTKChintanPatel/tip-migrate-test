// LINT_TAG 4C166388C2E9163F709F0E3E72E20661CF11DCFBAE25D4CF84DB5E75113C9226
'use strict';

import template from './acSecurityGroupFmeTypeRel.html-modified.js';
import controller from './acSecurityGroupFmeTypeRel.controller';

let acSecurityGroupFmeTypeRelComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acSecurityGroupFmeTypeRelComponent;