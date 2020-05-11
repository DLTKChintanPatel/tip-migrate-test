'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureTiService from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.svc';

import template from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.html!text';
import controller from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.controller';


let tcManageIndentureTiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureTi = angular.module( 'sfeTcManageIndentureTi', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureti', {
                "url":      '/sfetcmanageindentureti',
                "template": '<sfetcmanageindentureti></sfetcmanageindentureti>'
            } );
    } )
    .directive( 'sfetcmanageindentureti', tcManageIndentureTiComponent )
    .factory( 'tcManageIndentureTiService', tcManageIndentureTiService.factory );

export default tcManageIndentureTi;