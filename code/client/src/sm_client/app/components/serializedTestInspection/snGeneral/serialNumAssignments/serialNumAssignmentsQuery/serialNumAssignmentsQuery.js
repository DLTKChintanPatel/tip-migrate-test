// LINT_TAG C7B5678786C9E5A0989063707EEDA09A9083F6DC8E95214C297A56568F6C6A8A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let serialNumAssignmentsQuery = angular.module('serialNumAssignmentsQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name, partNumberFindForm.name, operationFindForm.name, workOrderFindForm.name,
    locationFindForm.name, modelNumberFindForm.name, serialAssignFindForm.name, projectFindForm.name,
    contractFindForm.name, customerFindForm.name, loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.serialnumassignments.serialnumassignmentsquery', {
                "url":      '/serialnumassignmentsquery',
                "template": '<serialnumassignmentsquery></serialnumassignmentsquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('serialnumassignmentsquery', serialNumAssignmentsQueryComponent)
    .factory('serialNumAssignmentsQueryService', serialNumAssignmentsQueryService.factory);

export default serialNumAssignmentsQuery;