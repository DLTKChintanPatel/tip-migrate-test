// LINT_TAG 7B4DD46F87F9D396021A5E47CE4C60007B53561FE03DC2C769A4B596AECFCBBB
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
