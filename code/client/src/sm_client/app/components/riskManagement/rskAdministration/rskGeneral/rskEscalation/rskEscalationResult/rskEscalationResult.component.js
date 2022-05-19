// LINT_TAG C0D1AB56E9FF1C1D09CD735126576D6F51CF6DE5098CBA41D8F78A5F7C06C5B7
'use strict';

import template from './rskEscalationResult.html-modified.js';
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