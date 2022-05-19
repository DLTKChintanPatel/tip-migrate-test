'use strict';

import template from './partGroupToCommonList.html-modified.js';
import controller from './partGroupToCommonList.controller';

let partGroupToCommonListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default partGroupToCommonListComponent;
