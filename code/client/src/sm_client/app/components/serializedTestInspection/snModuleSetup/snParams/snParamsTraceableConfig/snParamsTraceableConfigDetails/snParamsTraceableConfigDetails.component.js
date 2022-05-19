// LINT_TAG 610162ECF59ECF86857F66FDFF19B2783DE641831C27E2D15800F904AF8EF8E8
'use strict';
import template from './snParamsTraceableConfigDetails.html-modified.js';
import controller from './snParamsTraceableConfigDetails.controller';

let snParamsTraceableConfigDetailsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snParamsTraceableConfigDetailsComponent;
