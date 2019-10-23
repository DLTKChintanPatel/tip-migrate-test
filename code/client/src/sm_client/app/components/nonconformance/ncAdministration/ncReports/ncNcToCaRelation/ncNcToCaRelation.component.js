// LINT_TAG 4C5EF68C7A79E2F7DDDE6D2F5010A42A6FE2A89941EE9AFDB6BC7408C4D6FA74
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