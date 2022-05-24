// LINT_TAG BB369383988BC4912BC9383B315E9E829CBF1B3175578711EEDA3EB824166886
'use strict';

import template from './auditObjectiveCommentsQuery.html-modified.js';
import controller from './auditObjectiveCommentsQuery.controller';

let auditObjectiveCommentsQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsQueryComponent;