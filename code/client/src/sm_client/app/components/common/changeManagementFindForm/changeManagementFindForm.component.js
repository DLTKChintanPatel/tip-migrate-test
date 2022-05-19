// LINT_TAG 7F5921275B87100746A86F4A46E6096B4D4C6EBC459E2F86B00616609070BD4D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './changeManagementFindForm.html-modified.js';
import controller from './changeManagementFindForm.controller';

let changeManagementFindFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default changeManagementFindFormComponent;
