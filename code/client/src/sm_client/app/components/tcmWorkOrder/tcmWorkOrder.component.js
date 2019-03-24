'use strict';
import controller from './tcmWorkOrderState.controller';
import template from './tcmWorkOrder.html!text';

let tcmWorkOrderComponent = function() {
    return {
        controller,
        template,
        restrict: 'E',
        controllerAs: 'vm',
        scrope: {},
        bindToController: true
    }
}

export default tcmWorkOrderComponent;