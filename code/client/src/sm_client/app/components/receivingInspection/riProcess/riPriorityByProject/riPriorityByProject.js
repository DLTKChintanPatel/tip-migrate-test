// LINT_TAG 3462251D5CD434A2E74A1DBBE10C58DC66272701F52F0E0C110B4CE8989BB293
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPriorityByProjectComponent from './riPriorityByProject.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByProjectQuery from './riPriorityByProjectQuery/riPriorityByProjectQuery';
import riPriorityByProjectList from './riPriorityByProjectList/riPriorityByProjectList';
import riPriorityByProjectFormView from './riPriorityByProjectFormView/riPriorityByProjectFormView';
import riPriorityByProjectService from './riPriorityByProject.svc';
import riPriorityByProjectDomain from './riPriorityByProject.domain';

import 'angular-ui-sortable';

let riPriorityByProject = angular.module('riPriorityByProject', [
    'ui.router',
    'ui.bootstrap',
    riPriorityByProjectQuery.name,
    riPriorityByProjectList.name,
    riPriorityByProjectFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject', {
                abstract: true,
                url: '/riprioritybyproject',
                template: '<riprioritybyproject></riprioritybyproject>'
            });
    })
.directive('riprioritybyproject', riPriorityByProjectComponent)
.factory('riPriorityByProjectDomain', riPriorityByProjectDomain.factory)
.factory('riPriorityByProjectService', riPriorityByProjectService.factory)
export default riPriorityByProject;