// LINT_TAG 74AA226A88A3B10DADFD110581AD598E2CCA8D487712C00585AFA53645D33C68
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