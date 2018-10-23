// LINT_TAG 9137113F90996D7C390DD34FDFC9E59DA54ED0145FD29935F91F022CEB80E03C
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
