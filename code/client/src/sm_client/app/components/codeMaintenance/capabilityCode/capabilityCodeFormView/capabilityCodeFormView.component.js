'use strict';
import template from './capabilityCodeFormView.html';
import controller from './capabilityCodeFormView.controller';

let capabilityCodeFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default capabilityCodeFormViewComponent;