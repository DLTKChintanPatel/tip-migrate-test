// LINT_TAG 7BF324597A4F06CC592B07EB114A660B4815081A6D54CD0AF15FEECD51F71D5
'use strict';

import template from './maintainence.html!text';
import controller from './maintainence.controller';

let maintainenceComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default maintainenceComponent;