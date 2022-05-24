// LINT_TAG D541FAE3531ADEF6AE9500E1FF9B1D6101E1D7E7D74432A140F6C894E1639FD4
'use strict';

import template from './riFai.html-modified.js';
import controller from './riFaiState.controller';

let RiFaiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RiFaiComponent;
