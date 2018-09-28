// LINT_TAG A080BB7456092E9DAABE77490CE72F81FC9B1E2317EAD5395A50046BD4D96F3F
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