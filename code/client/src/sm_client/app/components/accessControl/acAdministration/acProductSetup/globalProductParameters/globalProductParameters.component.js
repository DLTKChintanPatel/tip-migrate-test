// LINT_TAG 904A30C5E9EEA5D7FDD00AF5A626AC6FCBAB13583687628342DEE72124EDAB30
'use strict';
import template from './globalProductParameters.html-modified.js';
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