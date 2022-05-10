'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import defaultCalibrationQueryComponent from './defaultCalibrationQuery.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let DefaultCalibrationQuery = angular.module( 'defaultcalibrationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
        .state('app.defaultcalibration.defaultcalibrationquery', {
            url: '/defaultcalibrationquery',
            template: '<defaultcalibrationquery></defaultcalibrationquery>',
            params: {
                accessType : null, 
            },
        });
    } )
    .directive('defaultcalibrationquery', defaultCalibrationQueryComponent)

export default DefaultCalibrationQuery;