// LINT_TAG D4BF74A30364E4AD1034047879D1DA17A0967CC020DFB7581C2751C624CFB2D1
'use strict';

import template from './cmTypeRelApprovalGroup.html-modified.js';
import controller from './cmTypeRelApprovalGroup.controller';

let cmTypeRelApprovalGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelApprovalGroupComponent;