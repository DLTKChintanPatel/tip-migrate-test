// LINT_TAG E298B9305EC08D7B1CC1F019D9C6D2FCDE105F1384C4DA9E6D833CEFA2B53EE2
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
