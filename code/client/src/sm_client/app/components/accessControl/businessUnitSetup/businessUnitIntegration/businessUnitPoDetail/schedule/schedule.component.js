// LINT_TAG EDAA87D05576E7AC639915021276EF099D60621BEB74FA7170AC03D0EB3A0DC7
'use strict';

import template from './schedule.html!text';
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