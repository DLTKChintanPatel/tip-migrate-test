'use strict';

import template from './tcmWorkOrderList.html!text';
import controller from './tcmWorkOrderList.controller';

let tcmWorkOrderListComponent = function() {
    return {
        controller,
        template,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    }
}

export default tcmWorkOrderListComponent;