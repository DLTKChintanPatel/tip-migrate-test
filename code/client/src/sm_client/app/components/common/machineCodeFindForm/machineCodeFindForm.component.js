// LINT_TAG 1824FB91EA14BDC5E0806D71596D387F3985C40896B46FC80754F4AD1EEF1E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './machineCodeFindForm.html-modified.js';
import controller from './machineCodeFindForm.controller';

let machineCodeFindFormComponent = function() {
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

export default machineCodeFindFormComponent;