'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcDeviceApprovalComponent from './tcDeviceApproval.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let tcDeviceApprovalModule = angular.module('tcDeviceApproval', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tcdeviceapproval', {
                url: '/tcdeviceapproval',
                params: { data: null },
                template: '<tcdeviceapproval></tcdeviceapproval>'
            });
    })
.directive('tcdeviceapproval', tcDeviceApprovalComponent);

export default tcDeviceApprovalModule;
