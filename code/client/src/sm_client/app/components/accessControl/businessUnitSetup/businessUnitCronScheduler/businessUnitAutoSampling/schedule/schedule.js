// LINT_TAG 36E058B3DE7D0284CE7AE2C3B706BA5EC4A702BAC55F58C2CAD50F8C1C9DDD89
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitautosamplingschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<autosamplingschedule></autosamplingschedule>'
            } );
    } )
    .directive( 'autosamplingschedule', scheduleComponent );
export default schedule;
