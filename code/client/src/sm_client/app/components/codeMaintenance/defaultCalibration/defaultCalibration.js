// LINT_TAG 905C4E4CE653BD78AD5E17E91B59F0E028A3FEE4EF3340E20B8B46977767024
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import defaultCalibrationComponent from './defaultCalibration.component';
import defaultCalibrationService from './defaultCalibration.svc';
import defaultCalibrationDomain from './defaultCalibration.domain';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import defaultCalibrationQuery from './defaultCalibrationQuery/defaultCalibrationQuery';
import defaultCalibrationList from './defaultCalibrationList/defaultCalibrationList';
import defaultCalibrationDetail from './defaultCalibrationDetail/defaultCalibrationDetail';

let DefaultCalibration = angular.module( 'app.defaultcalibration', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    defaultCalibrationQuery.name,
    defaultCalibrationList.name,
    defaultCalibrationDetail.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
        .state('app.defaultcalibration', {
            abstract: true,
            url: '/defaultcalibration',
            template: '<defaultcalibration></defaultcalibration>'
        });
    } )
    .directive( 'defaultcalibration', defaultCalibrationComponent )
    .factory( 'defaultcalibrationdomain', defaultCalibrationDomain.factory )
    .factory( 'defaultCalibrationService', defaultCalibrationService.factory );

export default DefaultCalibration;