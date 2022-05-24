// LINT_TAG CB4C2BA118918072C9C74DAA9C21EEBE00728B8CDBD99C5EE7E418795EEFFCD2
'use strict';

import template from './ncReportsListing.html-modified.js';
import controller from './ncReportsListing.controller';

let ncReportsListingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsListingComponent;