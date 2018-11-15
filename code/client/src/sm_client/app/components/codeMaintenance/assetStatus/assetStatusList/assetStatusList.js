// LINT_TAG F9119428EAE396B24A935EE5EC16C996FF0A96FD04E9C566DC5BA4698A89EBAD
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
