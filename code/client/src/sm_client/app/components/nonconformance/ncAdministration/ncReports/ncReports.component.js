// LINT_TAG 65B586E4274D26DEECE1744A2B3D3294E47DC1AFB017C792DAA105E678DA0E75
'use strict';
import template from './ncReports.html!text';
import controller from './ncReportsState.controller';

let ncReportsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsComponent;