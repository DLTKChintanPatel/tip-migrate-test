// LINT_TAG 61C595AC151CEB04C0A86B14A8B305DD7151192194CB5854C797E26C170760C0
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
