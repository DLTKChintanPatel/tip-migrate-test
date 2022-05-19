// LINT_TAG 33927277A35220A428C4360A2C57632EA9BD62B93F9F650E26B028AE7EBF0371
'use strict';

import template from './gtReprintReceipts.html-modified.js';
import controller from './gtReprintReceipts.controller';

let gtReprintReceiptsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtReprintReceiptsComponent;