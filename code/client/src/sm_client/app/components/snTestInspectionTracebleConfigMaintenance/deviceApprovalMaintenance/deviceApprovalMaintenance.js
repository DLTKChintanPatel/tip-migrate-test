'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import deviceApprovalMaintenanceComponent from './deviceApprovalMaintenance.component';
import deviceApprovalMaintenanceService from './deviceApprovalMaintenance.svc';

let deviceApprovalMaintenance = angular.module('deviceapprovalmaintenance', [
    'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sntestinsptcmaintenance.deviceapprovalmaintenance', {
                url: '/deviceapprovalmaintenance',
                template: '<deviceapprovalmaintenance></deviceapprovalmaintenance>',
            });
    })
.directive('deviceapprovalmaintenance', deviceApprovalMaintenanceComponent)
.factory('deviceApprovalMaintenanceService', deviceApprovalMaintenanceService.factory);

export default deviceApprovalMaintenance;