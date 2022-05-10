// LINT_TAG 56E558B124E0401A296C8227804A245655B3AC7D532FB1F87C3F83C2BE6ACCBA
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import specificCalibrationComponent from './specificCalibration.component';
import specificCalibrationService from './specificCalibration.svc';
import specificCalibrationDomain from './specificCalibration.domain';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import specificCalibrationQuery from './specificCalibrationQuery/specificCalibrationQuery';
import specificCalibrationList from './specificCalibrationList/specificCalibrationList';
import specificCalibrationDetail from './specificCalibrationDetail/specificCalibrationDetail';
import specificCalibrationCopyWizardModal from './specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal';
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
    AssetNumberFindForm.name,
    specificCalibrationCopyWizardModal.name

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