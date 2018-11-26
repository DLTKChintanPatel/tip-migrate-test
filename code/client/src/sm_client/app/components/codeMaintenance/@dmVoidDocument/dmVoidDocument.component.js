// LINT_TAG F4B23A12C6F48EEBFB4245CF13BB63ADFCA379206F85B385D7C3AB5E4C9076F1
'use strict';
import template from './dmVoidDocument.html!text';
import controller from './dmVoidDocumentState.controller';

let DMVoidDocumentComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default DMVoidDocumentComponent;