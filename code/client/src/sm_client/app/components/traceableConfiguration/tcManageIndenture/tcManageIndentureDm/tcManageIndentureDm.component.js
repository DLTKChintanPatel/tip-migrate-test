'use strict';
import template from './tcManageIndentureDm.html-modified.js';
import controller from './tcManageIndentureDm.controller';

let tcManageIndentureDmComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureDmComponent;