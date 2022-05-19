// LINT_TAG 88D0C9689166A0D6AAA25A196E59B713034D32C12FB65DB832A31514FE444949
'use strict';

import template from './qualitativeIndicator.html-modified.js';
import controller from './qualitativeIndicator.controller';

let qualitativeIndicatorComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default qualitativeIndicatorComponent;
