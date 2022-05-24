// LINT_TAG 8D21ED56782DBEEF1A7F148C52EC1AB8CE6C75779F7DB6B5CE32EB0EB3924F5B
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