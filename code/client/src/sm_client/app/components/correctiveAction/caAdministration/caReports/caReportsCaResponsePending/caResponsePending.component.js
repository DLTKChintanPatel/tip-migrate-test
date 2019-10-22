// LINT_TAG 3396B9ADD13A00A34D224ABEEDF6D56840E611362242AE5DB6F8C0CDFA3B248B
'use strict';

import template from './caResponsePending.html!text';
import controller from './caResponsePending.controller';

let caResponsePendingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caResponsePendingComponent;
