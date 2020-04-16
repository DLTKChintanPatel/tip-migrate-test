// LINT_TAG 2E38257F291E9ABBFC19F4A7211AF1CCC97A4016CD595BB10EEE2480C049BFBF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitsrmonthlyresultschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<srmonthlyresultschedule></srmonthlyresultschedule>'
            } );
    } )
    .directive( 'srmonthlyresultschedule', scheduleComponent );
export default schedule;
