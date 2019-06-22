'use strict';

import template from './faiInspect.html!text';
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
