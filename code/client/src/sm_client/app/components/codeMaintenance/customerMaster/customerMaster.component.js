// LINT_TAG CB5318E8376FA756885F91BAEB7D6D6B9B822914E6725B3D033404B89CB5ABE5
'use strict';
import template from './customerMaster.html!text';
import controller from './customerMasterState.controller';

let customerMasterComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default customerMasterComponent;