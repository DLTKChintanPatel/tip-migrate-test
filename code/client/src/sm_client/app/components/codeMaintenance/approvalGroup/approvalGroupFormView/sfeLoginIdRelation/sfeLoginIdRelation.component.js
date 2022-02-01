'use strict';

import template from './sfeLoginIdRelation.html!text';
import controller from './sfeLoginIdRelation.controller';

let sfeLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeLoginIdRelationComponent;