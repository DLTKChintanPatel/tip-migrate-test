// LINT_TAG 71360CB0635578C410BA517960BEA6E0E93CF378429616B1EBC3D3B4F3ABCC44
'use strict';
import template from './preventionControlList.html-modified.js';
import controller from './preventionControlList.controller';

let preventionControlListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default preventionControlListComponent;
