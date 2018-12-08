// LINT_TAG 905C4E4CE653BD78AD5E17E91B59F0E028A3FEE4EF3340E20B8B46977767024
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import commonCalibrationComponent from './commonCalibration.component';
import commonCalibrationService from './commonCalibration.svc';
import commonCalibrationDomain from './commonCalibration.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import commonCalibrationQuery from './commonCalibrationQuery/commonCalibrationQuery';
import commonCalibrationList from './commonCalibrationList/commonCalibrationList';
import commonCalibrationDetail from './commonCalibrationDetail/commonCalibrationDetail';
import commonCalibrationReview from './commonCalibrationReview/commonCalibrationReview';

let CommonCalibration = angular.module( 'app.commoncalibration', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    commonCalibrationQuery.name,
    commonCalibrationList.name,
    commonCalibrationDetail.name,
    commonCalibrationReview.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.commoncalibration', {
                "abstract": true,
                "url":      '/commoncalibration',
                "template": '<commoncalibration></commoncalibration>'
            } );
    } )
    .directive( 'commoncalibration', commonCalibrationComponent )
    .factory( 'commoncalibrationdomain', commonCalibrationDomain.factory )
    .factory( 'commonCalibrationService', commonCalibrationService.factory );

export default CommonCalibration;