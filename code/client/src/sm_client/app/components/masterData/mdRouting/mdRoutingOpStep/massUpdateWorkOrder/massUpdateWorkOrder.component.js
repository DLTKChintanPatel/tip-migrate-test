// LINT_TAG 6F57EDA60F7463AD035BE684E61132307FA87BF9E3A26F3DF3596BA3EA2570F4
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './massUpdateWorkOrder.html-modified.js';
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
            pagescope: '='
        },
        bindToController: true
    };
};

export default MassUpdateWorkOrderComponent;
