// LINT_TAG BCF579CB3450496EA07F543D72F8D5C99D9D0DAD3930B85F930CA11A707FAD9A
'use strict';

import template from './consumableItemFormView.html-modified.js';
import controller from './consumableItemFormView.controller';

let consumableItemFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableItemFormViewComponent;
