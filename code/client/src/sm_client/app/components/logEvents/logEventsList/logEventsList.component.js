// LINT_TAG 3DD0E6B331E2EA2141AB33563239F38C8C42700566B272C7380844CFDBF688D5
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
