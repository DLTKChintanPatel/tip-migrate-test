// LINT_TAG A862F1049D393707042BE2C239777E6DD9B8FC63A22B6F1BC71A1E06520056CE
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