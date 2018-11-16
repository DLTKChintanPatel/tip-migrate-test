// LINT_TAG A19881FCEB26296C7490C42CDFE673938243C954475E64826A73A5777CB2E4AC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import warehousePartNumberComponent from './warehousePartNumber.component';
import warehousePartNumberService from './warehousePartNumber.svc';

let warehousePartNumber = angular.module('warehousePartNumber', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse.warehousepartnumber', {
                url: '/warehousepartnumber',
                template: '<warehousepartnumber></warehousepartnumber>'
            });
    })
.directive('warehousepartnumber', warehousePartNumberComponent)
.factory('warehousePartNumberService', warehousePartNumberService.factory);

export default warehousePartNumber;