// LINT_TAG F741C2217DD62B8E5836E0F8C837C311854D123146BFA11B0D6C7D61ECD93E9F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitletterdistributionschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<businessunitletterdistributionschedule></businessunitletterdistributionschedule>'
            } );
    } )
    .directive( 'businessunitletterdistributionschedule', scheduleComponent );
export default schedule;
