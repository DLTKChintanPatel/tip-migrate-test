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