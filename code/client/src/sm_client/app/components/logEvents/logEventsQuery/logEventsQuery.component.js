// LINT_TAG 9DDAD74798B5A56F59F619B4FA18EC09D5ED24A14F169C7EDA50F95A88E9EA4B
'use strict';
import template from './logEventsQuery.html!text';
import controller from './logEventsQuery.controller';

let logEventsQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsQueryComponent;
