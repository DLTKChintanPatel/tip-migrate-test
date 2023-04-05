// LINT_TAG BD16B2209450178346010118FB57862EC2CFE106A2355A1A808A990EE031D325
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureRiComponent from './tcManageIndentureRi.component';
import tcManageIndentureRiService from './tcManageIndentureRi.svc';

let tcManageIndentureRi = angular.module( 'tcManageIndentureRi', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureri', {
                "url":      '/tcmanageindentureri',
                "template": '<tcmanageindentureri></tcmanageindentureri>'
            } );
    } )
    .directive( 'tcmanageindentureri', tcManageIndentureRiComponent )
    .factory( 'tcManageIndentureRiService', tcManageIndentureRiService.factory );

export default tcManageIndentureRi;