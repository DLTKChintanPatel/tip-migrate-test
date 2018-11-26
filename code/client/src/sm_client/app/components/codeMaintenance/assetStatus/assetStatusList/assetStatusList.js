// LINT_TAG BA02244F1B8073189145B9F8DD2C69730E4892377CC044FB339B9E721FB956A6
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
