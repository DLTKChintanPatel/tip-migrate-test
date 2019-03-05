// LINT_TAG 6F9CEC0B5F7120154964EE990A24B6BAA07C8C7738DB27E7751A50106445BBCF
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