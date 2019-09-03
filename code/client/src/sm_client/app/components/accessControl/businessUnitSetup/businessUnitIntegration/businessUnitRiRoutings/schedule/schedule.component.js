// LINT_TAG 147BA152B421B66A2DD034D4CB1826BEEE904E1599057008923ABE52E7FC7ECF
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