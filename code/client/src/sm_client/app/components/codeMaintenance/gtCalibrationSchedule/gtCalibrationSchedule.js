// LINT_TAG 21407B84B0F849F77EA77C9B0AC31ADA4376BAC747F11417B77FBCD01D66CA97
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCalibrationScheduleComponent from './gtCalibrationSchedule.component';
import gtCalibrationScheduleService from './gtCalibrationSchedule.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';

let gtCalibrationSchedule = angular.module( 'app.gtcalibrationschedule', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtcalibrationschedule', {
                //"abstract": true,
                "url":      '/gtcalibrationschedule',
                "template": '<gtcalibrationschedule></gtcalibrationschedule>'
            } );
    } )
    .directive( 'gtcalibrationschedule', gtCalibrationScheduleComponent )
    .factory( 'gtCalibrationScheduleService', gtCalibrationScheduleService.factory );
export default gtCalibrationSchedule;