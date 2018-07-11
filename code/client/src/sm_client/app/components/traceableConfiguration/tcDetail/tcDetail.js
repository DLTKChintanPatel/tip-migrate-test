'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import tcDetailComponent from './tcDetail.component';
import tcDetailService from './tcDetail.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let tcDetail = angular.module( 'tcDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcdetail', {
                "url":  '/tcdetail',
                "params": {
                    "serialNum": null,
                    "partNumber":   null,
                    "snSetup":      null,
                    "snPwadmin":    null
                },
                "template": '<tcdetail></tcdetail>'
            } );
    } )
    .directive( 'tcdetail', tcDetailComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default tcDetail;