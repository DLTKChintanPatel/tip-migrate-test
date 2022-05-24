// LINT_TAG E1F61781A4F48D7DA7C5F5FE0092E75F3A2C465DE1F91AA7DF240B657F4620DA
'use strict';
import template from './supplierStatus.html-modified.js';
import controller from './supplierStatus.controller';

let supplierStatusComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default supplierStatusComponent;