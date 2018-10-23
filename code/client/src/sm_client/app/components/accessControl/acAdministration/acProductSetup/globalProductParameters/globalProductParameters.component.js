// LINT_TAG 5796B459059161A8485083CE2C46AAADE11F99E1DE21511D5BEA8735E12B94D0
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