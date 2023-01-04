// LINT_TAG F892633CBEA0EDFDE6F5B8D6B4CAC2D567C5939E5F84757571839B35F629E497
'use strict';
import template from './snParamsTraceableConfig.html-modified.js';
import controller from '../snParamsState.controller';

let snParamsTraceableConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snParamsTraceableConfigComponent;
