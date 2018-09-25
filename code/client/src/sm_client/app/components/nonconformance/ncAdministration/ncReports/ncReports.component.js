// LINT_TAG CD72047A7D9C2D2EB0F35C0EB6111984639040E50C3155B9986788C21C973924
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