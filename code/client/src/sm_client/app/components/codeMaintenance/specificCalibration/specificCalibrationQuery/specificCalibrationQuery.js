// LINT_TAG FCF56B23A2C8A5676D3A2B240B971521B913889A6115D537B5CF55F4A9B73EFC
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

let SpecificCalibrationQuery = angular.module( 'specificcalibrationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',toolTypeFindFormModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
        .state('app.specificcalibration.specificcalibrationquery', {
            url: '/specificcalibrationquery',
            template: '<specificcalibrationquery></specificcalibrationquery>',
            params: {
                accessType : null, 
            },
        });
    } )
    .directive('specificcalibrationquery', specificCalibrationQueryComponent)

export default SpecificCalibrationQuery;