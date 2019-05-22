// LINT_TAG 22148B9DA5064D1AC67C165FF65FB59B933914554D1F2930A66A059267C1FA36
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCalibrationQueryComponent from './specificCalibrationQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import toolTypeFindFormModule from '../../../common/toolTypeFindForm/toolTypeFindForm';
import AssetNumberFindForm  from '../../../common/assetNumberFindForm/assetNumberFindForm';

let SpecificCalibrationQuery = angular.module( 'specificcalibrationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', toolTypeFindFormModule.name, AssetNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.specificcalibration.specificcalibrationquery', {
                "url":      '/specificcalibrationquery',
                "template": '<specificcalibrationquery></specificcalibrationquery>',
                "params":   {
                    "accessType": null,
                },
            });
    } )
    .directive('specificcalibrationquery', specificCalibrationQueryComponent);

export default SpecificCalibrationQuery;