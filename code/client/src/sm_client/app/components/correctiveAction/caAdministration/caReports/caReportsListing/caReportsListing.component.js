// LINT_TAG 4CEF8E32CF5BC316194666C91A7382BFA16EC0E1B7948088B1C50A0606984ECD
'use strict';

import template from './caReportsListing.html-modified.js';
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
