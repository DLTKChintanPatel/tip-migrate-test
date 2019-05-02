// LINT_TAG 11CEED2E2FA028CBF8EC0F68CF8B2CBE26D9F874F5FEB1674D1ACC8224E8D8B3
'use strict';
import template from './productGroupQuery.html!text';
import controller from './productGroupQuery.controller';

let productGroupQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupQueryComponent;
