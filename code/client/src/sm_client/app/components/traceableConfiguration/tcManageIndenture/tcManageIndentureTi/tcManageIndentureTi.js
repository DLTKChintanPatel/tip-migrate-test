'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureTiComponent from './tcManageIndentureTi.component';
import tcManageIndentureTiService from './tcManageIndentureTi.svc';

let tcManageIndentureTi = angular.module( 'tcManageIndentureTi', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureti', {
                "url":      '/tcmanageindentureti',
                "template": '<tcmanageindentureti></tcmanageindentureti>'
            } );
    } )
    .directive( 'tcmanageindentureti', tcManageIndentureTiComponent )
    .factory( 'tcManageIndentureTiService', tcManageIndentureTiService.factory );

export default tcManageIndentureTi;