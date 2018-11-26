// LINT_TAG BB3078A03E85119253A83E24862C12681CF19E43F9D6DC41371961C505DA4E17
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