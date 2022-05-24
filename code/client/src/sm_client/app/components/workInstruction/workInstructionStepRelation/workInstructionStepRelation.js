// LINT_TAG ABCCEE69983E704795A922584F315BC150C0BAFD2488CB6C9FD4A4FB3ED37806
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionStepRelationComponent from './workInstructionStepRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionStepRelationService from './workInstructionStepRelation.svc';
import workInstructionStepSpecificCriteria from './workInstructionStepSpecificCriteria/workInstructionStepSpecificCriteria';
import workInstructionStepSpecificInstructions from './workInstructionStepSpecificInstructions/workInstructionStepSpecificInstructions';

import 'angular-ui-sortable';

let workInstructionStepRelation = angular.module('workinstructionsteprelation', [
    'ui.router',
    'ui.bootstrap',
    workInstructionStepSpecificCriteria.name,
    workInstructionStepSpecificInstructions.name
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