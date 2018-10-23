// LINT_TAG 792DC5673E68D349C8523C28EA3A00A955CC392ACB1BE2C2249D481324022B28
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