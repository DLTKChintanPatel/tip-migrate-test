// LINT_TAG 3AD494BBCFBD7AD64B7BB8CA49ADA911225321670671E3A333F14C816692BE0D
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