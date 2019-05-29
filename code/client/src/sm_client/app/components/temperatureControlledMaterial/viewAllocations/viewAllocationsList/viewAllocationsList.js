// LINT_TAG 4B34B0ACBE3C971BBABAB19A425EF6B02A730FE9F117095CE941508D64A35E7E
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
