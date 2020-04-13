// LINT_TAG D0DE180E1C7B1191B63B4E00D6293F42341AF2611AE3C3CC49A901A39A4BD03
'use strict';
import controller from './woPriority.controller';
import template from './woPriority.html!text';

let woPriorityComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default woPriorityComponent;
