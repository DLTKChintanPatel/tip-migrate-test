// LINT_TAG C77C09C545D4C604ACB65134CD3F9D3C49C39918317F8ECBAF903312D0CA3497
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