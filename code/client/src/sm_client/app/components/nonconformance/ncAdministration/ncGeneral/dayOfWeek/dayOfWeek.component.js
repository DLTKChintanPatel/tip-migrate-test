// LINT_TAG A1B304E624B7AFEBBC430760995F58933ACBA30D5DC4AA2491FC22DC2196B785
'use strict';
import template from './dayOfWeek.html-modified.js';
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