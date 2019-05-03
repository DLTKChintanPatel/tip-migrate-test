// LINT_TAG 596724CFF4DE0BA121BF3C50A385955967478A94789A7CA0EAC70047FF5A7AEA
'use strict';
import template from './productSubgroupQuery.html!text';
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
