// LINT_TAG 511C184435664D6A524DDBE0E837686E01A1B23171D949213A85BB914D64F1C5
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