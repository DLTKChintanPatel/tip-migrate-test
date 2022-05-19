// LINT_TAG A02AC0E530665F48DC57256EEC2B8CC16C0B0D118394E38E9C461B9458EA0F6A
'use strict';

import template from './cmTypeList.html-modified.js';
import controller from './cmTypeList.controller';

let cmTypeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeListComponent;