// LINT_TAG B7A941C25EA2A273C54D9EBBA1A5B2B1E458255EA39A69E362485041977E073C
'use strict';
import template from './changePriorityFormView.html-modified.js';
import controller from './changePriorityFormView.controller';

let changePriorityFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changePriorityFormViewComponent;
