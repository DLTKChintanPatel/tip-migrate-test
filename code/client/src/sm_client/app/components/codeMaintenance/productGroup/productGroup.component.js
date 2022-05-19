// LINT_TAG 890E1B6FED5798E1C35D65232197273779B5362B272E3BF33B55AD369E178435
'use strict';
import template from './productGroup.html-modified.js';
import controller from './productGroupState.controller';

let productGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupComponent;
