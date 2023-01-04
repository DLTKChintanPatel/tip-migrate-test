// LINT_TAG D86C9E64136FC25FD054AFCC43B9EA29BAC4FCE15EB6FA7A532EE212D2AAE8CD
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