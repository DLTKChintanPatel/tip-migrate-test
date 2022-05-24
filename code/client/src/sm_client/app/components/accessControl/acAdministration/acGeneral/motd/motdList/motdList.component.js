// LINT_TAG C9839FDAD525DC69505FDB79DBE9023ED4F33D84A2CB1666FD1B627CA47323A2
'use strict';

import template from './motdList.html-modified.js';
import controller from './motdList.controller';

let motdListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default motdListComponent;