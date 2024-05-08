'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcDetailConfigurationComponent from './tcDetailConfiguration.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let tcDetailConfigurationModule = angular.module('tcDetailConfiguration', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tcdetailconfiguration', {
                url: '/tcdetailconfiguration',
                params: { data: null },
                template: '<tcdetailconfiguration></tcdetailconfiguration>'
            });
    })
.directive('tcdetailconfiguration', tcDetailConfigurationComponent);

export default tcDetailConfigurationModule;
