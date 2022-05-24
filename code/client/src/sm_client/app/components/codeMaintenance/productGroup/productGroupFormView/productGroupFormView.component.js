// LINT_TAG 5EDE5FB8559ACF3973263B708E6444051149975FF4CE675A7003E0F0161524D3
'use strict';
import template from './productGroupFormView.html-modified.js';
import controller from './productGroupFormView.controller';

let productGroupFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupFormViewComponent;
