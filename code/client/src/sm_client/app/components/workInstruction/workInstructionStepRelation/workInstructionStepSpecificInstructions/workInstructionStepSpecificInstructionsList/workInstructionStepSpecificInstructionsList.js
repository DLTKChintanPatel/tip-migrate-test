// LINT_TAG BD3A643C0899F5D42BA85EAC0ED0F7509ABC7BC173E2922303DE789F3D82559B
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

let workInstructionSpecificInstructionsList = angular.module('workinstructionstepspecificinstructionslist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist', {
                "url":      '/workinstructionstepspecificinstructionslist',
                "template": '<workinstructionstepspecificinstructionslist></workinstructionstepspecificinstructionslist>'
            });
    })
    .directive('workinstructionstepspecificinstructionslist', workInstructionSpecificInstructionsListComponent)
    .factory('workinstructionspecificinstructionslistservice', workInstructionSpecificInstructionsListService.factory);
export default workInstructionSpecificInstructionsList;