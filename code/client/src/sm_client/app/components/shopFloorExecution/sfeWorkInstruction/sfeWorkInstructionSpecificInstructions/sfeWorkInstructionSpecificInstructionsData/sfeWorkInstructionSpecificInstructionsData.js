'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionSpecificInstructionsDataComponent from './sfeWorkInstructionSpecificInstructionsData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionSpecificInstructionsDataService from './sfeWorkInstructionSpecificInstructionsData.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionSpecificInstructionsData = angular.module('sfeworkinstructionspecificinstructionsData', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificinstructions.sfeworkinstructionspecificinstructionsdata', {
                //abstract: true,
                url: '/sfeworkinstructionspecificinstructions',
                template: '<sfeworkinstructionspecificinstructionsdata></sfeworkinstructionspecificinstructionsdata>'
            });
    })
.directive('sfeworkinstructionspecificinstructionsdata', sfeWorkInstructionSpecificInstructionsDataComponent)
.factory('sfeworkinstructionspecificinstructionsdataservice', sfeWorkInstructionSpecificInstructionsDataService.factory);
export default sfeWorkInstructionSpecificInstructionsData;