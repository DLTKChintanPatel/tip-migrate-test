// LINT_TAG F2C64C43EAB4727167CA73F2D1457A2BEB783728AE217C650E0A3814CC8730B3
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
import uidForm from '../../common/uidForm/uidForm';
import riTraceSelect from '../../common/riTraceSelect/riTraceSelect';

let tcDetail = angular.module( 'tcDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform',
    'operationfindform', 'serialassignfindform', 'partnumberfindform', 'receiverfindform', 'workorderfindform',
    uidForm.name, riTraceSelect.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcdetail', {
                "url":    '/tcdetail',
                "params": {
                    "serialNum":      null,
                    "lotCode":        null,
                    "dateCode":       null,
                    "traceCode":      null,
                    "heatCode":       null,
                    "partNumber":     null,
                    "workOrder":      null,
                    "receiverNumber": null,
                    "ipsn":           null,
                    "snSetup":        null,
                    "snPwadmin":      null,
                    "ulsn":           null,
                    "accessType":     null
                },
                "template": '<tcdetail></tcdetail>'
            } );
    } )
    .directive( 'tcdetail', tcDetailComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default tcDetail;