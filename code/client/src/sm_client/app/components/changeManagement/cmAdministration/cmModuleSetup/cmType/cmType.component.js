// LINT_TAG AEBD8AC9EDB7AAFEDD751FC073CF03885016259A84242E0B67FD49A913C0AD51
'use strict';

import template from './cmType.html-modified.js';
import controller from './cmTypeState.controller';

let cmTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeComponent;
