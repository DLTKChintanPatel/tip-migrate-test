// LINT_TAG D0C71879E66C238B3C58F86688316A83A97ADB61FF4B0BC6BF83F8C4EA5D5F31
'use strict';
import template from './cmVoidRevisionReassignment.html-modified.js';
import controller from './cmVoidRevisionReassignment.controller';

let cmVoidRevisionReassignmentComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmVoidRevisionReassignmentComponent;
