// LINT_TAG F9695C89D8BE3BCED5FC33723391B31CF003E51932B87CF8C062412E4F722467
'use strict';

import template from './acSecurityGroupCmTypeRel.html-modified.js';
import controller from './acSecurityGroupCmTypeRel.controller';

let acSecurityGroupCmTypeRelComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acSecurityGroupCmTypeRelComponent;