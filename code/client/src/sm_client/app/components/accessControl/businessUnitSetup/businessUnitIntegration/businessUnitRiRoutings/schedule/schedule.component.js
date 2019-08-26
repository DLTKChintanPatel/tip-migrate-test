// LINT_TAG E433B52DEEBB367A664A9793CC6EE26F9DF168D6AD60140FF05844C622CDF2DD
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