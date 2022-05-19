// LINT_TAG BC7D019243F7D14C8F34A7F2923E01E5B6BB548D694C956B95739092523B0B35
'use strict';
import template from './apprRejectList.html-modified.js';
import controller from './apprRejectList.controller';

let apprRejectListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apprRejectListComponent;
