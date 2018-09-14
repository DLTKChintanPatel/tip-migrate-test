// LINT_TAG BF72299493883C860807B08957875FE73F0BB2FAE7A408C5660715C4EF873DE1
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