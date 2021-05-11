// LINT_TAG 324564AA4CF0A0CD7A78CCEA45449ECE488D640E581307323539B33E909A353D
'use strict';
import template from './rskPopUp.html!text';
import controller from './rskPopUp.controller';

let rskPopUpComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskPopUpComponent;