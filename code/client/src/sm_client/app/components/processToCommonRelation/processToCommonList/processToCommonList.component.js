'use strict';

import template from './processToCommonList.html-modified.js';
import controller from './processToCommonList.controller';

let processToCommonListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default processToCommonListComponent;
