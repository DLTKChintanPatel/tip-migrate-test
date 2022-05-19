// LINT_TAG 632A9443D5AF3D7CCF54A2EA6E32CFEAFB3A152EA5ED85EDFE1F1A96A8A0EFAE
'use strict';

import template from './ipMainIdent.html-modified.js';
import controller from './ipMainIdent.controller';

let ipMainIdentComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipMainIdentComponent;
