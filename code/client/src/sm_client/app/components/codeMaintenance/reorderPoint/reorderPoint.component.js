// LINT_TAG 2C9F39F3EC418B09822C1843EA3AAC2A08C7B7CD514B9FEEB94D444F37CBCA82
'use strict';

import template from './reorderPoint.html-modified.js';
import controller from './reorderPoint.controller';

let reorderPointComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default reorderPointComponent;