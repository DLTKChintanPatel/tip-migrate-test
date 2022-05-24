'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureRoutingService from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.svc';

import template from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.html-modified.js';
import controller from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.controller';


let tcManageIndentureRoutingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureRouting = angular.module( 'sfeTcManageIndentureRouting', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturerouting', {
                "url":      '/sfetcmanageindenturerouting',
                "template": '<sfetcmanageindenturerouting></sfetcmanageindenturerouting>'
            } );
    } )
    .directive( 'sfetcmanageindenturerouting', tcManageIndentureRoutingComponent )
    .factory( 'tcManageIndentureRoutingService', tcManageIndentureRoutingService.factory );

export default tcManageIndentureRouting;