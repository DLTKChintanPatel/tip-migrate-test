'use strict';

import template from './faiInspect.html-modified.js';
import controller from './faiInspect.controller';

let faiInspectComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default faiInspectComponent;
