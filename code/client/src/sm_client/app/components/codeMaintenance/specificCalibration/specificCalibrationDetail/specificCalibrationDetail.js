// LINT_TAG E9CDC9E9894EDF666E9F38DECEBC3822885F6E4A497F9FBEBD089CBE5551036B
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCalibrationDetailComponent from './specificCalibrationDetail.component';
import specificCalibrationDetailService from './specificCalibrationDetail.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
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