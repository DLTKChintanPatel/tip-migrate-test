// LINT_TAG 2FE3CE9990C8BF9A0DDFE3214E1E96165FD7096BCD1276ACE9DC561DC8E76EF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import masterDataComponent from './masterData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import masterDataService from './masterData.svc';
import mdWorkOrder from './mdWorkOrder/mdWorkOrder';
import workOrder from './mdWorkOrder/workOrder/workOrder';
import woQuery from './mdWorkOrder/woQuery/woQuery';
import masterDataDomain from './masterData.domain';
import mdRouting from './mdRouting/mdRouting';
import mdRoutingList from './mdRouting/mdRoutingList/mdRoutingList';

//import mdManufacturingPlan from './mdManufacturingPlan/mdManufacturingPlan';
//import projectToPlanApprovalRelation from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation';

//import planningType from './General/planningType/planningType';
import 'angular-ui-sortable';

let masterData = angular.module('app.masterdata', [
    'ui.router',
    'ui.bootstrap',
    mdWorkOrder.name,
    mdRouting.name,
    mdRoutingList.name,
    workOrder.name,
    woQuery.name,
   // mdManufacturingPlan.name,
    //projectToPlanApprovalRelation.name,
    // planningType.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata', {
                //abstract: true,
                "url":      '/masterdata',
                "template": '<masterdata></masterdata>'
            });
    })
    .directive('masterdata', masterDataComponent)
    .factory('masterdatadomain', masterDataDomain.factory)
    .factory('masterdataservice', masterDataService.factory);
export default masterData;
