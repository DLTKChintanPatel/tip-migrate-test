// LINT_TAG 52733D54EE367D0442CD0D1EEE8932CB4132CAB3A87A85A5A6FE552DDD3B3CA1
'use strict';

import template from './caReportsHistory.html!text';
import controller from './caReportsHistory.controller';

let caReportsHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsHistoryComponent;
