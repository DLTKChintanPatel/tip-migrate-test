// LINT_TAG A5CDE076D58FBAD91E86B8B7E1791A5892D79627877CC6AB7BF7E4F233FA1108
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