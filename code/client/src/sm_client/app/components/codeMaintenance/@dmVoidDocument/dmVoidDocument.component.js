// LINT_TAG D0F63FCCBEFD9C02875CEACCA60C0B9135DE97D627FA2A4198EEA29A5A3F1D4A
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