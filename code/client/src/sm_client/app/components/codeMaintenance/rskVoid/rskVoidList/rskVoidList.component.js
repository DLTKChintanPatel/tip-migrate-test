// LINT_TAG 720B8EB6A71875653BAC11A4CB8B98A581F795C9885F2B4FC7A70082F232B880
'use strict';

import template from './rskVoidList.html-modified.js';
import controller from './rskVoidList.controller';

let rskVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskVoidListComponent;