// LINT_TAG B73E86B8C2F0D33951977FBF2555F1F465E7878CD66218D1555C933687CBA1D8
'use strict';
import template from './skillLevelOverride.html-modified.js';
import controller from './skillLevelOverride.controller';

let skillLevelOverrideComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "parentscope": '=',
        },
        "bindToController": true
    };
};

export default skillLevelOverrideComponent;
