// LINT_TAG 6C363A7D8E2A27A1F661B40950A18794640739180C2F46445AB5429D438F5A10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import viewAllocationsListComponent from './viewAllocationsList.component';
import viewAllocationsListService from './viewAllocationsList.svc';

let viewAllocationsList = angular.module('viewAllocationsList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewallocations.viewallocationslist', {
                url: '/viewallocationslist',
                template: '<viewallocationslist></viewallocationslist>'
            });
    })
.directive('viewallocationslist', viewAllocationsListComponent)
.factory('viewAllocationsListService', viewAllocationsListService.factory);

export default viewAllocationsList;
