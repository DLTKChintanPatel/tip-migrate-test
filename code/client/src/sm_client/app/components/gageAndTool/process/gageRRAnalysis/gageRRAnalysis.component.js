// LINT_TAG ECD6C9BD52699A477E65139E7CF8474A382AAC348D69D89A8F3D6811B3B595B2
'use strict';
import template from './gageRRAnalysis.html!text';
import controller from './gageRRAnalysisState.controller';

let gageRRAnalysisComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gageRRAnalysisComponent;
