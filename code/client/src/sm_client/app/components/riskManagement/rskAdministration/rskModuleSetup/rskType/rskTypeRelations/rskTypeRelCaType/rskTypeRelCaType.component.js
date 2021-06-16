'use strict';
import template from './rskTypeRelCaType.html!text';
import controller from './rskTypeRelCaType.controller';

let rskTypeRelCaTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelCaTypeComponent;