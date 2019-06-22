'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetManagementComponent from './assetManagement.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import updateLocation from './updateLocation/updateLocation';
import assetHome from './assetHome/assetHome';
import assetCheckOut from './assetCheckOut/assetCheckOut';
import assetCheckIn from './assetCheckIn/assetCheckIn';
import assetUsageWO from './assetUsageWO/assetUsageWO';
import assetUsageIP from './assetUsageIP/assetUsageIP';
import assetManagementDomain from './assetManagement.domain';

let assetManagementModule = angular.module('app.assetmanagement', [
    'ui.router',
    'ui.bootstrap',
    updateLocation.name,
    assetHome.name,
    assetCheckOut.name,
    assetCheckIn.name,
    assetUsageWO.name,
    assetUsageIP.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement', {
                abstract: true,
                url: '/assetmanagement',
                template: '<assetmanagement></assetmanagement>'
            });
    })
.directive('assetmanagement', assetManagementComponent)
.factory('assetManagementDomain', assetManagementDomain.factory);

export default assetManagementModule;
