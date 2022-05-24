// LINT_TAG 9B60B8208FA9AF6C5BAB35D270E16D4B46C043870BEEB5C065E76A6B0C4CE6DC
'use strict';

import template from './assetFamilyFormView.html-modified.js';
import controller from './assetFamilyFormView.controller';

let assetFamilyFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetFamilyFormViewComponent;
