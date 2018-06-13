'use strict';
import template from './tcManageIndentureConfig.html!text';
import controller from './tcManageIndentureConfig.controller';

let tcManageIndentureConfigComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureConfigComponent;