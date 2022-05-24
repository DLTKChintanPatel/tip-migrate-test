// LINT_TAG F3B948EA1D4DF7AB9FA8915AA3FA081F2B08EF502C83A3F83D49849B97C97BE3
'use strict';

import template from './amPassFailCodeQuery.html-modified.js';
import controller from './amPassFailCodeQuery.controller';

let amPassFailCodeQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeQueryComponent;