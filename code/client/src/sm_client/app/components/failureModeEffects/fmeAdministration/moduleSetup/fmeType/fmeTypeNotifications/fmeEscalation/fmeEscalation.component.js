// LINT_TAG 287F1DB76A732B145CAF4DFAD093DB40CC344BB4AD2D6444618FA7D5BFA0033
'use strict';

import template from './fmeEscalation.html-modified.js';
import controller from './fmeEscalation.controller';

let fmeEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeEscalationComponent;