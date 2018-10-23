// LINT_TAG 6D6BCA5B6C0AB7DB3D9FEFCEF2C9B34C1AB7BB696AF26A071BF94880FCB979B8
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