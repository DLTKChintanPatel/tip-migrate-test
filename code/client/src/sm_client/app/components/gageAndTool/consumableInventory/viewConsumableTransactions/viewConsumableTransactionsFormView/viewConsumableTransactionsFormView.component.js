// LINT_TAG E602CE1C1A9B57AE7BF3C5A321FB9D952F6F44F4C312A471866157200E980B26
'use strict';

import template from './viewConsumableTransactionsFormView.html-modified.js';
import controller from './viewConsumableTransactionsFormView.controller';

let viewConsumableTransactionsFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default viewConsumableTransactionsFormViewComponent;
