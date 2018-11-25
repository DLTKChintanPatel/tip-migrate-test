// LINT_TAG 574FCB3D709F8C9C9D7C28846E275CF4C5AECFD3413D0EA822EF4424D7128C7B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByProjectQueryComponent from './riPriorityByProjectQuery.component';
import riPriorityByProjectQueryService from './riPriorityByProjectQuery.svc';

let riPriorityByProjectQuery = angular.module('riPriorityByProjectQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject.riprioritybyprojectquery', {
                url: '/riprioritybyprojectquery',
                template: '<riprioritybyprojectquery></riprioritybyprojectquery>'
            });
    })
.directive('riprioritybyprojectquery', riPriorityByProjectQueryComponent)
.factory('riPriorityByProjectQueryService', riPriorityByProjectQueryService.factory);

export default riPriorityByProjectQuery;