// LINT_TAG 97141F944BCE8D7ABCD6DEBD1D2486146C062F7AC456461500CA2DFDCF7DB5D3
'use strict';

import template from './apqEscalation.html-modified.js';
import controller from './apqEscalation.controller';

let apqEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqEscalationComponent;