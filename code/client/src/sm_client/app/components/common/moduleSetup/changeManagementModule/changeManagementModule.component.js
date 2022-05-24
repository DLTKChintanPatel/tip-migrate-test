// LINT_TAG F94DF167694CE4A21D3B5F399E187ADE87CCC2724647F732D7406B2895872C8B
'use strict';

import template from './changeManagementModule.html-modified.js';
import controller from './changeManagementModule.controller';

let changeManagementModuleComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default changeManagementModuleComponent;
