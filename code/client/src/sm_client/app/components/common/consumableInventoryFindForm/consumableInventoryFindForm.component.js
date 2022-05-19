// LINT_TAG 3EEFDA3391D1E45D02136D03C66E5E970DF0AECFC6B4496668A922A5AB0F72C3
'use strict';

import template from './consumableInventoryFindForm.html-modified.js';
import controller from './consumableInventoryFindForm.controller';

let consumableInventoryFindFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default consumableInventoryFindFormComponent;
