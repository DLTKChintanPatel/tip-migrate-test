// LINT_TAG BB9E4B187F94B244CF6C15254224460F1A412EC2EA342AEF8A7308B79663EC0F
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