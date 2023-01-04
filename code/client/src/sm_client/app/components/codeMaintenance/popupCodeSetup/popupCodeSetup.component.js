// LINT_TAG 715050297AC39414D6598DFCA5617675747622F7555460B01975013EA707ED7C
'use strict';
import template from './popupCodeSetup.html-modified.js';
import controller from './popupCodeSetup.controller';

let PopupCodeSetupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default PopupCodeSetupComponent;