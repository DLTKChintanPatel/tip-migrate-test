'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingListComponent from './mdRoutingList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdRoutingListService from './mdRoutingList.svc';

import 'angular-ui-sortable';

let mdRoutingList = angular.module('mdroutinglist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutinglist', {
                //abstract: true,
                url: '/mdroutinglist',
                template: '<mdroutinglist></mdroutinglist>'
            });
    })
.directive('mdroutinglist', mdRoutingListComponent)
.factory('mdroutinglistservice', mdRoutingListService.factory);
export default mdRoutingList;