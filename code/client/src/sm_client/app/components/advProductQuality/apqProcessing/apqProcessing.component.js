// LINT_TAG CB11DE6A100E0F9867AF7581A7BF28E93FBE01A41DD31EEF52950D96C77691D0
'use strict';
import template from './apqProcessing.html!text';
import controller from './apqProcessing.controller';

let apqProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqProcessingComponent;
