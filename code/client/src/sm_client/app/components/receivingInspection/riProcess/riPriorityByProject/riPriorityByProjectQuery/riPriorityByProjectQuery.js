// LINT_TAG 3D6ACCA3B7312612D72F67D2C468FAAE7F9E779D5FBB060ACE3807E1B110A1C3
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