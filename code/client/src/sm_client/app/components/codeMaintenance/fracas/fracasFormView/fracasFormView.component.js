'use strict';
import template from './fracasFormView.html';
import controller from './fracasFormView.controller';

let fracasFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasFormViewComponent;
