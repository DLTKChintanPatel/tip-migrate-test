// LINT_TAG CB61D8867503BE2F9C17B4940D1665619E7381B6A4BCE2278A83BC144CB7E8AE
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
import uidForm from '../../../../common/uidForm/uidForm';

let serialNumAssignmentsFormView = angular.module('serialNumAssignmentsFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid',
    'locationfindform', 'projectfindform', 'contractfindform', 'customerfindform',
    'partnumberfindform', 'workorderfindform',
    uidForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.serialnumassignments.serialnumassignmentsformview', {
                "url":      '/serialnumassignmentsformview',
                "template": '<serialnumassignmentsformview></serialnumassignmentsformview>'
            });
    })
    .directive('serialnumassignmentsformview', serialNumAssignmentsFormViewComponent)
    .factory('serialNumAssignmentsFormViewService', serialNumAssignmentsFormViewService.factory);

export default serialNumAssignmentsFormView;