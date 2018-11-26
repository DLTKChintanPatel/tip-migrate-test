// LINT_TAG 569C1CF40B9B996B4A7BA4821072AC3925FE923B0FDC20D75B18528FA7F5F0BA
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