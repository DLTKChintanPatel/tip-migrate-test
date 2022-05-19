// LINT_TAG FF5B512E6823F1E728F1360C59B9BBDF8679B33A269DC1FE32E409372D5922AF
'use strict';
import template from './assetRepairFormView.html-modified.js';
import controller from './assetRepairFormView.controller';

let assetRepairFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairFormViewComponent;
