// LINT_TAG 4AD3E19DC202B3A933321CE10B291882624BBD4E8E2D1AC06DD8E618021154C2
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
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":                                '=',
            "fieldname":                           '=',
            "pagescope":                           '=',
            "handleUpdatedWorkOrdersInMassUpdate": "&"
        },
        "bindToController": true
    };
};

export default MassUpdateWorkOrderComponent;
