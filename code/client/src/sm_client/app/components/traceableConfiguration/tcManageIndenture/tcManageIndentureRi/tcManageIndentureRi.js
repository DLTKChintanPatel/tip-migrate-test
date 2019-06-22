'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import tcManageIndentureRiComponent from './tcManageIndentureRi.component';
import tcManageIndentureRiService from './tcManageIndentureRi.svc';

let tcManageIndentureRi = angular.module( 'tcManageIndentureRi', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureRi', {
                "url":      '/tcmanageindentureRi',
                "template": '<tcmanageindentureRi></tcmanageindentureRi>'
            } );
    } )
    .directive( 'tcmanageindentureRi', tcManageIndentureRiComponent )
    .factory( 'tcManageIndentureRiService', tcManageIndentureRiService.factory );

export default tcManageIndentureRi;