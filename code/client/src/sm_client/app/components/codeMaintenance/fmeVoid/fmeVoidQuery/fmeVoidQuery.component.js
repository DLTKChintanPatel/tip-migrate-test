// LINT_TAG 14A6973D26BBA8F2B731A842BC7CA6025C2C68B05985811A18876E2C014B1A32
'use strict';

import template from './fmeVoidQuery.html-modified.js';
import controller from './fmeVoidQuery.controller';

let fmeVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeVoidQueryComponent;