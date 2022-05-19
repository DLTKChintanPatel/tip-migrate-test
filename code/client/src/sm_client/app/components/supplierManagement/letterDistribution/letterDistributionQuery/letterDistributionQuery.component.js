// LINT_TAG 667A09E41097EA85378F0922B006F26541480E498462A08B0EAFE4E197203F84
'use strict';
import template from './letterDistributionQuery.html-modified.js';
import controller from './letterDistributionQuery.controller';

let letterDistributionQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionQueryComponent;
