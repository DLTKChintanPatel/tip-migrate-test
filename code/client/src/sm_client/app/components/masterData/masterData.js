// LINT_TAG 127F3BE28FABE18F7A311250ECDAD88D9A5A7BFAB3ED691FDD6F78B17A7DA9D1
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
// import mdWorkOrder from './mdWorkOrder1/mdWorkOrder';
// import workOrder from './mdWorkOrder1/workOrder/workOrder';
import woQuery from './mdWorkOrder1/woQuery/woQuery';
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
    // mdWorkOrder.name,
   // mdRouting.name,
   // mdRoutingList.name,
    // workOrder.name,
    // woQuery.name,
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
