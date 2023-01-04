// LINT_TAG 7BD81EFC1D4A52A4BA5AFE9F9DDE61DABC5FBE106DB44F1A6DD13775E197F9CD
'use strict';

import template from './inTransaction.html-modified.js';
import controller from './inTransaction.controller';

let inTransactionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default inTransactionComponent;