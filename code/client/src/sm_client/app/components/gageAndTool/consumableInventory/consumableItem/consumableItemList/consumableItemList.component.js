// LINT_TAG FD32C4610CADD2EE916EFA7A756C77FF312BE4C0CBE618B43C05553FDF42A600
'use strict';

import template from './consumableItemList.html-modified.js';
import controller from './consumableItemList.controller';

let consumableItemListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableItemListComponent;
