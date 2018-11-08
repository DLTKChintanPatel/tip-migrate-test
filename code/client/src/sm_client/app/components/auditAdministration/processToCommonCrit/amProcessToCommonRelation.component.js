// LINT_TAG 5AEBD6AE2C59D1F9E81F392726A4C9A81206577F56A93D789004E9D52A37A51
'use strict';

import template from './amProcessToCommonRelation.html!text';
import controller from './amProcessToCommonRelationState.controller';

let amProcessToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amProcessToCommonRelationComponent;