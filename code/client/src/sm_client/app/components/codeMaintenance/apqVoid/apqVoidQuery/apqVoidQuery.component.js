// LINT_TAG 2E2BDBB40356526F3026281AAF35DDBFEB2D78A64BE3FED432139F9F1DD619FD
'use strict';

import template from './apqVoidQuery.html!text';
import controller from './apqVoidQuery.controller';

let apqVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidQueryComponent;