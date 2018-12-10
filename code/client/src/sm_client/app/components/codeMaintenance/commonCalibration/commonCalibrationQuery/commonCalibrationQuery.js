'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import commonCalibrationQueryComponent from './commonCalibrationQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let CommonCalibrationQuery = angular.module( 'commoncalibrationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.commoncalibration.commoncalibrationquery', {
                "url":      '/commoncalibrationquery',
                "template": '<commoncalibrationquery></commoncalibrationquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('commoncalibrationquery', commonCalibrationQueryComponent)

export default CommonCalibrationQuery;