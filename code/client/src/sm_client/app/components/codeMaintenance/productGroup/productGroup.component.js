// LINT_TAG A7F90D1EB6F3F10E0C37EFD56267E5260BAD9B5D0313B4F58638BFA02BE605FD
'use strict';
import template from './productGroup.html!text';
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
