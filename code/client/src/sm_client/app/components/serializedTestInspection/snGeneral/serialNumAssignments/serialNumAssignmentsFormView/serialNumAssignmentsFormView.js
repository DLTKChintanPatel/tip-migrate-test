// LINT_TAG 24D3A14D4EDDE1A5C35E68D101C3FB730F99BA8BBE244041EE32BB50471E011
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import serialNumAssignmentsFormViewComponent from './serialNumAssignmentsFormView.component';
import serialNumAssignmentsFormViewService from './serialNumAssignmentsFormView.svc';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../../common/contractFindForm/contractFindForm';
import customerFindForm from '../../../../common/customerFindForm/customerFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';


let serialNumAssignmentsFormView = angular.module('serialNumAssignmentsFormView', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
    'locationfindform','projectfindform','contractfindform','customerfindform',
    'partnumberfindform','workorderfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.serialnumassignments.serialnumassignmentsformview', {
                url: '/serialnumassignmentsformview',
                template: '<serialnumassignmentsformview></serialnumassignmentsformview>'
            });
    })
.directive('serialnumassignmentsformview', serialNumAssignmentsFormViewComponent)
.factory('serialNumAssignmentsFormViewService', serialNumAssignmentsFormViewService.factory);

export default serialNumAssignmentsFormView;