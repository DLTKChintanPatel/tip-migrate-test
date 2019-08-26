// LINT_TAG 741F52C05C131B620C8E77D2B4DB239B3822626681FDFD74BCACD1FAF30FCC3F
'use strict';

import template from './riWarningSchedule.html!text';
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