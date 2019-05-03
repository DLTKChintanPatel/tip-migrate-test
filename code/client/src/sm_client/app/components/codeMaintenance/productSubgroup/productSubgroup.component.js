// LINT_TAG 9FF7EB22C6E9833D1E55E34D9ABD1E565E7EB54D93A92AC20C485942DDD9F7CB
'use strict';
import template from './productSubgroup.html!text';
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
