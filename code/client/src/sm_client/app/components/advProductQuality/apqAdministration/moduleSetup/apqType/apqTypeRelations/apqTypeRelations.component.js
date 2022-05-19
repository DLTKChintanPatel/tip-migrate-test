// LINT_TAG 78042D1B56874F464998A7C39576BDCEDEBC940E0F480A3099971CB163FF6934
'use strict';

import template from './apqTypeRelations.html-modified.js';
import controller from './apqTypeRelations.controller';

let apqTypeRelationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeRelationsComponent;