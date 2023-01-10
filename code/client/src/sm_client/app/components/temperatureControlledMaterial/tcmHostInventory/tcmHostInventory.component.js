// LINT_TAG 150C83A79DDC0F0B1DF32EC231181971E04AB89E95134845F60798D3E3F9E01C
'use strict';
import template from './tcmHostInventory.html-modified.js';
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
