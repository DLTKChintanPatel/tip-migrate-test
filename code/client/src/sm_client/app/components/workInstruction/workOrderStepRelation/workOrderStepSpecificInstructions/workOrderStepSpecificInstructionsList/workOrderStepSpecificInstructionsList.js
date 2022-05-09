// LINT_TAG 1A66BFC17C306B5AEDC2472D142E3550C0F4A6CE5395D628F0EF7F00BC8C7C22
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsListComponent from './../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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