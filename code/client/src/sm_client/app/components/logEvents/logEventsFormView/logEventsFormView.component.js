// LINT_TAG 19FCE1A9BE5E8C8B6E4970E0EC43DDBC8EFF1CC95D3E019514A93F6B495F6B51
'use strict';
import template from './logEventsFormView.html!text';
import controller from './logEventsFormView.controller';

let logEventsFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsFormViewComponent;
