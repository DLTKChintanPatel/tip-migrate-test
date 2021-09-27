// LINT_TAG 8581A90046DBC328F5E89F43043BCEC38BB2A3E976BB8F896D37350ACB8CEEB5
'use strict';
import template from './logEvents.html!text';
import controller from './logEvents.controller';

let logEventsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsComponent;