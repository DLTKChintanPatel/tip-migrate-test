// LINT_TAG 32E6AC98BE27BF801381ACA7E0BCD9BA5DDEEBE001EB4A5F3DEF3C604F975190
'use strict';
import template from './logEventsLogEvent.html!text';
import controller from './logEventsLogEvent.controller';

let logEventsLogEventComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsLogEventComponent;
