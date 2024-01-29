'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableConfigurationComponent from './traceableConfiguration.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import tcList from './tcList/tcList';
import tcDetail from './tcDetail/tcDetail';
import tcDetailConfiguration from './tcDetailConfiguration/tcDetailConfiguration';
import tcDeviceApproval from './tcDeviceApproval/tcDeviceApproval';
import traceableConfigurationDomain from './traceableConfiguration.domain';

let traceableConfigurationModule = angular.module('app.traceableconfiguration', [
    'ui.router',
    'ui.bootstrap',
    tcList.name,
    tcDetail.name,
    tcDetailConfiguration.name,
    tcDeviceApproval.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration', {
                abstract: true,
                url: '/traceableconfiguration',
                template: '<traceableconfiguration></traceableconfiguration>'
            });
    })
.directive('traceableconfiguration', traceableConfigurationComponent)
.factory('traceConfig', traceableConfigurationDomain.factory);

export default traceableConfigurationModule;
