// LINT_TAG 17EEBDB43747D4AB5D1A0AADA9E7197244B7654E7F3BD791BFC0300558A6675E
'use strict';

import template from './cmVoidList.html-modified.js';
import controller from './cmVoidList.controller';

let cmVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmVoidListComponent;