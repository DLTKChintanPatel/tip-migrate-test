// LINT_TAG 912BEE1967E75EACB42AAA973FBD3ADA9C17AC4D6872096CDF36CA51589BD138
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