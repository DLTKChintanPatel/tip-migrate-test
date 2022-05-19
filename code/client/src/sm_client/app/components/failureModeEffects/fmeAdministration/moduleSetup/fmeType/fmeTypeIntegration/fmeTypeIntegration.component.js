// LINT_TAG 938A96ED1603E5992E72BC7F19B5CF530195D503DA685900AEFA6A7B9F13F50A
'use strict';

import template from './fmeTypeIntegration.html-modified.js';
import controller from './fmeTypeIntegration.controller';

let fmeTypeIntegrationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeIntegrationComponent;