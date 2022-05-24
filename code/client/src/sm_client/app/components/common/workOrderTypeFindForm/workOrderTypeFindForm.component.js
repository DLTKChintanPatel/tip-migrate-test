// LINT_TAG 644F073D264E514102B2FF3C1AE1DDBD7A6315AEA4FF8EF546FADD4F1B9E1416
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './workOrderTypeFindForm.html-modified.js';
import controller from './workOrderTypeFindForm.controller';

let workOrderTypeFindFormComponent = function() {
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

export default workOrderTypeFindFormComponent;