// LINT_TAG E4F68B0042DCEE5903A57A7B70EF5821166982E2850FAF236BE057CC0556A499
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
