// LINT_TAG D26E23102928838AD7F7CEBD6CB941E6E59C276FAE71B6E4426AB6AFA51D1C3A
'use strict';
import template from './chLetter.html-modified.js';
import controller from './chLetter.controller';

let chLetterComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chLetterComponent;
