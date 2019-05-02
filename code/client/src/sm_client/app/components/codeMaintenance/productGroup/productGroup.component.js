// LINT_TAG 787AE4C0066E447D9713728C42B3398BA1C2BD8B1240BD7DD57E401E04C1C750
'use strict';
import template from './productGroup.html!text';
import controller from './productGroup.controller';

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
