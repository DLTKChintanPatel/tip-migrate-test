// LINT_TAG 6EA4DA6ADA5F3E6D60FABABD1C0D72F9F62D04A5184410DEC4823A982323A465
'use strict';
import template from './productSubgroupList.html-modified.js';
import controller from './productSubgroupList.controller';

let productSubgroupListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupListComponent;
