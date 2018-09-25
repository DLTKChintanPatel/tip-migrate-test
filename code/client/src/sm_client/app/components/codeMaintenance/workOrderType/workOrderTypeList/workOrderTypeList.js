// LINT_TAG 27C021BCBBF6C855E77397E7E2A300D82E2A79972E01DD5F0B9F0461FADA5CC6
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