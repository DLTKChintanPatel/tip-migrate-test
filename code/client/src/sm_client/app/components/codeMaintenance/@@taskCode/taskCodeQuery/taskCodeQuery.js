// LINT_TAG 2EE18DACDCC099E00A7810B458BC5C3AA849C09ED46EC6BD294A69C26EDEE669
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import taskCodeQueryComponent from './taskCodeQuery.component';
import taskCodeQueryService from './taskCodeQuery.svc';

let taskCodeQuery = angular.module('taskCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodequery', {
                url: '/taskcodequery',
                template: '<taskcodequery></taskcodequery>'
            });
    })
.directive('taskcodequery', taskCodeQueryComponent)
.factory('taskCodeQueryService', taskCodeQueryService.factory);

export default taskCodeQuery;