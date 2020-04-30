// LINT_TAG 5CB5B06B5FD042A94444A6A3612A1FAC17A98F670A1DB0335BAD5DD1D75FB168
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingComponent from './mdRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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