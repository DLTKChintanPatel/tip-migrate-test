// LINT_TAG 1E9D1C0ECFB54E79EC1BB5DE3B14E952C8172D2F5239EB8B0D723CC448A07177
'use strict';
import template from './rskTypeRelPotenialAreasOfImpact.html!text';
import controller from './rskTypeRelPotenialAreasOfImpact.controller';

let rskTypeRelPotenialAreasOfImpactComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelPotenialAreasOfImpactComponent;