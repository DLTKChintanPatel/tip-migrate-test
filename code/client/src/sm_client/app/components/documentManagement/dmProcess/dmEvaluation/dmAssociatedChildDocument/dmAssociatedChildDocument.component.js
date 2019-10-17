// LINT_TAG 6BA7F13631B30BBC098E3E40BA71F37B7755D234E57BDC0F109D258C59B83D81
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