// LINT_TAG 4B320A266056F4CF1D1635B14A1F1399887E5358EB43EC107E9420869C3D7747
'use strict';

import template from './consumableItemFindForm.html-modified.js';
import controller from './consumableItemFindForm.controller';

let consumableItemFindFormComponent = function() {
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

export default consumableItemFindFormComponent;
