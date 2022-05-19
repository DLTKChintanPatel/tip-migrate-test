// LINT_TAG A666E1BE985370576312D9F4787CC3716793217093CC1553B69C0E9F755E0503
'use strict';
import template from './acWorkDay.html-modified.js';
import controller from './acWorkDayState.controller';

let acWorkDayComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acWorkDayComponent;