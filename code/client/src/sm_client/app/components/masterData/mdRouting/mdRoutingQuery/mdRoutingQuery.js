'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingQueryComponent from './mdRoutingQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import mdRoutingQueryService from './mdRoutingQuery.svc';

import 'angular-ui-sortable';

let mdRoutingQuery = angular.module('mdroutingquery', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingquery', {
                //abstract: true,
                url: '/mdroutingquery',
                template: '<mdroutingquery></mdroutingquery>'
            });
    })
.directive('mdroutingquery', mdRoutingQueryComponent)
.factory('mdroutingqueryservice', mdRoutingQueryService.factory);
export default mdRoutingQuery;