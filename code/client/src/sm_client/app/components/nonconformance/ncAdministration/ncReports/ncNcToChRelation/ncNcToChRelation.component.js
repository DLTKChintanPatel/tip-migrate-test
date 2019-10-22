// LINT_TAG F1B2833A5D508D13B01E2CFE3FEE374279F842B6D9BCFFDF602DCB9B7BEEB181
'use strict';

import template from './ncNcToChRelation.html!text';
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