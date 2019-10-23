// LINT_TAG 365D35D901BD2C7D1B8EABDB9112C5DF13B239AD70DA2315562DC8425431DA16
'use strict';

import template from './caReportsToNcRelation.html!text';
import controller from './caReportsToNcRelation.controller';

let caReportsToNcRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsToNcRelationComponent;