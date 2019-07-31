// LINT_TAG 5D09845F5C6320D8D379AE11EEBBAFD2B7C344886EB4BD3A589D22A6DD7DF694
'use strict';

import template from './gtCalibrationSchedule.html!text';
import controller from './gtCalibrationSchedule.controller';

let gtCalibrationScheduleComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtCalibrationScheduleComponent;