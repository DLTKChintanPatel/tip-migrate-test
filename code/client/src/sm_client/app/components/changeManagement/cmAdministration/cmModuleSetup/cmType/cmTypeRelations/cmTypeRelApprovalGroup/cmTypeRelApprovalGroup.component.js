// LINT_TAG 4E8738119FA49C78877F2077C8E0BE19229C650BE96B9ED2C26BDB14ACB12800
'use strict';

import template from './cmTypeRelApprovalGroup.html!text';
import controller from './cmTypeRelApprovalGroup.controller';

let cmTypeRelApprovalGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelApprovalGroupComponent;