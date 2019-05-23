// LINT_TAG A6856BE93072BCFD6D6911FD54CCBA36FAA2ECFC57AE25E1FCB2AA9BFE9E3993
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