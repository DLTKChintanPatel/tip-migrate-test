// LINT_TAG 6CFD42839B9DC7DDDFDB0BCADA4F8854FADCACC995BC925ECFAC7A9B846B84EC
'use strict';
import template from './snParams.html!text';
import controller from './snParamsState.controller';

let snParamsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snParamsComponent;
