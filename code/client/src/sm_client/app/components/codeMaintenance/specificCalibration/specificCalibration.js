// LINT_TAG 7502C916CD3F65DE4521B6DFA3E21605D907F382F1F7FA29809C9665C1C5437B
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
import AssetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';

let SpecificCalibration = angular.module( 'app.specificcalibration', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    specificCalibrationQuery.name,
    specificCalibrationList.name,
    specificCalibrationDetail.name,
    AssetNumberFindForm.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.specificcalibration', {
                "abstract": true,
                "url":      '/specificcalibration',
                "template": '<specificcalibration></specificcalibration>'
            });
    } )
    .directive( 'specificcalibration', specificCalibrationComponent )
    .factory( 'specificcalibrationdomain', specificCalibrationDomain.factory )
    .factory( 'specificCalibrationService', specificCalibrationService.factory );

export default SpecificCalibration;