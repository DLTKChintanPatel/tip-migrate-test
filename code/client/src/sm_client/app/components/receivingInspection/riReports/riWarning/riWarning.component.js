// LINT_TAG 49F607452F25045E690A06916D3B1B331C2F15B9C42D8EB3D4FD123C382F1F8E
'use strict';

import template from './riWarning.html-modified.js';
import controller from './riWarningState.controller';

let riWarningComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riWarningComponent;