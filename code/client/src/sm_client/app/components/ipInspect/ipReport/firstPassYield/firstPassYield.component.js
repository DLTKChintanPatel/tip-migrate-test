// LINT_TAG 91D643760F32C8F0EE8C3B003047493B40361BCAD5CCE3A9C06A15DF4A1C1C6F
'use strict';

import template from './firstPassYield.html-modified.js';
import controller from './firstPassYield.controller';

let FirstPassYieldComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default FirstPassYieldComponent;
