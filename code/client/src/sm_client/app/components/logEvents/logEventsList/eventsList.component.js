// LINT_TAG DE969D303A9A1F2394E0BED7BDA1D43BCD7806FF791D3408EEA41490E9D3B4FE
'use strict';
import template from './logEventsList.html!text';
import controller from './logEventsList.controller';

let logEventsListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsListComponent;
