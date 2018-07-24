'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionSpecificInstructionsListComponent from './sfeWorkInstructionSpecificInstructionsList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionSpecificInstructionsListService from './sfeWorkInstructionSpecificInstructionsList.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionSpecificInstructionsList = angular.module('sfeworkinstructionspecificinstructionslist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificinstructions.sfeworkinstructionspecificinstructionslist', {
                //abstract: true,
                url: '/sfeworkinstructionspecificinstructions',
                template: '<sfeworkinstructionspecificinstructionslist></sfeworkinstructionspecificinstructionslist>'
            });
    })
.directive('sfeworkinstructionspecificinstructionslist', sfeWorkInstructionSpecificInstructionsListComponent)
.factory('sfeworkinstructionspecificinstructionslistservice', sfeWorkInstructionSpecificInstructionsListService.factory);
export default sfeWorkInstructionSpecificInstructionsList;