// LINT_TAG C22AD71296268232D22817355903471104EB0842BD3FB91AAD2520388C2C8060
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetStatusListComponent from './assetStatusList.component';
import assetStatusListService from './assetStatusList.svc';

let assetStatusList = angular.module('assetStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetstatus.assetstatuslist', {
                url: '/assetstatuslist',
                template: '<assetstatuslist></assetstatuslist>'
            });
    })
.directive('assetstatuslist', assetStatusListComponent)
.factory('assetStatusListService', assetStatusListService.factory);

export default assetStatusList;
