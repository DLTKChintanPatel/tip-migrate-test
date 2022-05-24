// LINT_TAG 6B08BD62D0082B2DC66F592A7EA8D84A3F1D848724DDBF08799C71D984D24EBA
'use strict';
import template from './apqProcessing.html-modified.js';
import controller from './apqProcessing.controller';

let apqProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqProcessingComponent;
