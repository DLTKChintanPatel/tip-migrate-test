'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureDmComponent from './tcManageIndentureDm.component';
import tcManageIndentureDmService from './tcManageIndentureDm.svc';

let tcManageIndentureDm = angular.module( 'tcManageIndentureDm', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindenturedm', {
                "url":      '/tcmanageindenturedm',
                "template": '<tcmanageindenturedm></tcmanageindenturedm>'
            } );
    } )
    .directive( 'tcmanageindenturedm', tcManageIndentureDmComponent )
    .factory( 'tcManageIndentureDmService', tcManageIndentureDmService.factory );

export default tcManageIndentureDm;