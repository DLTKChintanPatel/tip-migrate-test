'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureNcComponent from './tcManageIndentureNc.component';
import tcManageIndentureNcService from './tcManageIndentureNc.svc';

let tcManageIndentureNc = angular.module( 'tcManageIndentureNc', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindenturenc', {
                "url":      '/tcmanageindenturenc',
                "template": '<tcmanageindenturenc></tcmanageindenturenc>'
            } );
    } )
    .directive( 'tcmanageindenturenc', tcManageIndentureNcComponent )
    .factory( 'tcManageIndentureNcService', tcManageIndentureNcService.factory );

export default tcManageIndentureNc;