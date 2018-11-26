// LINT_TAG 9CF121456F4F05AD8C1C20A95FE7D209E4ECF025D433608F9008E3AEF090F57C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByProjectFormViewComponent from './riPriorityByProjectFormView.component';
import riPriorityByProjectFormViewService from './riPriorityByProjectFormView.svc';

let riPriorityByProjectFormView = angular.module('riPriorityByProjectFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject.riprioritybyprojectformview', {
                url: '/riprioritybyprojectformview',
                template: '<riprioritybyprojectformview></riprioritybyprojectformview>'
            });
    })
.directive('riprioritybyprojectformview', riPriorityByProjectFormViewComponent)
.factory('riPriorityByProjectFormViewService', riPriorityByProjectFormViewService.factory);

export default riPriorityByProjectFormView;