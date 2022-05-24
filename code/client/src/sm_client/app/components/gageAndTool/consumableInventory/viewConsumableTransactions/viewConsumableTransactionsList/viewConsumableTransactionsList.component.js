// LINT_TAG E8469D9E4B8AFE27036F60CAED7413E07255D0F2407631192975F91708015026
'use strict';

import template from './viewConsumableTransactionsList.html-modified.js';
import controller from './viewConsumableTransactionsList.controller';

let viewConsumableTransactionsListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default viewConsumableTransactionsListComponent;
