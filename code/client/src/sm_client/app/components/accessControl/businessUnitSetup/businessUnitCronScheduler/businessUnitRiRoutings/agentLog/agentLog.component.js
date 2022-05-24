// LINT_TAG 2A6B93F65A5E5E4307E370723665396286CACDE7AB033EB54E68963FB77FD4F6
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