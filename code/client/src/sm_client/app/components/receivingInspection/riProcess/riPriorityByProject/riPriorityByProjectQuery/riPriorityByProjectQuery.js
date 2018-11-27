// LINT_TAG 3A81B32F94F35656349AA21F8A10136A2389CC187DA7EFF3A23F6BE9A25C8D0C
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