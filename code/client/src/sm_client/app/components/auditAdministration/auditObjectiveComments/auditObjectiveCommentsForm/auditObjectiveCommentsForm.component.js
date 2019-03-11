// LINT_TAG C287CB060302F144872FB848624062BD41F3035290AE728E76650A9E627A6CA4
'use strict';

import template from './auditObjectiveCommentsForm.html!text';
import controller from './auditObjectiveCommentsForm.controller';

let auditObjectiveCommentsFormComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsFormComponent;