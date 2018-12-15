'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import commonCalibrationReviewComponent from './commonCalibrationReview.component';
import commonCalibrationReviewService from  './commonCalibrationReview.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let CommonCalibrationReview = angular.module( 'commoncalibrationreview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.commoncalibration.commoncalibrationreview', {
                "url":      '/commoncalibrationreview',
                "template": '<commoncalibrationreview></commoncalibrationreview>'
            } );
    } )
    .directive('commoncalibrationreview', commonCalibrationReviewComponent)
    .factory('commonCalibrationReviewService', commonCalibrationReviewService.factory);

export default CommonCalibrationReview;