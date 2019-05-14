// LINT_TAG 697CB9E15E77E446C650E09FCE536FBA02D3AF19D61C21C8B47C0E11EC048AA2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingComponent from './mdRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import mdRoutingService from './mdRouting.svc';
import mdRoutingDomain from './mdRouting.domain';
import mdRoutingList from './mdRoutingList/mdRoutingList';
import mdRoutingQuery from './mdRoutingQuery/mdRoutingQuery';
import mdRoutingRoute from './mdRoutingRoute/mdRoutingRoute';
import mdRoutingOpStep from './mdRoutingOpStep/mdRoutingOpStep';
import massUpdateWorkOrder from './mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder';

import 'angular-ui-sortable';

let mdRouting = angular.module('mdrouting', [
    'ui.router',
    'ui.bootstrap',
    mdRoutingList.name,
    mdRoutingQuery.name,
    mdRoutingRoute.name,
    mdRoutingOpStep.name,
    massUpdateWorkOrder.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting', {
                //abstract: true,
                "url":      '/mdrouting',
                "template": '<mdrouting></mdrouting>'
            });
    })
    .directive('mdrouting', mdRoutingComponent)
    .factory('mdroutingdomain', mdRoutingDomain.factory)
    .factory('mdroutingservice', mdRoutingService.factory);
export default mdRouting;