'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureIpService from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.svc';

import template from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.html!text';
import controller from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.controller';


let tcManageIndentureIpComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureIp = angular.module( 'sfeTcManageIndentureIp', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureip', {
                "url":      '/sfetcmanageindentureip',
                "template": '<sfetcmanageindentureip></sfetcmanageindentureip>'
            } );
    } )
    .directive( 'sfetcmanageindentureip', tcManageIndentureIpComponent )
    .factory( 'tcManageIndentureIpService', tcManageIndentureIpService.factory );

export default tcManageIndentureIp;