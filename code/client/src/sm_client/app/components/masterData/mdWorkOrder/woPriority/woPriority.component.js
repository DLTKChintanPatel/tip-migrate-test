'use strict';
import controller from './woPriority.controller';
import template from './woPriority.html!text';

let woPriorityComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default woPriorityComponent;
