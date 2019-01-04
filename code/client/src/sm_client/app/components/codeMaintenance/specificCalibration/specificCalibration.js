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
import specificCalibrationComponent from './specificCalibration.component';
import specificCalibrationService from './specificCalibration.svc';
import specificCalibrationDomain from './specificCalibration.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import specificCalibrationQuery from './specificCalibrationQuery/specificCalibrationQuery';
import specificCalibrationList from './specificCalibrationList/specificCalibrationList';
import specificCalibrationDetail from './specificCalibrationDetail/specificCalibrationDetail';

let SpecificCalibration = angular.module( 'app.specificcalibration', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    specificCalibrationQuery.name,
    specificCalibrationList.name,
    specificCalibrationDetail.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
        .state('app.specificcalibration', {
            abstract: true,
            url: '/specificcalibration',
            template: '<specificcalibration></specificcalibration>'
        });
    } )
    .directive( 'specificcalibration', specificCalibrationComponent )
    .factory( 'specificcalibrationdomain', specificCalibrationDomain.factory )
    .factory( 'specificCalibrationService', specificCalibrationService.factory );

export default SpecificCalibration;