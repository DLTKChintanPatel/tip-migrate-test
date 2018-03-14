'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import shopFloorExecutionComponent from './shopFloorExecution.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import shopFloorExecutionService from './shopFloorExecution.svc';
import sfeList from './sfeList/sfeList';
import sfeOperations from './sfeOperations/sfeOperations';
import sfeOperationNotes from './sfeOperationNotes/sfeOperationNotes';
import sfeInstructions from './sfeInstructions/sfeInstructions';
import shopFloorExecutionDomain from './shopFloorExecution.domain';
import 'angular-ui-sortable';

let shopFloorExecution = angular.module('app.shopfloorexecution', [
    'ui.router',
    'ui.bootstrap',
    sfeList.name,
    sfeOperations.name,
    sfeOperationNotes.name,
    sfeInstructions.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution', {
                abstract: true,
                url: '/shopfloorexecution',
                template: '<shopfloorexecution></shopfloorexecution>'
            });
    })
.directive('shopfloorexecution', shopFloorExecutionComponent)
.factory('shopfloorexecutiondomain', shopFloorExecutionDomain.factory)
.factory('shopfloorexecutionservice', shopFloorExecutionService.factory);
export default shopFloorExecution;