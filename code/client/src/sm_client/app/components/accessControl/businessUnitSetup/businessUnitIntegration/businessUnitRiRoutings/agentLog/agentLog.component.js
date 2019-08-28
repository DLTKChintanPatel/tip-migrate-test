// LINT_TAG 3F5500A29792BD1D72454A831AF9D12843317A16718A66391B51E90DC9C3D77B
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