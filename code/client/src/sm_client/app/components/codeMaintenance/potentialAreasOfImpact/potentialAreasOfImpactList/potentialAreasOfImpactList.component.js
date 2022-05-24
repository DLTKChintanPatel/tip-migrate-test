// LINT_TAG 76AC9400367FC91CF1012127DAAC84C7DC75419E26A3CA6987D44A75694E1017
'use strict';

import template from './potentialAreasOfImpactList.html-modified.js';
import controller from './potentialAreasOfImpactList.controller';

let potentialAreasOfImpactListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default potentialAreasOfImpactListComponent;
