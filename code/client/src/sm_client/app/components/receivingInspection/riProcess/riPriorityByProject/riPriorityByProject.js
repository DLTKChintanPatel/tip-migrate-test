// LINT_TAG E73C4DF4468643BA36CCC55622022D516F94F18F553F6BC026C1611543EB56F5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPriorityByProjectComponent from './riPriorityByProject.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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