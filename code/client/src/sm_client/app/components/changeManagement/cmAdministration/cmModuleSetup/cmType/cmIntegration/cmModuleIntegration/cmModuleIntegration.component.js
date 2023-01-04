// LINT_TAG C3CE1360FE98A9692BDC2066A9EC11828C8203F3703589A03726F9F18DC385D5
'use strict';
import template from './cmModuleIntegration.html-modified.js';
import controller from './cmModuleIntegration.controller';

let cmModuleIntegrationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmModuleIntegrationComponent;
