'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tcManageIndentureDmService from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.service';

import template from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.html-modified.js';
import controller from '../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.controller';


let tcManageIndentureDmComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureDm = angular.module( 'sfeTcManageIndentureDm', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturedm', {
                "url":      '/sfetcmanageindenturedm',
                "template": '<sfetcmanageindenturedm></sfetcmanageindenturedm>'
            } );
    } )
    .directive( 'sfetcmanageindenturedm', tcManageIndentureDmComponent )
    .factory( 'tcManageIndentureDmService', tcManageIndentureDmService.factory );

export default tcManageIndentureDm;