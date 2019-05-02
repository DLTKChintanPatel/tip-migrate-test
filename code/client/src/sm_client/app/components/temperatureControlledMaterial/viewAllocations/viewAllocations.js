// LINT_TAG D0AC555270FFB16FA7CC33E5289FB3FD6AF41C25E706B15BA75A61468C2679AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import viewAllocationsComponent from './viewAllocations.component';
import viewAllocationsService from './viewAllocations.svc';
import viewAllocationsList from './viewAllocationsList/viewAllocationsList';
import viewAllocationsDomain from './viewAllocations.domain';
import queryBuilder from './../../common/queryBuilder/queryBuilder';
import tipqaUi from './../../common/tipqaui/tipqaUi';

let viewAllocations = angular.module('app.viewAllocations', [
    'ui.router',
    'ui.bootstrap',
    viewAllocationsList.name,
    queryBuilder.name,
    tipqaUi.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewallocations', {
                abstract: true,
                url: '/viewallocations',
                template: '<viewallocations></viewallocations>'
            });
    })
.directive('viewallocations', viewAllocationsComponent)
.factory('viewAllocationsDomain', viewAllocationsDomain.factory)
.factory('viewAllocationsService', viewAllocationsService.factory)
export default viewAllocations;
