// LINT_TAG 8DD20AD4BDFAC880DDE7EB89CEED1C38BECB1AF0399C54F53B3E12DC9F2BE2A
'use strict';
import template from './exportClassificationList.html!text';
import controller from './exportClassificationList.controller';

let exportClassificationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationListComponent;
