'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureRoutingComponent from './tcManageIndentureRouting.component';
import tcManageIndentureRoutingService from './tcManageIndentureRouting.svc';

let tcManageIndentureRouting = angular.module( 'tcManageIndentureRouting', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindenturerouting', {
                "url":      '/tcmanageindenturerouting',
                "template": '<tcmanageindenturerouting></tcmanageindenturerouting>'
            } );
    } )
    .directive( 'tcmanageindenturerouting', tcManageIndentureRoutingComponent )
    .factory( 'tcManageIndentureRoutingService', tcManageIndentureRoutingService.factory );

export default tcManageIndentureRouting;