// LINT_TAG F56178833F4201CB305B6CE882FBD56359B9FEF7F91876434D16B39DC8787672
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetStatusListComponent from './assetStatusList.component';
import assetStatusListService from './assetStatusList.svc';

let assetStatusList = angular.module('assetstatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetstatus.assetstatuslist', {
                url: '/assetstatuslist',
                template: '<assetstatuslist></assetstatuslist>'
            });
    })
.directive('assetstatuslist', assetStatusListComponent)
.factory('assetstatusListService', assetStatusListService.factory);

export default assetStatusList;
