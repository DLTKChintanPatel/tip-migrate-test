// LINT_TAG 7BA741E692861C88AD1DBABC1FF97AE4B3FFD074F509F944BC160766406D1B06
'use strict';
import template from './SnProcReportType.html!text';
import controller from './SnProcReportTypeState.controller';

let SnProcReportTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default SnProcReportTypeComponent;
