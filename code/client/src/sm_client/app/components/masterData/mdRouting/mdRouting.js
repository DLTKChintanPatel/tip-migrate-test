// LINT_TAG 843AB7D5408A9B89C5D447064D60CA2D499103C2B1C89518CCFE6739072B1313
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingComponent from './mdRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdRoutingService from './mdRouting.svc';
import mdRoutingDomain from './mdRouting.domain';
import mdRoutingList from './mdRoutingList/mdRoutingList';
import mdRoutingQuery from './mdRoutingQuery/mdRoutingQuery';
import mdRoutingRoute from './mdRoutingRoute/mdRoutingRoute';
import mdRoutingOpStep from './mdRoutingOpStep/mdRoutingOpStep';
import massUpdateWorkOrder from './mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let mdRouting = angular.module('mdrouting', [
    'ui.router',
    'ui.bootstrap',
    mdRoutingList.name,
    mdRoutingQuery.name,
    mdRoutingRoute.name,
    mdRoutingOpStep.name,
    massUpdateWorkOrder.name,
    messageDialogBox.name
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