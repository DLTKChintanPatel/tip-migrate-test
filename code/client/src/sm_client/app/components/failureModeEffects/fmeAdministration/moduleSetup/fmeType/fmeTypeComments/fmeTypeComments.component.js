// LINT_TAG 6A74AB25986137F2BCA479938235ADFD4ED1B3CA972FD251930C1536713E9B0C
'use strict';

import template from './fmeTypeComments.html-modified.js';
import controller from './fmeTypeComments.controller';

let fmeTypeCommentsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeCommentsComponent;