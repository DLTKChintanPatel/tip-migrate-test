// LINT_TAG 43255E01BE243ADB07F8A9DB47B29DD86E1052467240616EA4E6745E0E15F40C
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