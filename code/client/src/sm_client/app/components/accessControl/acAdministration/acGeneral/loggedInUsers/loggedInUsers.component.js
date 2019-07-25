// LINT_TAG 43845FD7333F3D8D7D12088DA14B5C91E75C084B5FDCD19D889FE09291C18CA9
'use strict';

import template from './loggedInUsers.html!text';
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