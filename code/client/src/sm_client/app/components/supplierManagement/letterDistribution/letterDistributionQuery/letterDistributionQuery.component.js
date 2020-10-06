// LINT_TAG 7974FB720A2C434360146B1E05672215B5CDA9A81FA074F73052E0194BFB3FD8
'use strict';
import template from './letterDistributionQuery.html!text';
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
