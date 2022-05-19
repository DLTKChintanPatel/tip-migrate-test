// LINT_TAG 7610F7E302741483D591407A426F311E859396D30A947DC11707390910083DDA
'use strict';
import template from './exportClassificationFormView.html-modified.js';
import controller from './exportClassificationFormView.controller';

let exportClassificationFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationFormViewComponent;
