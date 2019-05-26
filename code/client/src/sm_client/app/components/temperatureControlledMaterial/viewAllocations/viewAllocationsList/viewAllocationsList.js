// LINT_TAG 9546E78CF9258D9C7AA5EE2A91B39797F6129D0FE3C0BEC2A6FF29421AFC6A56
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import viewAllocationsListComponent from './viewAllocationsList.component';
import viewAllocationsListService from './viewAllocationsList.svc';
import conditionalFormatting from '../../../common/conditionFormat/conditionFormat';

let viewAllocationsList = angular.module('viewAllocationsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', conditionalFormatting.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewallocations.viewallocationslist', {
                "url":      '/viewallocationslist',
                "template": '<viewallocationslist></viewallocationslist>'
            });
    })
    .directive('viewallocationslist', viewAllocationsListComponent)
    .factory('viewAllocationsListService', viewAllocationsListService.factory);

export default viewAllocationsList;
