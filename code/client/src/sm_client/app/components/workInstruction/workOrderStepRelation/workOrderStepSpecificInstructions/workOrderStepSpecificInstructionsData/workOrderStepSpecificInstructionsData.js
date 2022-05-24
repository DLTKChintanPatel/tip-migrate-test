// LINT_TAG 1323FC4B424A90966F0046AECC8B11F796CA9EF439119152D4324A3DB1688FB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsDataComponent from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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