// LINT_TAG 5B6D9120D4F79A02EACE98B8F2B67BEB88919B2CCABB67DAD7934960246B117E
'use strict';
import template from './dmAssociatedChildDocument.html!text';
import controller from './dmAssociatedChildDocument.controller';

let dmAssociatedChildDocumentComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmAssociatedChildDocumentComponent;