// LINT_TAG 1A8BDAAD7DA5DFB0074D559E3582343EE506F55DD870644A74407BA3ED5404C3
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