// LINT_TAG 6CBB6B92759AE37C7DA785CDB5B0530533E1B1A29092EF630CC0283C6C8166D3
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
