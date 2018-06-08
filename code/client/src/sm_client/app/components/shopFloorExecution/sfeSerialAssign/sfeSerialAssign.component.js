'use strict';
import template from './sfeSerialAssign.html!text';
import controller from './sfeSerialAssign.controller';

let sfeSerialAssignComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeSerialAssignComponent;
