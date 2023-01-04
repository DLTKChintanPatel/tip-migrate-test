// LINT_TAG 68D0F88263234E1BE6F616B3B9B32AE54289C175D759CA98FEEEF2B067EFC2DB
'use strict';
import template from './letterDistributionList.html-modified.js';
import controller from './letterDistributionList.controller';

let letterDistributionListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionListComponent;
