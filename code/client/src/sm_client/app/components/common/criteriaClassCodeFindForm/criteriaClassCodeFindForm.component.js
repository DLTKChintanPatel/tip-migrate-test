// LINT_TAG 178109DDEABF84C02F9547EBDF290B6D116EBE927580050C4A6B49ECEE602765
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './criteriaClassCodeFindForm.html!text';
import controller from './criteriaClassCodeFindForm.controller';

let criteriaClassCodeFindFormComponent = function() {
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

export default criteriaClassCodeFindFormComponent;
