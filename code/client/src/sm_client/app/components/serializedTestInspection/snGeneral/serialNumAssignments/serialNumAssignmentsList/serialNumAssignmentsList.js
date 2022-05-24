// LINT_TAG 86CF4151E97CEF12D7AEF935C9E31D18EDC663FDD98B7C4567CCBB48528619AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import serialNumAssignmentsListComponent from './serialNumAssignmentsList.component';
import serialNumAssignmentsListService from './serialNumAssignmentsList.svc';

let serialNumAssignmentsList = angular.module('serialNumAssignmentsList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.serialnumassignments.serialnumassignmentslist', {
                url: '/serialnumassignmentslist',
                template: '<serialnumassignmentslist></serialnumassignmentslist>',
            });
    })
.directive('serialnumassignmentslist', serialNumAssignmentsListComponent)
.factory('serialNumAssignmentsListService', serialNumAssignmentsListService.factory);

export default serialNumAssignmentsList;