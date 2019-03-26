// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import serialNumAssignmentsQueryComponent from './serialNumAssignmentsQuery.component';
import serialNumAssignmentsQueryService from './serialNumAssignmentsQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import modelNumberFindForm from '../../../../common/modelNumberFindForm/modelNumberFindForm';
import serialAssignFindForm from '../../../../common/serialAssignFindForm/serialAssignFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../../common/contractFindForm/contractFindForm';
import customerFindForm from '../../../../common/customerFindForm/customerFindForm';

let serialNumAssignmentsQuery = angular.module('serialNumAssignmentsQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', 'partnumberfindform', 'operationfindform','workorderfindform',
    'locationfindform','modelnumberfindform','serialassignfindform','projectfindform','contractfindform','customerfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.serialnumassignments.serialnumassignmentsquery', {
                url: '/serialnumassignmentsquery',
                template: '<serialnumassignmentsquery></serialnumassignmentsquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('serialnumassignmentsquery', serialNumAssignmentsQueryComponent)
.factory('serialNumAssignmentsQueryService', serialNumAssignmentsQueryService.factory);

export default serialNumAssignmentsQuery;