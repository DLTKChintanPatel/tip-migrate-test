// LINT_TAG 89F9995E004C273DA5885E6371C0B3976F671A2E306F0F9B6869CAE12310BF48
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