// LINT_TAG 70D15E75B89492DDB95BF936722AC418C3DD20EB9B278CE919E8F01FF7D071E5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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