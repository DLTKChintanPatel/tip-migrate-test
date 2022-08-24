// LINT_TAG 82F45EA567A1951296D629EE00B36666A92F53C6FFA159336AF957945209D2CC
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