// LINT_TAG 4A4183EA429B1D9147C6A4B3AAD6227927B6741B39663691CB6C77259FDD0197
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
