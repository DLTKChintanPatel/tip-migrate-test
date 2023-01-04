// LINT_TAG 58276B3C778A80736E2520EDF33BC8A22BDF56AB8CEE130B393EE1951656BC40
'use strict';

import template from './cmTypeRelations.html-modified.js';
import controller from './cmTypeRelations.controller';

let cmTypeRelationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelationsComponent;