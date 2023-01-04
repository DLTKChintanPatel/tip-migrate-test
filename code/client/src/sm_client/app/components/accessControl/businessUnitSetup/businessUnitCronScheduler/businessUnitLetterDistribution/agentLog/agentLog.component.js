// LINT_TAG 36676693F27AA7F112CDECB8E38D9D40845F20B43CC87A72EF6B89E8FFC0E465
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