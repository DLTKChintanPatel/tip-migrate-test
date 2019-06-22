// LINT_TAG 1457D9EA1C23DA5CE701B05331E5A7349C90617C83DE84208F1681E273600400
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
