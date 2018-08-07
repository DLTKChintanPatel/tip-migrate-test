// LINT_TAG 9B19645ADC466EC1BA84E7671097087044FF152DE441DB13EE1E4CF65321CEF3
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

import 'angular-ui-sortable';

let workInstructionStepRelation = angular.module('workinstructionsteprelation', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation', {
                //abstract: true,
                url: '/workinstructionsteprelation',
                template: '<workinstructionsteprelation></workinstructionsteprelation>'
            });
    })
.directive('workinstructionsteprelation', workInstructionStepRelationComponent)
.factory('workinstructionsteprelationservice', workInstructionStepRelationService.factory);
export default workInstructionStepRelation;