// LINT_TAG 61855A5FEA23D365386B9E1664BA6A17E95075C5FEE1921F913043C5142E5511
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsComponent from './workInstructionSpecificInstructions.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionSpecificInstructionsService from './workInstructionSpecificInstructions.svc';
import workInstructionSpecificInstructionsList from './workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList';
import workInstructionSpecificInstructionsData from './workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData';

import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import workOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import routeCodeFindForm from '../../common/routeCodeFindForm/routeCodeFindForm';
import 'angular-ui-sortable';

let workInstructionSpecificInstructions = angular.module('workinstructionspecificinstructions', [
    'ui.router',
    'ui.bootstrap',
    workInstructionSpecificInstructionsList.name, workInstructionSpecificInstructionsData.name,
    partNumberFindForm.name,
    operationFindForm.name,
    workOrderFindForm.name,
    routeCodeFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificinstructions', {
                //abstract: true,
                "url":      '/workinstructionspecificinstructions',
                "template": '<workinstructionspecificinstructions></workinstructionspecificinstructions>'
            });
    })
    .directive('workinstructionspecificinstructions', workInstructionSpecificInstructionsComponent)
    .factory('workinstructionspecificinstructionsservice', workInstructionSpecificInstructionsService.factory);
export default workInstructionSpecificInstructions;