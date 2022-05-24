// LINT_TAG 77BF8DFBB0F4D24BB680B270E778068EF3D92446A2F7CD449177FF6B91722411
'use strict';
import template from './apqIdentification.html-modified.js';
import controller from './apqIdentification.controller';

let apqIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqIdentificationComponent;
