// LINT_TAG CE1CBB0D846922C02AC6C8313F47B2468365A2FE51F065C0E396E68A9D102A2C
'use strict';

import template from './agentLog.html-modified.js';
import controller from './agentLog.controller';

let agentLogComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default agentLogComponent;