// LINT_TAG 7F1B919FE6D6E04A00288A6C9B252CCD5316F193B0FC8A61665184EFE0632991
'use strict';
import template from './menuItemAccessDetails.html!text';
import controller from './menuItemAccessDetails.controller';

let securityGroupListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default securityGroupListComponent;