// LINT_TAG F2AB080BC65ED39C25015BC604D4719B6019F2AA417EC4F006B2480655F3379D
'use strict';
import template from './letterDistribution.html!text';
import controller from './letterDistributionState.controller';

let letterDistributionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionComponent;