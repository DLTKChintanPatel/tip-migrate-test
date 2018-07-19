'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionStepRelationComponent from './sfeWorkInstructionStepRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionStepRelationService from './sfeWorkInstructionStepRelation.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionStepRelation = angular.module('sfeworkinstructionsteprelation', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionsteprelation', {
                //abstract: true,
                url: '/sfeworkinstructionsteprelation',
                template: '<sfeworkinstructionsteprelation></sfeworkinstructionsteprelation>'
            });
    })
.directive('sfeworkinstructionsteprelation', sfeWorkInstructionStepRelationComponent)
.factory('sfeworkinstructionsteprelationservice', sfeWorkInstructionStepRelationService.factory);
export default sfeWorkInstructionStepRelation;