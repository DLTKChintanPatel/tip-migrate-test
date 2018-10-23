// LINT_TAG B186067C57B94835C2305A768EDBE446C41EE36F28DDC8FEFA19129D062D1AB4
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
