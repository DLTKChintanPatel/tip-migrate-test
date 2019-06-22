// LINT_TAG 4D90CF2F7EBF9F85DEA62E327F4CBAC81CDA191B7552EFB1C1A956FB76E265DC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCriticalitycodeListComponent from './assetCriticalitycodeList.component';
import assetCriticalitycodeListService from './assetCriticalitycodeList.svc';

let assetCriticalitycodeList = angular.module('assetCriticalitycodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist', {
                url: '/assetcriticalitycodelist',
                template: '<assetcriticalitycodelist></assetcriticalitycodelist>'
            });
    })
.directive('assetcriticalitycodelist', assetCriticalitycodeListComponent)
.factory('assetCriticalitycodeListService', assetCriticalitycodeListService.factory);

export default assetCriticalitycodeList;
