'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import traceableConfigurationService from '../../traceableConfiguration/traceableConfiguration.svc';
import tcList from './sfeTcList/sfeTcList';
import tcDetail from './sfeTcDetail/sfeTcDetail';
import deviceApproval from './sfeDeviceApproval/sfeDeviceApproval';
import tcMassDataEntry from './sfeTcMassDataEntry/sfeTcMassDataEntry';
import tcManageIndenture from './sfeTcManageIndenture/sfeTcManageIndenture';
import traceableConfigurationDomain from '../../traceableConfiguration/traceableConfiguration.domain';
import 'angular-ui-sortable';
import template from './sfeTraceableConfiguration.html-modified.js';
import controller from '../../traceableConfiguration/traceableConfigurationState.controller';

let sfeTraceableConfigurationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let sfeTraceableConfiguration = angular.module( 'sfeTraceableConfiguration', [
    'ui.router',
    'ui.bootstrap',
    tcList.name,
    tcDetail.name,
    tcManageIndenture.name,
    deviceApproval.name,
 //   tcManageIndenture.name,
    tcMassDataEntry.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration', {
                "abstract": true,
                "url":      '/sfetraceableconfiguration',
                "template": '<sfetraceableconfiguration></sfetraceableconfiguration>'
            } );
    } )
    .directive( 'sfetraceableconfiguration', sfeTraceableConfigurationComponent )
    .factory( 'sfetraceableconfigurationdomain', traceableConfigurationDomain.factory )
    .factory( 'sfetraceableconfigurationservice', traceableConfigurationService.factory );
export default sfeTraceableConfiguration;