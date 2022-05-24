// LINT_TAG C5208C3517D540883963CD6C349414DB1865135F1562A0412F4F26C1BCB9F78B
'use strict';

import template from './cmVoidForm.html-modified.js';
import controller from './cmVoidForm.controller';

let cmVoidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmVoidFormComponent;