// LINT_TAG B59A8572BC57CF77301FC28B0085EC750F519EA2180406094EAC17BC5EECBD2B
'use strict';

import template from './fmeTypeRelations.html-modified.js';
import controller from './fmeTypeRelations.controller';

let fmeTypeRelationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeRelationsComponent;