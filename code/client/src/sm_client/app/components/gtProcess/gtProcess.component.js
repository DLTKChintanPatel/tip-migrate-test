// LINT_TAG 6880682838C72ECD980BF5BC5222A0B3607799D2E7EECD1A2E2164B0CC3E4AA1
'use strict';

import template from './gtProcess.html-modified.js';
import controller from './gtProcessState.controller';

let GtProcessComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default GtProcessComponent;
