// LINT_TAG 98A7314ABD6F4C02C0132E9A27CE754C23DC920355ED7ACBA33013E2732DB427
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsComponent from './../../workInstructionSpecificInstructions/workInstructionSpecificInstructions.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionSpecificInstructionsService from './../../workInstructionSpecificInstructions/workInstructionSpecificInstructions.svc';
import workInstructionSpecificInstructionsList from './workInstructionStepSpecificInstructionsList/workInstructionStepSpecificInstructionsList';
import workInstructionSpecificInstructionsData from './workInstructionStepSpecificInstructionsData/workInstructionStepSpecificInstructionsData';

import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import workOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import 'angular-ui-sortable';

let workInstructionSpecificInstructions = angular.module('workinstructionstepspecificinstructions', [
    'ui.router',
    'ui.bootstrap',
    workInstructionSpecificInstructionsList.name,
    workInstructionSpecificInstructionsData.name,
    partNumberFindForm.name,
    operationFindForm.name,
    workOrderFindForm.name,
    routeCodeFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions', {
                //abstract: true,
                "url":      '/workinstructionstepspecificinstructions',
                "template": '<workinstructionstepspecificinstructions></workinstructionstepspecificinstructions>'
            });
    })
    .directive('workinstructionstepspecificinstructions', workInstructionSpecificInstructionsComponent)
    .factory('workinstructionspecificinstructionsservice', workInstructionSpecificInstructionsService.factory);
export default workInstructionSpecificInstructions;