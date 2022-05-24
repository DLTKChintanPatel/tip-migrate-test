// LINT_TAG DEB353166E4A7C4B421B1131B7689903E717DEB7DB8E38CFD33C24488D0E51A8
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
import workOrderSpecificInstructionsList from './workOrderStepSpecificInstructionsList/workOrderStepSpecificInstructionsList';
import workOrderSpecificInstructionsData from './workOrderStepSpecificInstructionsData/workOrderStepSpecificInstructionsData';

import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import workOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import 'angular-ui-sortable';

let workInstructionSpecificInstructions = angular.module('workorderstepspecificinstructions', [
    'ui.router',
    'ui.bootstrap',
    workOrderSpecificInstructionsList.name,
    workOrderSpecificInstructionsData.name,
    partNumberFindForm.name,
    operationFindForm.name,
    workOrderFindForm.name,
    routeCodeFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderstepspecificinstructions', {
                //abstract: true,
                "url":      '/workorderstepspecificinstructions',
                "template": '<workorderstepspecificinstructions></workorderstepspecificinstructions>'
            });
    })
    .directive('workorderstepspecificinstructions', workInstructionSpecificInstructionsComponent)
    .factory('workinstructionspecificinstructionsservice', workInstructionSpecificInstructionsService.factory);
export default workInstructionSpecificInstructions;