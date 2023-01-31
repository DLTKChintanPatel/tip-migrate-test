// LINT_TAG FC073231BE781BCC43B19A812CAD90DC3DFC0AFD67904E1FCA40990E86B1F091
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import dataSegmentFindForm from './../../../../common/dataSegmentFindForm/dataSegmentFindForm';
import operationCustomDataCaptureComponent from './../../../../codeMaintenance/operationCodeOld/operationCustomDataCapture/operationCustomDataCapture.component';
import operationCustomDataCaptureService from './../../../../codeMaintenance/operationCodeOld/operationCustomDataCapture/operationCustomDataCapture.svc';

let mdManufacturingPlanOperationCodeDataCapture = angular.module( 'mdManufacturingPlanOperationCodeDataCapture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    dataSegmentFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture', {
                "url":      '/mdmanufacturingplanoperationcodedatacapture',
                "template": '<mdmanufacturingplanoperationcodedatacapture></mdmanufacturingplanoperationcodedatacapture>'
            } );
    } )
    .directive( 'mdmanufacturingplanoperationcodedatacapture', operationCustomDataCaptureComponent )
    .factory( 'operationCustomDataCaptureService', operationCustomDataCaptureService.factory );

export default mdManufacturingPlanOperationCodeDataCapture;