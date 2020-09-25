// LINT_TAG 9EF6A5B2D87B9249FA4F01D7C7F60168F5BA80B970479EB910C8EB8241B9F776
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
