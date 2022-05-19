// LINT_TAG 3830615FC1186CDEAAD5A2539F07810B3974FDC772297AFC787CBF9035645269
'use strict';
import template from './cmVoid.html-modified.js';
import controller from './cmVoidState.controller';

let CmVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default CmVoidComponent;