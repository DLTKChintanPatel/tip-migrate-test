// LINT_TAG 4F0CEA6940508EBADA85719C013C778FD3519DAD6E7801C8FFF8B8AEADE7217D
'use strict';
import template from './woOpStepRel.html!text';
import controller from './woOpStepRel.controller';

let woOpStepRelComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default woOpStepRelComponent;
