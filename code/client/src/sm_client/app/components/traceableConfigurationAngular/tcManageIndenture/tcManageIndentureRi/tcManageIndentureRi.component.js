'use strict';
import template from './tcManageIndentureRi.html-modified.js';
import controller from './tcManageIndentureRi.controller';

let tcManageIndentureRiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureRiComponent;