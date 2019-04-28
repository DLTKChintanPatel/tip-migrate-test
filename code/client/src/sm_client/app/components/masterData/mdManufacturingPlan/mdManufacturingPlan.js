'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';

import mdManufacturingPlanComponent from './mdManufacturingPlan.component';
import mdManufacturingPlanDomain from './mdManufacturingPlan.domain';
import mdManufacturingPlanService from './mdManufacturingPlan.svc';

import mdManufacturingPlanFormView from './mdManufacturingPlanFormView/mdManufacturingPlanFormView';
import mdManufacturingPlanOperationCode from './mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCode';


import mdManufacturingPlanList from './mdManufacturingPlanList/mdManufacturingPlanList';
import mdManufacturingPlanSpecificInstructions from './mdManufacturingPlanSpecificInstructions/mdManufacturingPlanSpecificInstructions';
import mdManufacturingPlanApproval from './mdManufacturingPlanApproval/mdManufacturingPlanApproval';
import mdManufacturingPlanRouting from './mdManufacturingPlanRouting/mdManufacturingPlanRouting';

import queryBuilder from './../../common/queryBuilder/queryBuilder';
import tipqaUi from './../../common/tipqaui/tipqaUi';
let mdManufacturingPlan = angular.module('mdManufacturingPlan', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanFormView.name,
    mdManufacturingPlanApproval.name,
    mdManufacturingPlanOperationCode.name,
    mdManufacturingPlanSpecificInstructions.name,
    mdManufacturingPlanList.name,
    queryBuilder.name,
    tipqaUi.name,
    mdManufacturingPlanRouting.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider.state('app.masterdata.mdmanufacturingplan', {
        abstract: false,
        url: '/mdmanufacturingplan',
        template: '<mdmanufacturingplan></mdmanufacturingplan>'
    });
})
.directive('mdmanufacturingplan', mdManufacturingPlanComponent)
.factory('mdManufacturingPlanDomain', mdManufacturingPlanDomain.factory)
.factory('mdManufacturingPlanService', mdManufacturingPlanService.factory)

export default mdManufacturingPlan;
