// LINT_TAG 9D2FCFDA4019F7E1C491807D9563DA42004AA9DC83023E1EE92E2610B9B87D0F
'use strict';
import template from './logEventsViewEvent.html!text';
import controller from './logEventsViewEvent.controller';

let logEventsViewEventComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsViewEventComponent;
