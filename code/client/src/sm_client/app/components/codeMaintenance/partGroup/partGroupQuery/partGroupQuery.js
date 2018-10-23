// LINT_TAG E79B415143DBEB9D9BB256C82922439B6E6D2F79DB0E4BCF8C65ADF99E402C90
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partGroupQueryComponent from './partGroupQuery.component';
import partGroupQueryService from './partGroupQuery.svc';

let partGroupQuery = angular.module('partGroupQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupquery', {
                url: '/partgroupquery',
                template: '<partgroupquery></partgroupquery>'
            });
    })
.directive('partgroupquery', partGroupQueryComponent)
.factory('partGroupQueryService', partGroupQueryService.factory);

export default partGroupQuery;
