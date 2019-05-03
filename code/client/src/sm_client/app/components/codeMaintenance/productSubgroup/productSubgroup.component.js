// LINT_TAG 65F308838AB53D5262C6D36531C9144C5C87FC8E82FFCB501FD12ED12C563404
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
