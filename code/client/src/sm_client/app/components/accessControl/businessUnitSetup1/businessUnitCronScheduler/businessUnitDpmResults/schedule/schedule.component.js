// LINT_TAG 9C2373EFBAE788E0CF509BBE254B7A7ADA75D22B97B899CDF5A3938CDF331D07
'use strict';

import template from './schedule.html-modified.js';
import controller from './schedule.controller';

let scheduleComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default scheduleComponent;