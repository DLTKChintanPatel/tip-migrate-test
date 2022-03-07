// LINT_TAG D9AFD3779A98FCEF7FBA56DE1EB2387A3832C12C025963262A8973C4CC627718
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './adminUiDrawer.html!text';
import controller from './adminUiDrawer.controller';

let adminUiComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'sortableObptions': '=',
            'elementsArray':    "=",
            'lang':             "=",
            'isVisible':        "=",
            'onHandleClicked':  "&",
            'pagescope': "="
        },
        "bindToController": true
    };
};

export default adminUiComponent;
