// LINT_TAG 19A0A1A90CDD60784F0449CF67CE9EFBF9E3F5B622A4814FFFB16A8D48511B73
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