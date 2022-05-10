// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCustomDataCaptureComponent from './operationCustomDataCapture.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCustomDataCaptureService from './operationCustomDataCapture.svc';
import 'angular-ui-sortable';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';
import DataSegmentFindForm from './../../../common/dataSegmentFindForm/dataSegmentFindForm';

let operationCustomDataCapture = angular.module( 'operationcustomdatacapture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'datasegmentfindform'
    // 'adminuidrawer','tipqauicomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.operationcode.operationcustomdatacapture', {
                "url":      '/operationcustomdatacapture',
                "template": '<operationcustomdatacapture></operationcustomdatacapture>'
            } );
    } )
    .directive( 'operationcustomdatacapture', operationCustomDataCaptureComponent )
    .factory( 'operationCustomDataCaptureService', operationCustomDataCaptureService.factory );

export default operationCustomDataCapture;