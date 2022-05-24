// LINT_TAG 324564AA4CF0A0CD7A78CCEA45449ECE488D640E581307323539B33E909A353D
'use strict';
import template from './caPopUp.html-modified.js';
import controller from './caPopUp.controller';

let caPopUpComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caPopUpComponent;