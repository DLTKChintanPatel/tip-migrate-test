// LINT_TAG BF3095951D47171D96686BA922853AB911E69A98AD72118DF2853D4002FCB4B0
'use strict';

import template from './fmeTypeVoidRevisionReassignment.html-modified.js';
import controller from './fmeTypeVoidRevisionReassignment.controller';

let fmeTypeVoidRevisionReassignmentComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeVoidRevisionReassignmentComponent;