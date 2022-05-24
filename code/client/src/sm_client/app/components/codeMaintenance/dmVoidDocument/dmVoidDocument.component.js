// LINT_TAG CBD590B922E07B2BE7AD971B7D0120A9882A63F89AFCA1CF1B66F3E822CFE300
'use strict';
import template from './dmVoidDocument.html-modified.js';
import controller from './dmVoidDocumentState.controller';

let dmVoidDocumentComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmVoidDocumentComponent;