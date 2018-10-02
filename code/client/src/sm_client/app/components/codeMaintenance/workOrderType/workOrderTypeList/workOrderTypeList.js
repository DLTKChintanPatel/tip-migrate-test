// LINT_TAG C1E45ECD31DB1D459D6FCA4C2F4FB449374382A7FE80740DD41AF6089F4396E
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