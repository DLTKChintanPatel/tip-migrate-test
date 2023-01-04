// LINT_TAG 1D13DF0B3DA21EFF94061586611E6C832427D159E7A1C9DC13C491F0C2C12D32
'use strict';
import template from './snParams.html-modified.js';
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
