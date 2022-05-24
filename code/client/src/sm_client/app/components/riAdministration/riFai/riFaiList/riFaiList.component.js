// LINT_TAG A4194457536D59713226C3567644A5CFEFDCA899192CA967591803DA1492AA70
'use strict';

import template from './riFaiList.html-modified.js';
import controller from './riFaiList.controller';

let riFaiListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riFaiListComponent;