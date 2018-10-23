// LINT_TAG 113E8882593784C6DE8CADFCEE0FF6D7D35667ADA3EBEA2442B07F1B79E909A5
'use strict';
import template from './globalProductParameters.html!text';
import controller from './globalProductParametersState.controller';

let globalProductParametersComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default globalProductParametersComponent;