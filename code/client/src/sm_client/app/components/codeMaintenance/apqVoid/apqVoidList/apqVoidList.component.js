// LINT_TAG A9FBD896163C0FB2EA8B653958807E637A9B6C257B30F8037374DB2D2E752B07
'use strict';

import template from './apqVoidList.html!text';
import controller from './apqVoidList.controller';

let apqVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidListComponent;