// LINT_TAG 46C5A0AA2F5F8870C5BBB726B88773CE78593588950FD2FB02779E35A4A7974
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