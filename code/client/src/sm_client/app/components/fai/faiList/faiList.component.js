'use strict';

import template from './faiList.html!text';
import controller from './faiList.controller';

let faiListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default faiListComponent;