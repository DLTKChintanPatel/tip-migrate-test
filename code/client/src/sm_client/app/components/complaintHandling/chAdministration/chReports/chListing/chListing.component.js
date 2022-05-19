// LINT_TAG BBAE5AADBB247E50CE81A44B59F9A9EDA08BD530F27DF5FCB5F6F68963CAB7F
'use strict';
import template from './chListing.html-modified.js';
import controller from './chListing.controller';

let chListingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chListingComponent;
