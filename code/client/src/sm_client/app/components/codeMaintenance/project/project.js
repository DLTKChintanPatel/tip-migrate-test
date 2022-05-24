// LINT_TAG D50D7F96933E3BEDD990A4D3411F46FC1717DE38AC89EE7C2F1BDE012882C039
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import projectComponent from './project.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import projectQuery from './projectQuery/projectQuery';
import projectList from './projectList/projectList';
import projectFormView from './projectFormView/projectFormView';
import projectService from './project.svc';
import projectDomain from './project.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';
let project = angular.module('projectCodeMaintenance', [
    'ui.router',
    'ui.bootstrap',
    projectQuery.name,
    projectList.name,
    projectFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.project', {
                "abstract": true,
                "url":      '/project',
                "template": '<project></project>'
            });
    })
    .directive('project', projectComponent)
    .factory('projectDomain', projectDomain.factory)
    .factory('projectService', projectService.factory);
export default project;
