// LINT_TAG 9C1B90EE15DAB7987B5F05ADAACBB6C7A0866A314C6F22684B3479E72455F7E3
'use strict';
import template from './chEscalation.html!text';
import controller from './chEscalation.controller';

let chEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chEscalationComponent;