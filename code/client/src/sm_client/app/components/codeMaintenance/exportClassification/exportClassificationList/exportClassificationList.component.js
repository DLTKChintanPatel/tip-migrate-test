// LINT_TAG 43609F51F90B27EFC5BD0E1B6A35164B15BF2E09C9E2764414EB2213177203A0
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
