// LINT_TAG 4CB00E2435CDA38BE6DA6DDE39170B1C273EB5EADDBD5E081FEED10DB3966CFB
'use strict';

import template from './options.html-modified.js';
import controller from './options.controller';

let optionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default optionsComponent;