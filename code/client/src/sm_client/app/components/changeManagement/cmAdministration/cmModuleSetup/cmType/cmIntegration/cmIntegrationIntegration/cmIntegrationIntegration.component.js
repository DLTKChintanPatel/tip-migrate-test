// LINT_TAG 8E514EABB2E0DE154084A1383FCB334073AD1EE0B3B5B78653409CE3DF8E9352
'use strict';
import template from './cmIntegrationIntegration.html-modified.js';
import controller from './cmIntegrationIntegration.controller';

let cmIntegrationIntegrationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmIntegrationIntegrationComponent;
