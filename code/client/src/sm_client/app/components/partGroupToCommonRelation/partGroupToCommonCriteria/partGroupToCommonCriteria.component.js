'use strict';

import template from './partGroupToCommonCriteria.html!text';
import controller from './partGroupToCommonCriteria.controller';

let partGroupToCommonCriteriaComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default partGroupToCommonCriteriaComponent;
