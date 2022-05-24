// LINT_TAG C2EC9D6736BD2B4935583601532300A6B2A0B7C13AC3ADF4F3875910D6D2BCDE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcDetailService from '../../../traceableConfiguration/tcDetail/tcDetail.svc';
// import sfeTcManageIndentureConfig from '../sfeTcManageIndenture/sfeTcManageIndentureConfig/sfeTcManageIndentureConfig'
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import template from '../../../traceableConfiguration/tcDetail/tcDetail.html-modified.js';
import controller from '../../../traceableConfiguration/tcDetail/tcDetail.controller';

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
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform'
    // , sfeTcManageIndentureConfig.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', {
                "url":    '/sfetcdetail',
                "params": {
                    "serialNum":  null,
                    "partNumber": null,
                    "snSetup":    null,
                    "snPwadmin":  null,
                    "ulsn":       null,
                    "accessType": null
                },
                "template": '<sfetcdetail></sfetcdetail>'
            } );
    } )
    .directive( 'sfetcdetail', tcDetailComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default tcDetail;
