// LINT_TAG 5F120D0221D8B25C186EC685A15F2B25D150482611E20C9377C1AD6B30464F5A
'use strict';
import template from './cmIntegration.html-modified.js';
import controller from './cmIntegration.controller';

let cmIntegrationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmIntegrationComponent;
