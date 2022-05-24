// LINT_TAG CB669FB67C5A246417AB97A38C0043368F633200CF147E4F4F010123FD432D3
'use strict';
import template from './fmeProcessReportTypeList.html-modified.js';
import controller from './fmeProcessReportTypeList.controller';

let fmeProcessReportTypeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessReportTypeListComponent;