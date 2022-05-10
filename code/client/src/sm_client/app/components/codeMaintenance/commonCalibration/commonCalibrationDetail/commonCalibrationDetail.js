// LINT_TAG B93A651D65CC994C38C009E03061C83EDD6B0B7D783780F79CCF097BE2CA077C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import commonCalibrationDetailComponent from './commonCalibrationDetail.component';
import commonCalibrationDetailService from './commonCalibrationDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let CommonCalibrationDetail = angular.module( 'commoncalibrationdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.commoncalibration.commoncalibrationdetail', {
                "url":      '/commoncalibrationdetail',
                "template": '<commoncalibrationdetail></commoncalibrationdetail>'
            } );
    } )
    .directive( 'commoncalibrationdetail', commonCalibrationDetailComponent )
    .factory( 'commonCalibrationDetailService', commonCalibrationDetailService.factory );

export default CommonCalibrationDetail;