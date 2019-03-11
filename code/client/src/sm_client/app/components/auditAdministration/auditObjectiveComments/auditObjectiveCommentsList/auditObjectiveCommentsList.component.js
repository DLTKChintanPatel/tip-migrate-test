// LINT_TAG 6DAC2FB1DB5CCE4D1B8B7CE07C4BAAE264A1E23AE5324177064BA7A3E6D06D30
'use strict';

import template from './auditObjectiveCommentsList.html!text';
import controller from './auditObjectiveCommentsList.controller';

let auditObjectiveCommentsListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsListComponent;