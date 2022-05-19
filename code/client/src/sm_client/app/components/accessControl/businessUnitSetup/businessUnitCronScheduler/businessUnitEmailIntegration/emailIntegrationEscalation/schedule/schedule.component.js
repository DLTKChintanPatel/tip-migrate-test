// LINT_TAG 70D5A9DCCEBC03CB9B8EEBB6FF4FFE050A6109DB69956AC1AC6472FEF05582D3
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