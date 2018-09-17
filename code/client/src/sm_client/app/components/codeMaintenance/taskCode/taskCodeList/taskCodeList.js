'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import taskCodeListComponent from './taskCodeList.component';
import taskCodeListService from './taskCodeList.svc';

let taskCodeList = angular.module('taskCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodelist', {
                url: '/taskcodelist',
                template: '<taskcodelist></taskcodelist>'
            });
    })
.directive('taskcodelist', taskCodeListComponent)
.factory('taskCodeListService', taskCodeListService.factory);

export default taskCodeList;