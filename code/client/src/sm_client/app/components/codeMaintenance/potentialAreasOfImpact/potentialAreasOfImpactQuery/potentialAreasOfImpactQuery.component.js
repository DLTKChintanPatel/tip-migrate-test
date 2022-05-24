// LINT_TAG DAED9456EFED2A3DB1DF56DC53C34D901C8F3B32BBA52F480F6D755E8D8BFE7B
'use strict';

import template from './potentialAreasOfImpactQuery.html-modified.js';
import controller from './potentialAreasOfImpactQuery.controller';

let potentialAreasOfImpactQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default potentialAreasOfImpactQueryComponent;
