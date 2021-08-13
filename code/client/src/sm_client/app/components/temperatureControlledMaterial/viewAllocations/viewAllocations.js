// LINT_TAG 5C34862BC4E7C9F3CA3E5886167EA06AD194E0C0FE4BE9C2A6518C4B6D802D31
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
import messageDialogBox from './../../messageDialogBox/messageDialogBox';

let viewAllocations = angular.module('app.viewAllocations', [
    'ui.router',
    'ui.bootstrap',
    viewAllocationsList.name,
    queryBuilder.name,
    tipqaUi.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewallocations', {
                "abstract": true,
                "url":      '/viewallocations',
                "template": '<viewallocations></viewallocations>'
            });
    })
    .directive('viewallocations', viewAllocationsComponent)
    .factory('viewAllocationsDomain', viewAllocationsDomain.factory)
    .factory('viewAllocationsService', viewAllocationsService.factory);
export default viewAllocations;
