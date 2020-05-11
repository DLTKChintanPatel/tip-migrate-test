// LINT_TAG 24AF95B9606C2678C9D7760BC6E669D830E5FE53F5929B413058FF91F8E0BDF6
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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