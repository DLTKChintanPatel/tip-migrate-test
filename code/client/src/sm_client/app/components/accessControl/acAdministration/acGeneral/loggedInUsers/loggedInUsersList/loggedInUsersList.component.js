// LINT_TAG 926A5C10BD465C72763F4819B3835EDC0AFC2C346370088EFBBF2815393DA1C7
'use strict';

import template from './loggedInUsersList.html-modified.js';
import controller from './loggedInUsersList.controller';

let loggedInUsersListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default loggedInUsersListComponent;