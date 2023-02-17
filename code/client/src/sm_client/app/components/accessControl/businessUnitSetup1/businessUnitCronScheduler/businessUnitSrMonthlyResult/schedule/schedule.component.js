// LINT_TAG FD70ED8CBBD078CF56EAD1AE8122A4C2799C42285EFD0CA23A5B1B906CFAF609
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