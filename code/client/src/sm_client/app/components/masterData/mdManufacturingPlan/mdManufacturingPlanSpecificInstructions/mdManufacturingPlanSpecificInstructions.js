'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mfgSpecificInstructionQuery from './MdMfgSpecificInstructionQuery/MdMfgSpecificInstructionQuery';
import mfgSpecificInstructionList from './MdMfgSpecificInstructionList/MdMfgSpecificInstructionList';
import mfgSpecificInstructionDetails from './MdMfgSpecificInstructionDetails/MdMfgSpecificInstructionDetails';

import specificInstructionComponent from '../../../codeMaintenance/specificInstruction/specificInstruction.component';

let mdManufacturingPlanSpecificInstructions = angular.module('mdManufacturingPlanSpecificInstructions', [
    'ui.router',
    'ui.bootstrap',
    mfgSpecificInstructionQuery.name,
    mfgSpecificInstructionList.name,
    mfgSpecificInstructionDetails.name
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions', {
        url: '/mdmanufacturingplanspecificinstructions',
        template: '<mdmanufacturingplanspecificinstructions></mdmanufacturingplanspecificinstructions>'
    });
})
.directive('mdmanufacturingplanspecificinstructions', specificInstructionComponent)

export default mdManufacturingPlanSpecificInstructions;