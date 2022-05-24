// LINT_TAG 1FD549FC8AD0C7FA24D7850368B03C7B10B6B5F06F25D550FF8C9A5342A1AB5C
'use strict';

import controller from './gtMasterStockRoomLocation.controller';
import template from './gtMasterStockRoomLocation.html-modified.js';

let gtMasterStockRoomLocationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtMasterStockRoomLocationComponent;
