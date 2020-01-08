// LINT_TAG 71AE3716C0754EC3D4FF951728A62B80E11FB2E37AD16AEF1B06B39842C4DE4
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