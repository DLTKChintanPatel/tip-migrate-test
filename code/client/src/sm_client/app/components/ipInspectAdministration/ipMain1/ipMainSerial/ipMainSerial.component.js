// LINT_TAG CAD2C7C448E9F135E15024865135C7191ED1879198655B5FFB717EC534EA9C82
'use strict';

import template from './ipMainSerial.html-modified.js';
import controller from './ipMainSerial.controller';

let ipMainSerialComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipMainSerialComponent;