'use strict';
import template from './tcManageIndentureTi.html-modified.js';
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