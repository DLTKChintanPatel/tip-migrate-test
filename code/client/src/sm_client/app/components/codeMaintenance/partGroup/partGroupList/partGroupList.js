// LINT_TAG 9394AB4955910A99CC34C4141F0BD96325A7C7F9B5F8E93CDFCF60DC77973FE0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partGroupListComponent from './partGroupList.component';
import partGroupListService from './partGroupList.svc';

let partGroupList = angular.module('partGroupList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgrouplist', {
                url: '/partgrouplist',
                template: '<partgrouplist></partgrouplist>'
            });
    })
.directive('partgrouplist', partGroupListComponent)
.factory('partGroupListService', partGroupListService.factory);

export default partGroupList;
