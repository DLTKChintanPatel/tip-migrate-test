'use strict';

import template from './tcmWorkOrderRelationList.html!text';
import controller from './tcmWorkOrderRelationList.controller';

let tcmWorkOrderRelationListComponent = function() {
    return {
        controller,
        template,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    }
}

export default tcmWorkOrderRelationListComponent;