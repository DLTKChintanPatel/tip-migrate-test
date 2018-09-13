// LINT_TAG C8FA8A354B87E43F89DA18695E09368D96165C54B86A29E3A9CC8E08C621134A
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