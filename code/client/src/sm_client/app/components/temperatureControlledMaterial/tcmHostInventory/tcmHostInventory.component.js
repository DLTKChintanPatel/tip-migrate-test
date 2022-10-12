// LINT_TAG E9D36DFCDCAEB40162C96061B72711AFFCDE26523E9E3B609AE034CFFA362799
'use strict';
import template from './tcmHostInventory.html!text';
import controller from './tcmHostInventoryState.controller';

let tcmHostInventoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmHostInventoryComponent;
