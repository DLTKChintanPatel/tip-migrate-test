// LINT_TAG AEAE131603BA523C557E2DA7EA82B290E66F258827657189C6B8DB1BBB147CDF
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
