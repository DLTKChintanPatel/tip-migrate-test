'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcdeviceapprovalComponent from './tcdeviceapproval.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let tcdeviceapprovalModule = angular.module('tcdeviceapproval', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('tcdeviceapproval', {
                url: '/tcdeviceapproval',
                template: '<tcdeviceapproval></tcdeviceapproval>'
            });
    })
.directive('tcdeviceapproval', tcdeviceapprovalComponent);

export default tcdeviceapprovalModule;
