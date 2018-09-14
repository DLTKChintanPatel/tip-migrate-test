// LINT_TAG 6C0A83A8FDEC92363A1CE827ABFB3A2CB3DBF36381B9923962B42E7F0CB17C01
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