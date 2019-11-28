// LINT_TAG 9DA3F492042C000E11A6661A21A0BCD5DBA2C0B20E59AEBDA96192A570C71F4B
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
import workCenterFindForm from '../../common/workCenterFindForm/workCenterFindForm';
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
    workCenterFindForm.name,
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