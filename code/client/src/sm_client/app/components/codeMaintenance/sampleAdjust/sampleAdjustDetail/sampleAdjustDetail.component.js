// LINT_TAG D6A81C331A371798014564C7FD6D42F999BC362A0735B6E8DD6ABB41383D6CD8
'use strict';
import template from './sampleAdjustDetail.html-modified.js';
import controller from './sampleAdjustDetail.controller';

let sampleAdjustDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sampleAdjustDetailComponent;
