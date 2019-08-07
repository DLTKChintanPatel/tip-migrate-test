// LINT_TAG EE47EC424AABA32663186381A8F70E06B4A2337D3A320CBBB05B6022F485A69A
'use strict';

import template from './loggedInUsersList.html!text';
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