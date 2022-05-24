'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import commonCalibrationListComponent from './commonCalibrationList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let CommonCalibrationList = angular.module( 'commoncalibrationlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.commoncalibration.commoncalibrationlist', {
                "url":      '/commoncalibrationlist',
                "template": '<commoncalibrationlist></commoncalibrationlist>'
            } );
    } )
    .directive('commoncalibrationlist', commonCalibrationListComponent);

export default CommonCalibrationList;