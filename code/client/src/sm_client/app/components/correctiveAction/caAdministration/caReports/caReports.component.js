// LINT_TAG 4FF2749398948049F1CE93FAF1CAC7E86CB79B80A1FFDE2F501526AA464C0970
'use strict';
import template from './caReports.html-modified.js';
import controller from './caReportsState.controller';

let caReportsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsComponent;
