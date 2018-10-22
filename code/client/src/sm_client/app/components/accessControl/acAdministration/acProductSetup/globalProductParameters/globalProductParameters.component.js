// LINT_TAG D0FF1005BDF63C025CC6EB2306108E1F04C568C01E46C613C87206875F77B1AE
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