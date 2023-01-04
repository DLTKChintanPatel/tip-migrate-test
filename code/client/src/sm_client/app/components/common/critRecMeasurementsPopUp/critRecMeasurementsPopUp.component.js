// LINT_TAG A85F059C499A93DF4CAEDD3F57DA97390F8E3447C598CAA63A01EB09CECCDB28
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './critRecMeasurementsPopUp.html-modified.js';
import controller from './critRecMeasurementsPopUp.controller';

let critRecMeasurementsPopUpComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default critRecMeasurementsPopUpComponent;