// LINT_TAG 8DAE43745D1473A0E4A0C6DCDCB53710D946A27C6DA6DA396DD78185DE019858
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