// LINT_TAG 785BAEDDE6C83BEA27739479A0D4D966E9A648D09D6A223B5DD69AE76AC2ED1D
'use strict';
import template from './caEscalation.html-modified.js';
import controller from './caEscalationState.controller';

let caEscalationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caEscalationComponent;