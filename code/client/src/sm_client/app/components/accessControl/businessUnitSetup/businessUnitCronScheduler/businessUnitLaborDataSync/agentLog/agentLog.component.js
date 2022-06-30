// LINT_TAG B23DA8854792008AB8B2F2972BAB23F121CB56B8DC16F9C8F99235E49AE4A07D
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