// LINT_TAG 3451E83DC5B07EEB3F45A778A16F888F28063038885B6E07ABD1330614D31DE2
'use strict';

import template from './apqType.html-modified.js';
import controller from './apqTypeState.controller';

let apqTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeComponent;