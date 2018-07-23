'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionSpecificCriteriaComponent from './sfeWorkInstructionSpecificCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionSpecificCriteriaService from './sfeWorkInstructionSpecificCriteria.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionSpecificCriteria = angular.module('sfeworkinstructionspecificcriteria', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria', {
                //abstract: true,
                url: '/sfeworkinstructionspecificcriteria',
                template: '<sfeworkinstructionspecificcriteria></sfeworkinstructionspecificcriteria>'
            });
    })
.directive('sfeworkinstructionspecificcriteria', sfeWorkInstructionSpecificCriteriaComponent)
.factory('sfeworkinstructionspecificcriteriaservice', sfeWorkInstructionSpecificCriteriaService.factory);
export default sfeWorkInstructionSpecificCriteria;