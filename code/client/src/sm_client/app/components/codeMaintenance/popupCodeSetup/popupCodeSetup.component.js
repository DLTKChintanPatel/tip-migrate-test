// LINT_TAG B450372F055FA3269FE5DAB2446D685A68D2CAAFC1D2DA986C44F7E1087B7F55
'use strict';
import template from './popupCodeSetup.html!text';
import controller from './popupCodeSetup.controller';

let PopupCodeSetupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default PopupCodeSetupComponent;