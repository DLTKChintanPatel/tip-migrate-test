// LINT_TAG C7846032B491D8F47A197E37C79C805B095B135F5FE2FAF93CC11305BF1462DD
'use strict';
import template from './menuItemAccessDetails.html-modified.js';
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