'use strict';
import template from './gageRRAnalysis.html-modified.js';
import controller from './gageRRAnalysis.controller';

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
