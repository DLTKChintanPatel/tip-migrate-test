// LINT_TAG 539CCE14E1353146B082DC3E2AC7D12D19130A79FEE9595DFD77ED03633C1F24
'use strict';

import template from './caResponsePending.html-modified.js';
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
