// LINT_TAG DDED1D7AEC7236F74DB02591ECE00977985E3BD258749EAC795B298A269407CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsComponent from './workInstructionSpecificInstructions.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionSpecificInstructionsService from './workInstructionSpecificInstructions.svc';
import workInstructionSpecificInstructionsList from './workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList';
import workInstructionSpecificInstructionsData from './workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData';

import 'angular-ui-sortable';

let workInstructionSpecificInstructions = angular.module('workinstructionspecificinstructions', [
    'ui.router',
    'ui.bootstrap',
    workInstructionSpecificInstructionsList.name, workInstructionSpecificInstructionsData.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificinstructions', {
                //abstract: true,
                url: '/workinstructionspecificinstructions',
                template: '<workinstructionspecificinstructions></workinstructionspecificinstructions>'
            });
    })
.directive('workinstructionspecificinstructions', workInstructionSpecificInstructionsComponent)
.factory('workinstructionspecificinstructionsservice', workInstructionSpecificInstructionsService.factory);
export default workInstructionSpecificInstructions;