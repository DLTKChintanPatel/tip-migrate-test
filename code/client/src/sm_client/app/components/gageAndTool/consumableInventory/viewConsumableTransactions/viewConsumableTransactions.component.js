// LINT_TAG EAAC828433C7EF73B70FAF7FF9D8751C13203859232A5B51717A43CA3CB540EE
'use strict';

import template from './viewConsumableTransactions.html-modified.js';
import controller from './viewConsumableTransactionsState.controller';

let viewConsumableTransactionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default viewConsumableTransactionsComponent;