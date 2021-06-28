// LINT_TAG 7603FB139FDA42978417C6A8112F03F66BD4F8F02088147ACEE47AA0A8E5108F
'use strict';
import template from './charManagement.html!text';
import controller from './charManagementState.controller';

let charManagementComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementComponent;
