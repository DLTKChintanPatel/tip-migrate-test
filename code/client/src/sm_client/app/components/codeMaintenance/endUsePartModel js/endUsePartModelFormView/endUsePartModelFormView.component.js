// LINT_TAG 7A9F9ABBC78B80393B347A628E41F7E7DECFB79B422D7CEA3DA16E0B40979E5A
'use strict';
import template from './endUsePartModelFormView.html-modified.js';
import controller from './endUsePartModelFormView.controller';

let endUsePartModelFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default endUsePartModelFormViewComponent;
