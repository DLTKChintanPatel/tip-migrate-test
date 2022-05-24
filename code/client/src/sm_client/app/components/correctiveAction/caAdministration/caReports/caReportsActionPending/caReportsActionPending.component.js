// LINT_TAG E9AF83C4D0CF2E9DD23E4E5FDD92F16E1E8D742A0CA35057B44B217FB32FB140
'use strict';

import template from './caReportsActionPending.html-modified.js';
import controller from './caReportsActionPending.controller';

let caReportsActionPendingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsActionPendingComponent;
