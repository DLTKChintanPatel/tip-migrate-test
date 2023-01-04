'use strict';
import controller from './tcmWorkOrderRelationState.controller';
import template from './tcmWorkOrderRelation.html-modified.js';

let tcmWorkOrderRelationComponent = function() {
    return {
        controller,
        template,
        restrict: 'E',
        controllerAs: 'vm',
        scrope: {},
        bindToController: true
    }
}

export default tcmWorkOrderRelationComponent;