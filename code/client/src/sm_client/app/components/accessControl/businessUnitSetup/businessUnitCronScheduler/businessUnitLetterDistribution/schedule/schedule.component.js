// LINT_TAG DD466ECFBDF8B7871E01046796E1EBA6E22C2CBE2F9FF66D0F575A389AC44425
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