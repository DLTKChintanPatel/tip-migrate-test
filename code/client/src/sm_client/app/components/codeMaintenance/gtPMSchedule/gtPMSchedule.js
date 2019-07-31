// LINT_TAG 8B9F3BD361F71FE832A5E23902BB31BF8CDC2512545E38361AE6EBDA1F086BEA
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

let gtPMSchedule = angular.module( 'app.gtpmschedule', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
    workCenterFindForm.name,
    procedureCodeFindForm.name,
    assetStatusFindForm.name,
    assetNumberFindForm.name,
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