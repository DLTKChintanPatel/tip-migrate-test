// LINT_TAG F339F2D75F300DC9FF94E90C64362C2C5A6BAD15F480F5BE7F188D419A580051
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
