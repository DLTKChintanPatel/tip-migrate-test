// LINT_TAG 340812C68AB2D08F7F743E173661ECF583C13F8EC4FDF5BE6A8CA6F54A25572F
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
