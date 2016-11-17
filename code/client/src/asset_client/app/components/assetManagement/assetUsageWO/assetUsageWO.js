'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetUsageWOComponent from './assetUsageWO.component';
import assetUsageWOService from './assetUsageWO.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let assetUsageWOModule = angular.module('assetUsageWO', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.assetusagewo', {
                url: '/assetusagewo',
                params: { data: null },
                template: '<assetusagewo></assetusagewo>'
            });
    })
.directive('assetusagewo', assetUsageWOComponent)
.factory('assetUsageWOService', assetUsageWOService.factory);


export default assetUsageWOModule;
