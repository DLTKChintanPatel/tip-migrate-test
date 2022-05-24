// LINT_TAG 385A70A7578F6082AC7F21D5EF09098A64778167842AF36483BC36B09AC368E8
'use strict';
import template from './gageRR.html-modified.js';
import controller from './gageRRState.controller';

let gageRRComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gageRRComponent;
