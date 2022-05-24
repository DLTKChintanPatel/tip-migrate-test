// LINT_TAG D950A724CB7F375F079E1A060FEEA1B470FEC648DC70FA1BB82CB958227AC7D
'use strict';
import template from './dmAssociatedChildDocument.html-modified.js';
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