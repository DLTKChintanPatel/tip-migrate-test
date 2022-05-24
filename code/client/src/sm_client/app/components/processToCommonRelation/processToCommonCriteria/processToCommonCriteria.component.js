'use strict';

import template from './processToCommonCriteria.html-modified.js';
import controller from './processToCommonCriteria.controller';

let processToCommonCriteriaComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default processToCommonCriteriaComponent;
