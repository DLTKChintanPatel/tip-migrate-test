// LINT_TAG 4DBD675ED862C107FF51AE719ED1F3D146C3658A6E9DFBE5FE2D2BC0E48B389
'use strict';
import template from './rskTypeRelCaType.html-modified.js';
import controller from './rskTypeRelCaType.controller';

let rskTypeRelCaTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelCaTypeComponent;