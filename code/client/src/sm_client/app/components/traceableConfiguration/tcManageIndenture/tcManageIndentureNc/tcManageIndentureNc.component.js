'use strict';
import template from './tcManageIndentureNc.html';
import controller from './tcManageIndentureNc.controller';

let tcManageIndentureNcComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureNcComponent;