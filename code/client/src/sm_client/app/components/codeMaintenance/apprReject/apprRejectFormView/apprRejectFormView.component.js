// LINT_TAG 6F7F27B3B3F05293ADE569CA69C9FB2959BB984A85D545725C9FDAD69D82B225
'use strict';
import template from './apprRejectFormView.html-modified.js';
import controller from './apprRejectFormView.controller';

let apprRejectFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apprRejectFormViewComponent;
