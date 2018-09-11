'use strict';
import template from './securityGroupList.html!text';
import controller from './securityGroupList.controller';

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