// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import dataSegmentFindForm from './../../../../common/dataSegmentFindForm/dataSegmentFindForm';
import operationCustomDataCaptureComponent from './../../../../codeMaintenance/operationCode/operationCustomDataCapture/operationCustomDataCapture.component';

let mdManufacturingPlanOperationCodeDataCapture = angular.module( 'mdManufacturingPlanOperationCodeDataCapture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    dataSegmentFindForm.name
] )
.config( ( $stateProvider, $urlRouterProvider )=>{
    $urlRouterProvider.otherwise( '/' );

    $stateProvider
        .state( 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture', {
            url:    '/mdmanufacturingplanoperationcodedatacapture',
            template: '<mdmanufacturingplanoperationcodedatacapture></mdmanufacturingplanoperationcodedatacapture>'
        } );
} )
.directive( 'mdmanufacturingplanoperationcodedatacapture', operationCustomDataCaptureComponent );

export default mdManufacturingPlanOperationCodeDataCapture;