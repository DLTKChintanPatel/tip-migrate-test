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