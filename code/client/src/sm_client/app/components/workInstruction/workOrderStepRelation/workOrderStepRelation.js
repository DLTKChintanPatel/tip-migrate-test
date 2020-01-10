// LINT_TAG 5BFC1EB5617D7B3F0335395603F8C8A15B2746DE828445004255973B6F65C617
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workOrderStepRelationComponent from './workOrderStepRelation.component';
import workOrderStepRelationService from './workOrderStepRelation.svc';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import workCenterFind from '../../common/workCenterFind/workCenterFind';
import departmentFindForm from '../../common/departmentFindForm/departmentFindForm';
import workOrderStepSpecificCriteria from './workOrderStepSpecificCriteria/workOrderStepSpecificCriteria';
import workOrderStepSpecificInstructions from './workOrderStepSpecificInstructions/workOrderStepSpecificInstructions';
import workOrdeStepWorkOrderApproval from './workOrderStepWorkOrderApproval/workOrderStepWorkOrderApproval';

let workOrderStepRelation = angular.module('workOrderStepRelation', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    operationFindForm.name,
    workCenterFind.name,
    departmentFindForm.name,
    workOrderStepSpecificCriteria.name,
    workOrderStepSpecificInstructions.name,
    workOrdeStepWorkOrderApproval.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation', {
                "url":      '/workordersteprelation',
                "template": '<workordersteprelation></workordersteprelation>'
            });
    })
    .directive('workordersteprelation', workOrderStepRelationComponent)
    .factory('workOrderStepRelationService', workOrderStepRelationService.factory);

export default workOrderStepRelation;