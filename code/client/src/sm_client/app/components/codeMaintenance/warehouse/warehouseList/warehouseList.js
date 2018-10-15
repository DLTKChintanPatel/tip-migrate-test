// LINT_TAG E78863AA1D9A191D507DC052FD67B581D194A60B9BBFC76CFEB825060946B252
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import warehouseListComponent from './warehouseList.component';
import warehouseListService from './warehouseList.svc';

let warehouseList = angular.module('warehouseList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse.warehouselist', {
                url: '/warehouselist',
                template: '<warehouselist></warehouselist>'
            });
    })
.directive('warehouselist', warehouseListComponent)
.factory('warehouseListService', warehouseListService.factory);

export default warehouseList;