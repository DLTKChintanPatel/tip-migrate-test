// LINT_TAG 3E7A3FCC243C15DD2EA657052C66D15EF09664B495BCE1E17B58947C8C23F6A4
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCalibrationDetailComponent from './specificCalibrationDetail.component';
import specificCalibrationDetailService from './specificCalibrationDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

import partNumberFindFormModule from '../../../common/partNumberFindForm/partNumberFindForm'

let SpecificCalibrationDetail = angular.module( 'specificcalibrationdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', partNumberFindFormModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.specificcalibration.specificcalibrationdetail', {
                "url":      '/specificcalibrationdetail',
                "template": '<specificcalibrationdetail></specificcalibrationdetail>'
            } );
    } )
    .directive( 'specificcalibrationdetail', specificCalibrationDetailComponent )
    .factory( 'specificCalibrationDetailService', specificCalibrationDetailService.factory );
export default SpecificCalibrationDetail;