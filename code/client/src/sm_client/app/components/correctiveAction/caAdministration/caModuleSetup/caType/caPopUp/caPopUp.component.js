// LINT_TAG A88C60CBCC4227B1711AF7BC54AB5A663EDE71090BF4BEC0146E5E7213ED0A57
'use strict';
import template from './caPopUp.html!text';
import controller from './caPopUp.controller';

let caPopUpComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caPopUpComponent;