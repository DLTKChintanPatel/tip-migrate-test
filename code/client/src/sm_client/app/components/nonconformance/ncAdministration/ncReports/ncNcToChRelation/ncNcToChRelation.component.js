// LINT_TAG CEBDE44BB398B658035C974BA777A26CBD2F128A820CA2B0274DF38E2162FDE1
'use strict';

import template from './ncNcToChRelation.html-modified.js';
import controller from './ncNcToChRelation.controller';

let ncNcToChRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncNcToChRelationComponent;