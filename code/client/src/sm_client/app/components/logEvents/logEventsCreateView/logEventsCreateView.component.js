// LINT_TAG 53467A4F704080AE21B139C03FB95D65661B52F1CD53965DD4F0608291F5CE05
'use strict';
import template from './logEventsCreateView.html!text';
import controller from './logEventsCreateView.controller';

let logEventsCreateViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsCreateViewComponent;
