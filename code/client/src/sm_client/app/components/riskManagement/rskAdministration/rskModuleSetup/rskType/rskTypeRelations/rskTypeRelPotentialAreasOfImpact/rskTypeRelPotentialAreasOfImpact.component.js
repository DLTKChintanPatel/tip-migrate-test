// LINT_TAG 14882F842693CB2D65635A5693DFAF6CF0D8BF5FE55AF5006C7EAF31EC38BEF6
'use strict';
import template from './rskTypeRelPotentialAreasOfImpact.html-modified.js';
import controller from './rskTypeRelPotentialAreasOfImpact.controller';

let rskTypeRelPotentialAreasOfImpactComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelPotentialAreasOfImpactComponent;