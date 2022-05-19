// LINT_TAG D9B5016664B590F1B40D968247FACDAA0E6049712EC18E1BA508CABDE133B038
'use strict';
import template from './productGroupList.html-modified.js';
import controller from './productGroupList.controller';

let productGroupListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupListComponent;
