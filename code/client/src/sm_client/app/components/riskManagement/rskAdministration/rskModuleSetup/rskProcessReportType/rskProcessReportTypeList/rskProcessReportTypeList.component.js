// LINT_TAG AFC4043CB34CA2BC53B8BE7CCE533F0B72669DAC73A3A10B65DCA9BA47E768C8
'use strict';
import template from './rskProcessReportTypeList.html-modified.js';
import controller from './rskProcessReportTypeList.controller';

let rskProcessReportTypeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessReportTypeListComponent;