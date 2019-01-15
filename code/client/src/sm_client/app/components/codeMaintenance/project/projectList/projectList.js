// LINT_TAG E3ADEB90F43C0A53301A280960D28451C9D2459A0E292A11B04B0DCB45FFAF8A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import projectListComponent from './projectList.component';
import projectListService from './projectList.svc';

let projectList = angular.module('projectList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.project.projectlist', {
                url: '/projectlist',
                template: '<projectlist></projectlist>'
            });
    })
    .directive('projectlist', projectListComponent)
    .factory('projectListService', projectListService.factory);

export default projectList;
