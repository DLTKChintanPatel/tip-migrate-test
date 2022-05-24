// LINT_TAG 4E25CF8D9BB21ED1CAB2A57FC42A0BED01AB3341D72BD8ED0492D950E16B11C2
'use strict';

import template from './amPassFailCode.html-modified.js';
import controller from './amPassFailCodeState.controller';

let amPassFailCodeComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeComponent;