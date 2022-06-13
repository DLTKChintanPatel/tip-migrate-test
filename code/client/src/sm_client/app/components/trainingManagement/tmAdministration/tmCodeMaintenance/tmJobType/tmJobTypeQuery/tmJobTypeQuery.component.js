// LINT_TAG 60A1EDA1C7FCC4DB94782388153576467F3B5B44CA3465CF4F0A5F8F5C3FDF3C
'use strict';
import template from './mdCategoryQuery.html-modified.js';
import controller from './mdCategoryQuery.controller';

let mdCategoryQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdCategoryQueryComponent;
