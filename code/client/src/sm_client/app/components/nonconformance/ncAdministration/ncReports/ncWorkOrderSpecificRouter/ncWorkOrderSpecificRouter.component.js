// LINT_TAG B6C45AEDC49339395907BFD10A88F116F50414FF718E1BE480851BC639C52FEF
'use strict';

import template from './ncWorkOrderSpecificRouter.html-modified.js';
import controller from './ncWorkOrderSpecificRouter.controller';

let ncWorkOrderSpecificRouterComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncWorkOrderSpecificRouterComponent;