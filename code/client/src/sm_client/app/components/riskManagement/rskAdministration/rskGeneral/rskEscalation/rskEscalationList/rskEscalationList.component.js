// LINT_TAG D1044B2E49A94ABE0A63C68D234FBDFDB3FF13A34B54FD86B767A5F99831CB98
'use strict';

import template from './rskEscalationList.html-modified.js';
import controller from './rskEscalationList.controller';

let rskEscalationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskEscalationListComponent;