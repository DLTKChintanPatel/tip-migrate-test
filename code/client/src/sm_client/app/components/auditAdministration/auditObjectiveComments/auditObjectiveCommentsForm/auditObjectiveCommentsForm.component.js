// LINT_TAG 2E8889CB15F41127959D1878A737A3293349B0689A85D11C02A168FC5E740BB2
'use strict';

import template from './auditObjectiveCommentsForm.html-modified.js';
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