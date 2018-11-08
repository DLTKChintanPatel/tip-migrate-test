// LINT_TAG 6674CB6BCB5501232F84D90F334D93669DE19DB6B9526ECB4578C5A78DC89FE3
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