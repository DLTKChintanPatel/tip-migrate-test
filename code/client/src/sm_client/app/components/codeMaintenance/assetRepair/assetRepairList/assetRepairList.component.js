// LINT_TAG 7808ADFE267EA8CA333B0DD6810BA9CC60451D554714AA45EE08DC2E8DCF93BB
'use strict';
import template from './assetRepairList.html-modified.js';
import controller from './assetRepairList.controller';

let assetRepairListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairListComponent;
