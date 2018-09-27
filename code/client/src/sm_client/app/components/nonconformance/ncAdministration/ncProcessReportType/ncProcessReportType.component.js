// LINT_TAG 6D9A0C80E0396F0F8937FBE5428F2A840763BEAFEC6EE9E62853C6AEE1D3290D
'use strict';
import template from './ncProcessReportType.html!text';
import controller from './ncProcessReportTypeState.controller';

let ncProcessReportTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncProcessReportTypeComponent;