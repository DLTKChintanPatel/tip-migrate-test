// LINT_TAG 28B0A5D49EAD074A63AC957E58B0769B419AAEC843EDCE1448F8993C71629AD7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPriorityByPoLineNumberComponent from './riPriorityByPoLineNumber.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPoLineNumberQuery from './riPriorityByPoLineNumberQuery/riPriorityByPoLineNumberQuery';
import riPriorityByPoLineNumberList from './riPriorityByPoLineNumberList/riPriorityByPoLineNumberList';
import riPriorityByPoLineNumberFormView from './riPriorityByPoLineNumberFormView/riPriorityByPoLineNumberFormView';
import riPriorityByPoLineNumberService from './riPriorityByPoLineNumber.svc';
import riPriorityByPoLineNumberDomain from './riPriorityByPoLineNumber.domain';

import 'angular-ui-sortable';

let riPriorityByPoLineNumber = angular.module('riPriorityByPoLineNumber', [
    'ui.router',
    'ui.bootstrap',
    riPriorityByPoLineNumberQuery.name,
    riPriorityByPoLineNumberList.name,
    riPriorityByPoLineNumberFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber', {
                abstract: true,
                url: '/riprioritybypolinenumber',
                template: '<riprioritybypolinenumber></riprioritybypolinenumber>'
            });
    })
.directive('riprioritybypolinenumber', riPriorityByPoLineNumberComponent)
.factory('riPriorityByPoLineNumberDomain', riPriorityByPoLineNumberDomain.factory)
.factory('riPriorityByPoLineNumberService', riPriorityByPoLineNumberService.factory)
export default riPriorityByPoLineNumber;