'use strict';
import template from './rskProcessing.html!text';
import controller from './rskProcessing.controller';

let rskProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessingComponent;