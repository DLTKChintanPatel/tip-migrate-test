'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureConfigService from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.service';

import template from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.html-modified.js';
import controller from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.controller';


let tcManageIndentureConfigComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureConfig = angular.module( 'sfeTcManageIndentureConfig', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig', {
                "url":      '/sfetcmanageindentureconfig',
                "template": '<sfetcmanageindentureconfig></sfetcmanageindentureconfig>'
            } );
    } )
    .directive( 'sfetcmanageindentureconfig', tcManageIndentureConfigComponent )
    .factory( 'tcManageIndentureConfigService', tcManageIndentureConfigService.factory );

export default tcManageIndentureConfig;