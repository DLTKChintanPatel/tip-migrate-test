// LINT_TAG 62CBD9FE356370AF75BCD89E651042067282296ACBF5C9983E9C7A8475C04412
'use strict';

import template from './hostMapping.html-modified.js';
import controller from './hostMapping.controller';

let hostMappingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default hostMappingComponent;