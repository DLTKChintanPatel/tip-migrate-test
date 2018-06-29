'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import tcDetailService from '../../../traceableconfiguration/tcDetail/tcDetail.svc';
// import sfeTcManageIndentureConfig from '../sfeTcManageIndenture/sfeTcManageIndentureConfig/sfeTcManageIndentureConfig'

import template from '../../../traceableconfiguration/tcDetail/tcDetail.html!text';
import controller from '../../../traceableconfiguration/tcDetail/tcDetail.controller';

let tcDetailComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcDetail = angular.module( 'sfeTcDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    // , sfeTcManageIndentureConfig.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', {
                "url":      '/sfetcdetail',
                "params": {
                    "serialNum": null,
                    "partNumber":   null,
                    "snSetup":      null,
                    "snPwadmin":    null
                },
                "template": '<sfetcdetail></sfetcdetail>'
            } );
    } )
    .directive( 'sfetcdetail', tcDetailComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default tcDetail;