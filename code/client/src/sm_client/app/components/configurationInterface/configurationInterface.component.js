// LINT_TAG D0FF1005BDF63C025CC6EB2306108E1F04C568C01E46C613C87206875F77B1AE
'use strict';
import template from './configurationInterface.html-modified.js';
import controller from './configurationInterfaceState.controller';

let configurationInterfaceComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default configurationInterfaceComponent;