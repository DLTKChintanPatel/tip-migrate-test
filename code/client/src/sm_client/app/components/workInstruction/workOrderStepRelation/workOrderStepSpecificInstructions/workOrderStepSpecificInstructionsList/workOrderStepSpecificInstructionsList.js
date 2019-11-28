// LINT_TAG 9CDCADB3B3B0D1DFFDE117CDD3AD3E4FA6D37E15EC7EACEB14A31478F3B29D3F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsListComponent from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionSpecificInstructionsListService from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.svc';

import 'angular-ui-sortable';

let workInstructionSpecificInstructionsList = angular.module('workorderstepspecificinstructionslist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist', {
                "url":      '/workorderstepspecificinstructionslist',
                "template": '<workorderstepspecificinstructionslist></workorderstepspecificinstructionslist>'
            });
    })
    .directive('workorderstepspecificinstructionslist', workInstructionSpecificInstructionsListComponent)
    .factory('workinstructionspecificinstructionslistservice', workInstructionSpecificInstructionsListService.factory);
export default workInstructionSpecificInstructionsList;