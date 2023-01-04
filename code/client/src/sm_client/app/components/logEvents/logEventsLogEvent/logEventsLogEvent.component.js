// LINT_TAG 866856A48E06E3EDE07E8F705940AE836458FC52077AAFEA721A2EE1BA4A2F52
'use strict';
import template from './logEventsLogEvent.html-modified.js';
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
