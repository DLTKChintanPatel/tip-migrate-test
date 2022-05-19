// LINT_TAG 7098DE9D29D31F153240226CAF30034DED647897805434D158D1D88F09789356
'use strict';
import template from './endUsePartModelQuery.html-modified.js';
import controller from './endUsePartModelQuery.controller';

let endUsePartModelQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default endUsePartModelQueryComponent;
