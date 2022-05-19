// LINT_TAG 97E37879931C0C332F0806166A19AFB4631D4C7637A738F45F842E3FCA5909BC
'use strict';

import template from './viewConsumableTransactionsQuery.html-modified.js';
import controller from './viewConsumableTransactionsQuery.controller';

let viewConsumableTransactionsQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default viewConsumableTransactionsQueryComponent;
