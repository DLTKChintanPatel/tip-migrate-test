// LINT_TAG 8C373DF8EDCD3BF6F5ECF1A0ED772363595B8DE8A97FBE98EED70BEDCECC71A2
'use strict';
import template from './tcSessionVariables.html-modified.js';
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