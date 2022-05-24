// LINT_TAG 6B8E4B87DAFD56BF4F7102B90DC869FA70823E08FBBA9DA957239492D80B428D
'use strict';
import template from './assetInventoryQuery.html-modified.js';
import controller from './assetInventoryQuery.controller';

let assetInventoryQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetInventoryQueryComponent;
