// LINT_TAG 8F92F2561504E17CADB53100D86191F174B58805F96F1A96B9FBF129FB96FFC5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import tcDetailComponent from './tcDetail.component';
import tcDetailService from './tcDetail.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import partNumberFindForm  from '../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm  from '../../common/operationFindForm/operationFindForm';
import serialAssignFindForm  from '../../common/serialAssignFindForm/serialAssignFindForm';
import receiverFindForm  from '../../common/receiverFindForm/receiverFindForm';
import workOrderFindForm  from '../../common/workOrderFindForm/workOrderFindForm';

let tcDetail = angular.module( 'tcDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform',
    'operationfindform', 'serialassignfindform', 'partnumberfindform', 'receiverfindform', 'workorderfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcdetail', {
                "url":    '/tcdetail',
                "params": {
                    "serialNum":  null,
                    "partNumber": null,
                    "snSetup":    null,
                    "snPwadmin":  null,
                    "ulsn":       null,
                },
                "template": '<tcdetail></tcdetail>'
            } );
    } )
    .directive( 'tcdetail', tcDetailComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default tcDetail;