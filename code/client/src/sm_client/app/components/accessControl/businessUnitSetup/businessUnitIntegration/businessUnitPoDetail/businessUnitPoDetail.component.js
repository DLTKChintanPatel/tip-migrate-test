// LINT_TAG 70A15FE2E32A941D3E93EB3AEB27E905AA16A681BD42A24DDBD8CDD4ACDD2121
'use strict';
import template from './businessUnitPoDetail.html!text';
import controller from './businessUnitPoDetailState.controller';

let businessUnitPoDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitPoDetailComponent;