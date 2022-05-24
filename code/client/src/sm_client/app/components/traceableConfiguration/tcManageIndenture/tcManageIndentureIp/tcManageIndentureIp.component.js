'use strict';
import template from './tcManageIndentureIp.html-modified.js';
import controller from './tcManageIndentureIp.controller';

let tcManageIndentureIpComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureIpComponent;