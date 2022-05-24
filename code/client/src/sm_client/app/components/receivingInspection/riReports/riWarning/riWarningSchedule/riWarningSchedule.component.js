// LINT_TAG 367CF676CB4743F32F8C557FE7AA50882D66DAE4D8EBB484A913315E6FA57C1C
'use strict';

import template from './riWarningSchedule.html-modified.js';
import controller from './riWarningSchedule.controller';

let riWarningScheduleComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riWarningScheduleComponent;