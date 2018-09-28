// LINT_TAG 71E925E9471426D87B3DBED76C33CD014B8C9DA9865A96720BC78A6E04E78BE5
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