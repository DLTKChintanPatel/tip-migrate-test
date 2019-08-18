// LINT_TAG 530545E0D33560F22C955B36F3EE6FBE16D1178DBDF69DBF1440E08A3EA3100F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCalibrationScheduleComponent from './gtCalibrationSchedule.component';
import gtCalibrationScheduleService from './gtCalibrationSchedule.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
// import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
// import ProgramFindForm from '../../common/programFindForm/programFindForm';
// import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
// import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
// import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
// import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
// import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
// import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';
// import workCenterFindForm  from '../../common/workCenterFindForm/workCenterFindForm';
// import procedureCodeFindForm  from '../../common/procedureCodeFindForm/procedureCodeFindForm';
import assetStatusFindForm  from '../../common/assetStatusFindForm/assetStatusFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
// import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';

let gtCalibrationSchedule = angular.module( 'app.gtcalibrationschedule', [
    'ui.router',
    'ui.bootstrap',
    // toolTypeFindForm.name,
    // stockRoomFindForm.name,
    // workCenterFindForm.name,
    // procedureCodeFindForm.name,
    assetStatusFindForm.name,
    'stockroomlocfindform',
    // assetNumberFindForm.name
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
