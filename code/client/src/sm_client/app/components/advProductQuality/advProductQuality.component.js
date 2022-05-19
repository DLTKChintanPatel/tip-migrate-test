// LINT_TAG A46E84CC48234CD1524062B1E86700CAFFFA596BCF2B276BBDF948F10483337
'use strict';
import template from './advProductQuality.html-modified.js';
import controller from './advProductQualityState.controller';

let advProductQualityComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default advProductQualityComponent;