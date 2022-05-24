// LINT_TAG 4F4F86385D16749D6FA70256ACAC840B5334DDFAF112132EE6B0CC7BA0766510
'use strict';

import template from './ipMainList.html-modified.js';
import controller from './ipMainList.controller';

let ipMainListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipMainListComponent;
