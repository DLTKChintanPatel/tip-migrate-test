'use strict';

import template from './faiQuery.html-modified.js';
import controller from './faiQuery.controller';

let faiQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default faiQueryComponent;
