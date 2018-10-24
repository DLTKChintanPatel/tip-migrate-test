// LINT_TAG D7089506BB29C975E2AFA01D162487B409064A76DB85A81B5C4579227151DC2A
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
