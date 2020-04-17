// LINT_TAG E3836C8B15F0FEF4EC9BD56FB4340C238AB6CA86AE54BEF69FC7A5BD7438EB17
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../../common/loginIdFindForm/loginIdFindForm';
import scheduleService from './schedule.svc';
let schedule = angular.module( 'emailIntegrationEscalationSchedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<emailintegrationescalationschedule></emailintegrationescalationschedule>'
            } );
    } )
    .directive( 'emailintegrationescalationschedule', scheduleComponent )
    .factory( 'emailEscalationScheduleService', scheduleService.factory );
export default schedule;