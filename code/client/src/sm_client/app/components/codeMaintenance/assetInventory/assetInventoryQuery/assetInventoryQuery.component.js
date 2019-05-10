// LINT_TAG 36E2436F06C2171BD0DFB25FB9E9B24521DC38E49804F5AABC30560F5227159
'use strict';
import template from './assetInventoryQuery.html!text';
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
