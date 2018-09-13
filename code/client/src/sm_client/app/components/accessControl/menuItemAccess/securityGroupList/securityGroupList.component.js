// LINT_TAG FDB1866702AC2D9D9218715FA55B0F4CD9358749432E186EACAB15EDFDD97585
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