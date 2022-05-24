// LINT_TAG A9AF220C5B8D6C87F9AAFC25A20EE1CF66AE47F091F4B84CA70E56615C0B607D
'use strict';
import template from './chPareto.html-modified.js';
import controller from './chPareto.controller';

let chParetoComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chParetoComponent;
