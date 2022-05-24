'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCalibrationListComponent from './specificCalibrationList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let SpecificCalibrationList = angular.module( 'specificcalibrationlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.specificcalibration.specificcalibrationlist', {
                "url":      '/specificcalibrationlist',
                "template": '<specificcalibrationlist></specificcalibrationlist>'
            } );
    } )
    .directive('specificcalibrationlist', specificCalibrationListComponent);

export default SpecificCalibrationList;