// LINT_TAG EC3878D0EE390F76913576A8FB3E7E39FEAB2D9C0AC6F38D985F66C12EAE5CDD
'use strict';

import template from './rskEscalationResult.html!text';
import controller from './rskEscalationResult.controller';

let rskEscalationResultComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskEscalationResultComponent;