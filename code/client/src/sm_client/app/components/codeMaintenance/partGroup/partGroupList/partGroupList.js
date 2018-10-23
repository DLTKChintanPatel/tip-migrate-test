// LINT_TAG 4498A6045ADB421BFE8E60E9B27F6F3981F63AFE32FAF6C61CD030BB0A3D07BF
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
