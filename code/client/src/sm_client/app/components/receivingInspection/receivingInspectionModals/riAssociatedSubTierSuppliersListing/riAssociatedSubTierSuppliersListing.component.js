// LINT_TAG 322689793193B430688E23ECE5CF5E42A625B3396016D55934F4B4D2D6C684C8
'use strict';
import template from './riAssociatedSubTierSuppliersListing.html-modified.js';
import controller from './riAssociatedSubTierSuppliersListing.controller';

let RIAssociatedSubTierSuppliersListingComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "parentscope":    '=',
            "okfunction":     '@',
            "cancelfunction": '@'
        },
        "bindToController": true
    };
};

export default RIAssociatedSubTierSuppliersListingComponent;
