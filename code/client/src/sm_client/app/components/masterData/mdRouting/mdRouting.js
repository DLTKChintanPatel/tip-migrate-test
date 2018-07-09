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

import 'angular-ui-sortable';

let mdRouting = angular.module('mdrouting', [
    'ui.router',
    'ui.bootstrap',
    mdRoutingList.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting', {
                //abstract: true,
                url: '/mdrouting',
                template: '<mdrouting></mdrouting>'
            });
    })
.directive('mdrouting', mdRoutingComponent)
.factory('mdroutingdomain', mdRoutingDomain.factory)
.factory('mdroutingservice', mdRoutingService.factory);
export default mdRouting;