// LINT_TAG EB1640EA8D355A7B611147E0AAF02003123D044A8231C9612F1B13D14A4D3CCA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsDataComponent from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionSpecificInstructionsDataService from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.svc';

import 'angular-ui-sortable';

let workInstructionSpecificInstructionsData = angular.module('workorderstepspecificinstructionsData', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionsdata', {
                //abstract: true,
                "url":      '/workorderstepspecificinstructionsdata',
                "template": '<workorderstepspecificinstructionsdata></workorderstepspecificinstructionsdata>'
            });
    })
    .directive('workorderstepspecificinstructionsdata', workInstructionSpecificInstructionsDataComponent)
    .factory('workinstructionspecificinstructionsdataservice', workInstructionSpecificInstructionsDataService.factory);
export default workInstructionSpecificInstructionsData;