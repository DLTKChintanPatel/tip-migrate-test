// LINT_TAG 8067B8DF70BF6F667F63F7AB2386592F750CCEA5A268E8C0D1823F8712BBA070
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import projectComponent from './project.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import projectQuery from './projectQuery/projectQuery';
import projectList from './projectList/projectList';
import projectFormView from './projectFormView/projectFormView';
import projectService from './project.svc';
import projectDomain from './project.domain';

import 'angular-ui-sortable';
let project = angular.module('projectCodeMaintenance', [
        'ui.router',
        'ui.bootstrap',
        projectQuery.name,
        projectList.name,
        projectFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.project', {
                abstract: true,
                url: '/project',
                template: '<project></project>'
            });
    })
    .directive('project', projectComponent)
    .factory('projectDomain', projectDomain.factory)
    .factory('projectService', projectService.factory)
export default project;
