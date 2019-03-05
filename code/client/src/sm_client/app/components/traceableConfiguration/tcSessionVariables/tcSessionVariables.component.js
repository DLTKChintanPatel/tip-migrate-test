'use strict';
import template from './tcSessionVariables.html!text';
import controller from './tcSessionVariables.controller';

let tcSessionVariablesComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcSessionVariablesComponent;