// LINT_TAG 4483CB9567C867C4463BE2ADAE670AC5C0EC373E0DB260AB8F228646D7BEB203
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

let workInstructionSpecificInstructionsData = angular.module('workinstructionstepspecificinstructionsData', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionsdata', {
                //abstract: true,
                "url":      '/workinstructionstepspecificinstructionsdata',
                "template": '<workinstructionstepspecificinstructionsdata></workinstructionstepspecificinstructionsdata>'
            });
    })
    .directive('workinstructionstepspecificinstructionsdata', workInstructionSpecificInstructionsDataComponent)
    .factory('workinstructionspecificinstructionsdataservice', workInstructionSpecificInstructionsDataService.factory);
export default workInstructionSpecificInstructionsData;