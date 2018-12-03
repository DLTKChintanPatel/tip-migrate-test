'use strict';
import template from './dmType.html!text';
import controller from './dmTypeState.controller';

let dmTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmTypeComponent;