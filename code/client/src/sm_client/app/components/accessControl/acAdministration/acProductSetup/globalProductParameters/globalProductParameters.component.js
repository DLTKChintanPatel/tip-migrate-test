// LINT_TAG 5C041D8727FFFA09D3151EA835EF3A3033B93DBE5C02F49A5B0682851D3F36DB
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