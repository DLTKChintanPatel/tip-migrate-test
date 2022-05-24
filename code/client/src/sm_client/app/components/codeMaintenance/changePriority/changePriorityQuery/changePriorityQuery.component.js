// LINT_TAG 9B42564614E1416C428D483BE7746B1AFF86D2BF30CA9DA18CC669CAA4CAE353
'use strict';
import template from './changePriorityQuery.html-modified.js';
import controller from './changePriorityQuery.controller';

let changePriorityQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changePriorityQueryComponent;
