// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetLimitationQueryComponent from './assetLimitationQuery.component';
import assetLimitationQueryService from './assetLimitationQuery.svc';

let assetLimitationQuery = angular.module('assetLimitationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetlimitation.assetlimitationquery', {
                url: '/assetlimitationquery',
                template: '<assetlimitationquery></assetlimitationquery>'
            });
    })
.directive('assetlimitationquery', assetLimitationQueryComponent)
.factory('assetlimitationqueryService', assetLimitationQueryService.factory);

export default assetLimitationQuery;
