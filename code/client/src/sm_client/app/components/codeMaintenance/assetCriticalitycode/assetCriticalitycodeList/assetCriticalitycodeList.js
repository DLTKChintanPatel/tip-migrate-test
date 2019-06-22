// LINT_TAG B9DE76F14806CDDEF411520B993D8BA6259E5EF0B8B4D7C9B238697667639D3B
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
