'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableConfigurationComponent from './traceableConfiguration.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import traceableConfigurationService from './traceableConfiguration.svc';
import tcList from './tcList/tcList';
import tcDetail from './tcDetail/tcDetail';
import tcManageIndenture from './tcManageIndenture/tcManageIndenture';
import deviceApproval from './deviceApproval/deviceApproval';
import traceableConfigurationDomain from './traceableConfiguration.domain';

import 'angular-ui-sortable';

let traceableConfiguration = angular.module( 'app.traceableconfiguration', [
    'ui.router',
    'ui.bootstrap',
    tcList.name,
    tcDetail.name,
    deviceApproval.name,
    tcManageIndenture.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration', {
                "abstract": true,
                "url":      '/traceableconfiguration',
                "template": '<traceableconfiguration></traceableconfiguration>'
            } );
    } )
    .directive( 'traceableconfiguration', traceableConfigurationComponent )
    .factory( 'traceableconfigurationdomain', traceableConfigurationDomain.factory )
    .factory( 'traceableconfigurationservice', traceableConfigurationService.factory );
export default traceableConfiguration;