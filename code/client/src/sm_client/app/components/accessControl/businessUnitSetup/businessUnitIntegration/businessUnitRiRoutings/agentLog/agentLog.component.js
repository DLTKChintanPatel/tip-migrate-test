// LINT_TAG 2F6D333C5EE48E7CA4FB41AE9DD554D6E8A0A8252534045B354D0AF9CBC76078
'use strict';

import template from './agentLog.html!text';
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