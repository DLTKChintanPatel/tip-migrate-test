// LINT_TAG 7064893140712C57F17E77D822C68F80C7AFA0447E1D914018E55387A555B214
'use strict';

import template from './consumableInventoryFormView.html-modified.js';
import controller from './consumableInventoryFormView.controller';

let consumableInventoryFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableInventoryFormViewComponent;
