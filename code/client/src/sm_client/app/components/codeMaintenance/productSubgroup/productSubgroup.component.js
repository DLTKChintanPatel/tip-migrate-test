// LINT_TAG 48D52929CCBFD4542B2216658CBEB75B91B1F73A603D3F7911C9514550EFBC59
'use strict';
import template from './productSubgroup.html-modified.js';
import controller from './productSubgroupState.controller';

let productSubgroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupComponent;
