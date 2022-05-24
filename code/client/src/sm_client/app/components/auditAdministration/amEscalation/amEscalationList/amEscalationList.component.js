// LINT_TAG FC4BD3F1D4DA59486B293EB9E1DF4B03E8CFB55F97B0CEAB5A9B876D8462ADF4
'use strict';

import template from './amEscalationList.html-modified.js';
import controller from './amEscalationList.controller';

let amEscalationListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amEscalationListComponent;