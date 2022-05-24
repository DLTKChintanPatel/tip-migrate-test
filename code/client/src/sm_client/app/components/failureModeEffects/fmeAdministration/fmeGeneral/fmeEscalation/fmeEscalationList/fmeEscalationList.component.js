// LINT_TAG D941010FAC890BDA037E39F1406F8A86531CACAA157E241ADEEABEB6E2CAA58E
'use strict';

import template from './fmeEscalationList.html-modified.js';
import controller from './fmeEscalationList.controller';

let fmeEscalationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeEscalationListComponent;