'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureIpComponent from './tcManageIndentureIp.component';
import tcManageIndentureIpService from './tcManageIndentureIp.svc';

let tcManageIndentureIp = angular.module( 'tcManageIndentureIp', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureip', {
                "url":      '/tcmanageindentureip',
                "template": '<tcmanageindentureip></tcmanageindentureip>'
            } );
    } )
    .directive( 'tcmanageindentureip', tcManageIndentureIpComponent )
    .factory( 'tcManageIndentureIpService', tcManageIndentureIpService.factory );

export default tcManageIndentureIp;