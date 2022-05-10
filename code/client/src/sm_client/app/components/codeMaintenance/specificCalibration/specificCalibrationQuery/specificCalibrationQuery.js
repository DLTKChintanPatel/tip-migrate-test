// LINT_TAG E5ED83696891848EF16F66CCED4EB897E40A1FFF97FDDBC731033052CA0FE9C6
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCalibrationQueryComponent from './specificCalibrationQuery.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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