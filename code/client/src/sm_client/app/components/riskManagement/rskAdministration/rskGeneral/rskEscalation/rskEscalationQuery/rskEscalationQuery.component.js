// LINT_TAG CAFB2EA9FD4422C82AF1BA5609FC6092FD11A5BCD0C0C190B996EB5875201DDB
'use strict';

import template from './rskEscalationQuery.html-modified.js';
import controller from './rskEscalationQuery.controller';

let rskEscalationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskEscalationQueryComponent;