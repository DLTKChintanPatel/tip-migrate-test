// LINT_TAG 86CAEBB23D8052F308B582217391D72358466C1EB20B389964172B0EBDFC15AF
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