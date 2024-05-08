'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetUsageIPComponent from './assetUsageIP.component';
import assetUsageIPService from './assetUsageIP.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let assetUsageIPModule = angular.module('assetUsageIP', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.assetusageip', {
                url: '/assetusageip',
                params: { data: null },
                template: '<assetusageip></assetusageip>'
            });
    })
.directive('assetusageip', assetUsageIPComponent)
.factory('assetUsageIPService', assetUsageIPService.factory);


export default assetUsageIPModule;
