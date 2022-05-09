'use strict';
import template from './tcManageIndentureTi.html';
import controller from './tcManageIndentureTi.controller';

let tcManageIndentureTiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureTiComponent;