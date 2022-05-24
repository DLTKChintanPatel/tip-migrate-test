// LINT_TAG 56D45CA74C6EA57A123A26FD8DF692700873CD1F42102768F87C6AD4A171EB71
'use strict';
import template from './acWorkDayList.html-modified.js';
import controller from './acWorkDayList.controller';

let acWorkDayListComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acWorkDayListComponent;