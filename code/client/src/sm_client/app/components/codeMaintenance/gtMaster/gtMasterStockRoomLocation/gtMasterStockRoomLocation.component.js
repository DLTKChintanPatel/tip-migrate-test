// LINT_TAG 436884CCB3C37588A539B8421BF50095F292418645AA8887CAA2806DE6913A35
'use strict';

import controller from './gtMasterStockRoomLocation.controller';
import template from './gtMasterStockRoomLocation.html!text';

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
