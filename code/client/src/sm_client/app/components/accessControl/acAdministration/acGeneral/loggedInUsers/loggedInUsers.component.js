// LINT_TAG F2F0776E734D5C9CFE43F800F235D39A7C74BA2F2DBAA6ECC5C03C89A667E46
'use strict';

import template from './loggedInUsers.html-modified.js';
import controller from './loggedInUsersState.controller';

let loggedInUsersComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default loggedInUsersComponent;