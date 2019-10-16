// LINT_TAG 7A48C9DA323BEDD6A9D8E52C99ED689397AAEA30F71C3C777158BFFD696716DE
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