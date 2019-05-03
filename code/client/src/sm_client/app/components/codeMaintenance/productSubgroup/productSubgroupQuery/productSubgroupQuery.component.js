// LINT_TAG 569A89400F72F3DDB72369436654AB6960C801AAA169EAD2908D5971C518F1F3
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
