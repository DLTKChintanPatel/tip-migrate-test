// LINT_TAG A2941CE1205F60ACF8C7C4BBAE013F582E0C0B2576C010150201CFBDEA73B884
'use strict';
import template from './productSubgroupQuery.html-modified.js';
import controller from './productSubgroupQuery.controller';

let productSubgroupQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupQueryComponent;
