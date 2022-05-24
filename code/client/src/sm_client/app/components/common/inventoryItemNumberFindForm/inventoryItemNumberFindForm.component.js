// LINT_TAG B3BDB518B7381E55A1565FC1880D65E1D176DFA6E7CF19ABD0DB695154A0F1A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './inventoryItemNumberFindForm.html-modified.js';
import controller from './inventoryItemNumberFindForm.controller';

let inventoryItemNumberFindFormComponent = function() {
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

export default inventoryItemNumberFindFormComponent;