// LINT_TAG C070394EED99A4FB4A8F4EB3749AD6ED75163C113AEBFCBA36C6521133AB6780
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtPMScheduleComponent from './gtPMSchedule.component';
import gtPMScheduleService from './gtPMSchedule.svc';

import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';
import workCenterFindForm  from '../../common/workCenterFindForm/workCenterFindForm';
import procedureCodeFindForm  from '../../common/procedureCodeFindForm/procedureCodeFindForm';
import assetStatusFindForm  from '../../common/assetStatusFindForm/assetStatusFindForm';
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
import stockRoomLocFindForm  from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';

let gtPMSchedule = angular.module( 'app.gtpmschedule', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
    workCenterFindForm.name,
    procedureCodeFindForm.name,
    assetStatusFindForm.name,
    assetNumberFindForm.name,
    stockRoomLocFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtpmschedule', {
                //"abstract": true,
                "url":      '/gtpmschedule',
                "template": '<gtpmschedule></gtpmschedule>'
            } );
    } )
    .directive( 'gtpmschedule', gtPMScheduleComponent )
    .factory( 'gtPMScheduleService', gtPMScheduleService.factory );
export default gtPMSchedule;