'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';
import tcManageIndentureConfigComponent from './tcManageIndentureConfig.component';
import tcManageIndentureConfigService from './tcManageIndentureConfig.service';

let tcManageIndentureConfig = angular.module( 'tcManageIndentureConfig', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureconfig', {
                "url":      '/tcmanageindentureconfig',
                "template": '<tcmanageindentureconfig></tcmanageindentureconfig>'
            } );
    } )
    .directive( 'tcmanageindentureconfig', tcManageIndentureConfigComponent )
    .factory( 'tcManageIndentureConfigService', tcManageIndentureConfigService.factory );

export default tcManageIndentureConfig;