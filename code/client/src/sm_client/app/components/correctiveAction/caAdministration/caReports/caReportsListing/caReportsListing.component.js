// LINT_TAG F0CCEDD2EBBBF04F6ABEFE490AD8CD62EAD7D55996BD8453FBDD06C2D832559F
'use strict';

import template from './caReportsListing.html!text';
import controller from './caReportsListing.controller';

let caReportsListingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsListingComponent;
