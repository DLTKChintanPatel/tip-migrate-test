// LINT_TAG CE336480D4067EC8609C0464BE71D12A507B7DEF80E38161B47A74FF3803C4AD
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