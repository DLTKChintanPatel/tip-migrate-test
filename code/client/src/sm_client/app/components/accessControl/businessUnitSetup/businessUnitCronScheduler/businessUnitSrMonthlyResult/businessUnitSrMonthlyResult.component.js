// LINT_TAG B3CCB62324D971BA9906EA0F8A10316830216FEDD282AE9BE867158DD86674F4
'use strict';
import template from './businessUnitSrMonthlyResult.html-modified.js';
import controller from './businessUnitSrMonthlyResultState.controller';

let businessUnitSrMonthlyResultComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitSrMonthlyResultComponent;
