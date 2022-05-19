// LINT_TAG F30E1D41F3D2045C200C52EE04F577B16F3813FEB12098FD8BA3BC34A89FA27E

'use strict';

import template from './ncReportsHistory.html-modified.js';
import controller from './ncReportsHistory.controller';

let ncReportsHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsHistoryComponent;