// LINT_TAG D35CB60C7B64E41981917089AA0A3089A1D87C6D545609282447D29BAB327773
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