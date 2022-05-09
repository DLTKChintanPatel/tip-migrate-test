'use strict';
import template from './gtType.html';
import controller from './gtTypeState.controller';

let gtTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtTypeComponent;