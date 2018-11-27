// LINT_TAG 9FEAF09E8A87E0AECFB362790A61AEBD251DD900F89754984A1FDBBE0E5AAA11
'use strict';
import template from './dayOfWeek.html!text';
import controller from './dayOfWeek.controller';

let DayOfWeekComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default DayOfWeekComponent;