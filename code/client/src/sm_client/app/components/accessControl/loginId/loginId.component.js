// LINT_TAG ED38DD2870B22CC9974E542A2D099AADCDEAAC2262A353954020251DBEF3D1DD
'use strict';
import template from './loginId.html-modified.js';
import controller from './loginIdState.controller';

let loginIdComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default loginIdComponent;