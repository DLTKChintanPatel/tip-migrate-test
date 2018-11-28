// LINT_TAG 7F3ABF2E7EAD6D3DCEBDF7D467C93BE7BC84EA9858B2652CC9596C992EFEA565
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByProjectQueryComponent from './riPriorityByProjectQuery.component';
import riPriorityByProjectQueryService from './riPriorityByProjectQuery.svc';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';

let riPriorityByProjectQuery = angular.module('riPriorityByProjectQuery', [
    'ui.router','dx','ngSanitize','app.common',
    projectFindForm.name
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