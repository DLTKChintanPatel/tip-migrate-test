// LINT_TAG 4FD32915E0DA3F2BB06F9AA9D96F5652F7E8E60B3B520F179EE21B74BE2AC5CF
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