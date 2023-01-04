// LINT_TAG DDD5DAE4051348F2EF8258D927F4860370D9767CE2DD8B9BF22C5A5FDD33B7F3
'use strict';

import template from './apqEscalationQuery.html-modified.js';
import controller from './apqEscalationQuery.controller';

let apqEscalationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqEscalationQueryComponent;