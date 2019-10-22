// LINT_TAG EFDD02BB6F3EB5ED5064349F6619B07B044D96DFEF3182B60A27F53DAC98F11D

'use strict';

import template from './ncReportsHistory.html!text';
import controller from './ncReportsHistory.controller';

let ncReportsHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsHistoryComponent;