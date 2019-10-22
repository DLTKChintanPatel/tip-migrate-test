// LINT_TAG DBDB2E473AE9C4F58FC5180BAD18EE3E797BBA10533C05AF672E7AC2EA5F69B1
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
