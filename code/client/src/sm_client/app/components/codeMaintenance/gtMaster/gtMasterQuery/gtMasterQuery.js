// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterQueryComponent from './gtMasterQuery.component';
import gtMasterQueryService from './gtMasterQuery.svc';

let gtMasterQuery = angular.module('gtMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterquery', {
                url: '/gtmasterquery',
                template: '<gtmasterquery></gtmasterquery>'
            });
    })
.directive('gtmasterquery', gtMasterQueryComponent)
.factory('gtmasterqueryService', gtMasterQueryService.factory);

export default gtMasterQuery;
