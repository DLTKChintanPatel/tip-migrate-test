// LINT_TAG ABB743064E7B87091895AFF00FC538C9E8BE229B6C74E754CD9652037B523B92
'use strict';

import template from './auditObjectiveComments.html!text';
import controller from './auditObjectiveCommentsState.controller';

let auditObjectiveCommentsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsComponent;