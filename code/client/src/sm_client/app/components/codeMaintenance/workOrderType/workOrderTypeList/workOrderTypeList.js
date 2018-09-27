// LINT_TAG EEE9FB59928030841F6CBD38DC90DF91358D5112B4CF992093B273B2B6DF70BE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import workOrderTypeListComponent from './workOrderTypeList.component';
import workOrderTypeListService from './workOrderTypeList.svc';

let workOrderTypeList = angular.module('workOrderTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypelist', {
                url: '/workordertypelist',
                template: '<workordertypelist></workordertypelist>'
            });
    })
.directive('workordertypelist', workOrderTypeListComponent)
.factory('workOrderTypeListService', workOrderTypeListService.factory);

export default workOrderTypeList;