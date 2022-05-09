'use strict';

import template from './faiInspect.html';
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
