// LINT_TAG 374050B6966073C34D897B88C58548D1B4378A4ECDD5D9CB74AE73D4F40B0EE2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairListComponent from './assetRepairList.component';
import assetRepairListService from './assetRepairList.svc';

let assetRepairList = angular.module('assetRepairList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairlist', {
                url: '/assetrepairlist',
                template: '<assetrepairlist></assetrepairlist>'
            });
    })
.directive('assetrepairlist', assetRepairListComponent)
.factory('assetRepairListService', assetRepairListService.factory);

export default assetRepairList;
