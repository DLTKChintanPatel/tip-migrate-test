'use strict';
import template from './tcManageIndentureRouting.html-modified.js';
import controller from './tcManageIndentureRouting.controller';

let tcManageIndentureRoutingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureRoutingComponent;