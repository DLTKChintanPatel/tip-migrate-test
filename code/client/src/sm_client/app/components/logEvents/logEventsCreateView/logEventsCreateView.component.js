// LINT_TAG 616895F21125EE3EFCD967F75711C49096BD35D58086202AAFEE175AB579A560
'use strict';
import template from './logEventsCreateView.html!text';
import controller from './logEventsCreateView.controller';

let logEventsCreateViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsCreateViewComponent;
