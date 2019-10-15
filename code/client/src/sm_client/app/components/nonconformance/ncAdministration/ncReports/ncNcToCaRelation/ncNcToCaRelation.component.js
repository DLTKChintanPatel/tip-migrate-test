// LINT_TAG E09550F3CB2D8B3DDA68F33E0A4659D184B5ADD5526AFE320B3A206D5A8D3EC6
'use strict';

import template from './ncNcToCaRelation.html!text';
import controller from './ncNcToCaRelation.controller';

let ncNcToCaRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncNcToCaRelationComponent;