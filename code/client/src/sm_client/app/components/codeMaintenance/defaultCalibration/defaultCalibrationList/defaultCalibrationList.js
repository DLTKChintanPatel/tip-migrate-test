'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import defaultCalibrationListComponent from './defaultCalibrationList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let DefaultCalibrationList = angular.module( 'defaultcalibrationlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defaultcalibration.defaultcalibrationlist', {
                "url":      '/defaultcalibrationlist',
                "template": '<defaultcalibrationlist></defaultcalibrationlist>'
            } );
    } )
    .directive('defaultcalibrationlist', defaultCalibrationListComponent);

export default DefaultCalibrationList;