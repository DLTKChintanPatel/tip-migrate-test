// LINT_TAG 855057D65BAB2E10F4434B82692B9EA122BDCFAD5F91722B99880517E66D7B53
'use strict';

import template from './amEscalationForm.html-modified.js';
import controller from './amEscalationForm.controller';

let amEscalationFormComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amEscalationFormComponent;