// LINT_TAG B93715A6056F4C1AC32192D46867035EF7492F21D782A70D082F48D59DA4B1C4
'use strict';
import template from './detectionControlQuery.html-modified.js';
import controller from './detectionControlQuery.controller';

let detectionControlQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default detectionControlQueryComponent;
