// LINT_TAG A0D2BF59DFACE1DCCE63F1D1EB1E1A927D4F6035794A51C45EEBC43B9E392EE6
'use strict';
import template from './productGroupQuery.html-modified.js';
import controller from './productGroupQuery.controller';

let productGroupQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupQueryComponent;
