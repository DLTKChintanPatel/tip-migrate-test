// LINT_TAG 9AC99AFFF34FE4DACD17814AD61D78177FD147CACE317063213BF45A5AC5DA03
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