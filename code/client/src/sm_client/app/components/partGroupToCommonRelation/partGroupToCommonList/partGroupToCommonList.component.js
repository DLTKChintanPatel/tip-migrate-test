'use strict';

import template from './partGroupToCommonList.html';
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
