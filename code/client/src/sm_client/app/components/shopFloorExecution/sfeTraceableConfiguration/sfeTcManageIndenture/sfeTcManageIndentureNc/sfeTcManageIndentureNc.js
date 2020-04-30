'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureNcService from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.svc';

import template from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.html!text';
import controller from '../../../../traceableconfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.controller';


let tcManageIndentureNcComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureNc = angular.module( 'sfeTcManageIndentureNc', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturenc', {
                "url":      '/sfetcmanageindenturenc',
                "template": '<sfetcmanageindenturenc></sfetcmanageindenturenc>'
            } );
    } )
    .directive( 'sfetcmanageindenturenc', tcManageIndentureNcComponent )
    .factory( 'tcManageIndentureNcService', tcManageIndentureNcService.factory );

export default tcManageIndentureNc;