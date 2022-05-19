// LINT_TAG C83D52C70E16A5CB0E1C611496CB9559A8D3ED32FD83B3C3C669238C723CA08F
'use strict';

import template from './auditObjectiveCommentsList.html-modified.js';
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