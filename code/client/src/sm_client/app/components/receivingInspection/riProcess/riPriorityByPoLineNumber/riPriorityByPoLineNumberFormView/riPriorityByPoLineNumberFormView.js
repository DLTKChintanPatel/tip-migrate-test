// LINT_TAG 91049871546D8D4B1CA3DB643A25D9ABA12B0C950C2F9A21E5D6E5123A198D9E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPoLineNumberFormViewComponent from './riPriorityByPoLineNumberFormView.component';
import riPriorityByPoLineNumberFormViewService from './riPriorityByPoLineNumberFormView.svc';

let riPriorityByPoLineNumberFormView = angular.module('riPriorityByPoLineNumberFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber.riprioritybypolinenumberformview', {
                url: '/riprioritybypolinenumberformview',
                template: '<riprioritybypolinenumberformview></riprioritybypolinenumberformview>'
            });
    })
.directive('riprioritybypolinenumberformview', riPriorityByPoLineNumberFormViewComponent)
.factory('riPriorityByPoLineNumberFormViewService', riPriorityByPoLineNumberFormViewService.factory);

export default riPriorityByPoLineNumberFormView;