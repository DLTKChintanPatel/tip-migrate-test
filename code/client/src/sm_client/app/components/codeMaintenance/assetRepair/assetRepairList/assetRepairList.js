// LINT_TAG A7B42AEC85CC6DC23479CCEBD3593B67D564B9666550834DA948279C08D50992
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
            .state('app.codemaintenance.assetrepair.assetrepairlist', {
                url: '/assetrepairlist',
                template: '<assetrepairlist></assetrepairlist>'
            });
    })
.directive('assetrepairlist', assetRepairListComponent)
.factory('assetRepairListService', assetRepairListService.factory);

export default assetRepairList;
