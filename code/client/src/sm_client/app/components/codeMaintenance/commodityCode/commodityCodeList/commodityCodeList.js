// LINT_TAG 277CE841E00704194B3D6E10823722DF7BE25F4380667E2F536CA26638596B58
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commodityCodeListComponent from './commodityCodeList.component';
import commodityCodeListService from './commodityCodeList.svc';

let commodityCodeList = angular.module('commodityCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodelist', {
                url: '/commoditycodelist',
                template: '<commoditycodelist></commoditycodelist>'
            });
    })
.directive('commoditycodelist', commodityCodeListComponent)
.factory('commodityCodeListService', commodityCodeListService.factory);

export default commodityCodeList;
