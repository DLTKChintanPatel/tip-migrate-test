// LINT_TAG 5B61A7E544D4CCDBAD7074AA4EB2D61AD7C7C054D1951D033F677414C5A81741
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './massUpdateWorkOrder.html!text';
import controller from './massUpdateWorkOrder.controller';

let MassUpdateWorkOrderComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
            handleUpdatedWorkOrdersInMassUpdate: "&"
        },
        bindToController: true
    };
};

export default MassUpdateWorkOrderComponent;
