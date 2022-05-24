// LINT_TAG 10510FE9357267ED19E0C7B1AB18A4F42EBA49154CBEE97667677043189B226B
'use strict';

import template from './cmVoidQuery.html-modified.js';
import controller from './cmVoidQuery.controller';

let cmVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmVoidQueryComponent;