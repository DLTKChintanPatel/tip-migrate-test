// LINT_TAG 55E7F780C2BDBBA43F0D241FFE6589AAA5BB84D714BF83A628700D8A90197325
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