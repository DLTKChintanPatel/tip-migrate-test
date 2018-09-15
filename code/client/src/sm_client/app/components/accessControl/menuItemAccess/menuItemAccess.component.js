// LINT_TAG FF2CCAEC8BC4DE4373B7D8BFF3A9B230EB3A9E0C2BBFE22E199C7A0386EDCF33
'use strict';
import template from './menuItemAccess.html!text';
import controller from './menuItemAccessState.controller';

let menuItemAccessComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default menuItemAccessComponent;