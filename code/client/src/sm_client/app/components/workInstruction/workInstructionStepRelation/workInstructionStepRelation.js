// LINT_TAG 2BEA194C79F2572489A725FB3077E8ACCE999BC63E5C2A64ECF5C8373156F6DF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionStepRelationComponent from './workInstructionStepRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionStepRelationService from './workInstructionStepRelation.svc';
import workInstructionStepSpecificCriteria from './workInstructionStepSpecificCriteria/workInstructionStepSpecificCriteria';
import workInstructionStepSpecificInstructions from './workInstructionStepSpecificInstructions/workInstructionStepSpecificInstructions';
import workInstructionWorkOrderApproval from './workInstructionStepWorkOrderApproval/workInstructionStepWorkOrderApproval';

import 'angular-ui-sortable';

let workInstructionStepRelation = angular.module('workinstructionsteprelation', [
    'ui.router',
    'ui.bootstrap',
    workInstructionStepSpecificCriteria.name,
    workInstructionStepSpecificInstructions.name,
    workInstructionWorkOrderApproval.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation', {
                //abstract: true,
                "url":      '/workinstructionsteprelation',
                "template": '<workinstructionsteprelation></workinstructionsteprelation>'
            });
    })
    .directive('workinstructionsteprelation', workInstructionStepRelationComponent)
    .factory('workinstructionsteprelationservice', workInstructionStepRelationService.factory);
export default workInstructionStepRelation;