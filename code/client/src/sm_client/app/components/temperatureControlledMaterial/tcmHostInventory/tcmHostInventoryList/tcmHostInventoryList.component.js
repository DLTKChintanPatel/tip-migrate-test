// LINT_TAG EB5A4720B480B9979F2B383E4A4D1B04EE3A2CD067E8917C7452992B94F46CDF
'use strict';
import template from './tcmHostInventoryList.html!text';
import controller from './tcmHostInventoryList.controller';

let tcmHostInventoryListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmHostInventoryListComponent;
