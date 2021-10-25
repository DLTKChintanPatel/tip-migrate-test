// LINT_TAG F55CFB99A73C3F933DED257A7394ABF427317C94E2F6719390A31BFCEFFDDB1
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
