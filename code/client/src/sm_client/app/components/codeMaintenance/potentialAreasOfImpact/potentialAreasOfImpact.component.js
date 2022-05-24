// LINT_TAG A59C33F1F30B56132BE2991AF0BC8C33E24BC257A536BF1CE0079D9F0B6065D0
'use strict';

import template from './potentialAreasOfImpact.html-modified.js';
import controller from './potentialAreasOfImpactState.controller';

let potentialAreasOfImpactComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default potentialAreasOfImpactComponent;