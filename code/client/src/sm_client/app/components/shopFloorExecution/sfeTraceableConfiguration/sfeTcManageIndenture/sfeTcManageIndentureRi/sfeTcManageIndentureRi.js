'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureRiService from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.service';

import template from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.html-modified.js';
import controller from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.controller';


let tcManageIndentureRiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureRi = angular.module( 'sfeTcManageIndentureRi', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureri', {
                "url":      '/sfetcmanageindentureri',
                "template": '<sfetcmanageindentureri></sfetcmanageindentureri>'
            } );
    } )
    .directive( 'sfetcmanageindentureri', tcManageIndentureRiComponent )
    .factory( 'tcManageIndentureRiService', tcManageIndentureRiService.factory );

export default tcManageIndentureRi;