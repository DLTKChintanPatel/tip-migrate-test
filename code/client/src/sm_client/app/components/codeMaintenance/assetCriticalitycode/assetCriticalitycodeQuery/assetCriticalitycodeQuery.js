// LINT_TAG CC2679DFB9ED02CAEF17DD3CE9662DA46C5A658779B7EA8F41495C193B238BA8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCriticalitycodeQueryComponent from './assetCriticalitycodeQuery.component';
import assetCriticalitycodeQueryService from './assetCriticalitycodeQuery.svc';

let assetCriticalitycodeQuery = angular.module('assetCriticalitycodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcriticalitycode.assetcriticalitycodequery', {
                url: '/assetcriticalitycodequery',
                template: '<assetcriticalitycodequery></assetcriticalitycodequery>'
            });
    })
.directive('assetcriticalitycodequery', assetCriticalitycodeQueryComponent)
.factory('assetcriticalitycodequeryService', assetCriticalitycodeQueryService.factory);

export default assetCriticalitycodeQuery;
