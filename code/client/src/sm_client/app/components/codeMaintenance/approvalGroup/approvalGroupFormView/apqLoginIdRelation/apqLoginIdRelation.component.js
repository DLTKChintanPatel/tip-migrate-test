// LINT_TAG 7E0EF7F0D0724E97C596ED2114CD3B499C2858293BFC9ADE02578EC4CBE0402C
'use strict';

import template from './apqLoginIdRelation.html!text';
import controller from './apqLoginIdRelation.controller';

let apqLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqLoginIdRelationComponent;
