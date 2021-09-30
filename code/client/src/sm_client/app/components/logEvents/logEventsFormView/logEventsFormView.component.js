// LINT_TAG 595F751DE4AE626FA8C8343E4622EA855B50366C5A2374C54CDFC6DDF5380E16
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
