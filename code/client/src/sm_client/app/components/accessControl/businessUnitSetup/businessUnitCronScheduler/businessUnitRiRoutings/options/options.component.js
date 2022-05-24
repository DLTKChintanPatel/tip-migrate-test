// LINT_TAG 5C3E1F62709DE814BD3E4906667CA73BBB0FD7286820D1DD7214E796E4D9A14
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