// LINT_TAG C41AB4FBEF89619A7AF4C7983D9562B0B464298181BEBDBCE40DC0A7A52E1AC1
'use strict';
import template from './mdCategoryList.html-modified.js';
import controller from './mdCategoryList.controller';

let mdCategoryListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdCategoryListComponent;
