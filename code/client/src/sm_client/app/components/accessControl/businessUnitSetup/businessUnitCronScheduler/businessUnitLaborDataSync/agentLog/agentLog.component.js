// LINT_TAG 54B66E0D78BA5F0DE20423D3281CF6FB66A84A8886169850CBDEDAB76E7A9D96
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